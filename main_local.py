"""
ADK Backend v3.2.2 - Local Development (FIXED + Pydantic Settings)
InMemory SessionService + InMemory ArtifactService
No GCP required - supports both Gemini API key and Vertex AI
"""
from pathlib import Path
from typing import Any, Optional
from google.adk.agents import Agent
from google.adk.sessions import InMemorySessionService
from google.adk.artifacts import InMemoryArtifactService
from google.adk.cli.adk_web_server import AdkWebServer
from google.adk.cli.utils.agent_loader import AgentLoader
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, StreamingResponse
from fastapi.openapi.utils import get_openapi
from pydantic import BaseModel, Field
from google.genai import types

from config import settings

print(f"⚠️  LOCAL MODE: Using in-memory storage (data not persisted)")
print(f"📝 App: {settings.app_name}")
print(f"🤖 Model: {settings.gemini_model}")

# Services
session_service = InMemorySessionService()
artifact_service = InMemoryArtifactService()

# Agent definition
agent = Agent(
    name=settings.agent_name,
    model=settings.gemini_model,
    instruction=settings.agent_instruction,
)

# Simple AgentLoader that returns our agent
class SimpleAgentLoader(AgentLoader):
    def load_agent(self, app_name: str):
        return agent
    
    def list_agents(self) -> list[str]:
        return [settings.app_name]

# Create ADK Web Server
web_server = AdkWebServer(
    agent_loader=SimpleAgentLoader(agents_dir="./agent.py"),
    session_service=session_service,
    memory_service=None,
    artifact_service=artifact_service,
    credential_service=None,
    eval_sets_manager=None,
    eval_set_results_manager=None,
    agents_dir=".",
)

# Get FastAPI app with CORS
app = web_server.get_fast_api_app(
    allow_origins=settings.cors_origins_list if settings.cors_origins != "*" else None,
)


# ==================== FIX 1: OpenAPI Schema Generation ====================
def custom_openapi():
    """Custom OpenAPI schema that excludes problematic internal routes."""
    if app.openapi_schema:
        return app.openapi_schema
    
    openapi_schema = get_openapi(
        title="ADK Backend API",
        version="3.2.2",
        description="Agent Development Kit Backend API - Local Mode",
        routes=app.routes,
    )
    
    # Filter out routes that might have serialization issues
    if "paths" in openapi_schema:
        safe_paths = {}
        for path, methods in openapi_schema["paths"].items():
            if (path.startswith("/apps/") or 
                path.startswith("/api/") or 
                path == "/list-apps"):
                safe_paths[path] = methods
        openapi_schema["paths"] = safe_paths
    
    app.openapi_schema = openapi_schema
    return app.openapi_schema

app.openapi = custom_openapi


# ==================== FIX 2: List Sessions Response Format ====================
class ListSessionsResponse(BaseModel):
    """Wrapper for list sessions to match expected format."""
    sessions: list[dict[str, Any]]
    count: int = Field(description="Number of sessions returned")

@app.get(
    "/apps/{app_name}/users/{user_id}/sessions",
    response_model=ListSessionsResponse,
    response_model_exclude_none=True,
)
async def list_sessions_wrapped(app_name: str, user_id: str):
    """List all sessions for a user (wrapped format)."""
    list_response = await session_service.list_sessions(
        app_name=app_name,
        user_id=user_id
    )
    
    sessions_list = [
        {
            "id": session.id,
            "appName": session.app_name,
            "userId": session.user_id,
            "state": session.state,
            "events": [
                {
                    "id": event.id,
                    "author": event.author,
                    "content": event.content,
                    "timestamp": event.timestamp
                }
                for event in (session.events or [])
            ],
            "lastUpdateTime": session.last_update_time
        }
        for session in list_response.sessions
        if not session.id.startswith("eval_")
    ]
    
    return ListSessionsResponse(
        sessions=sessions_list,
        count=len(sessions_list)
    )


# ==================== FIX 3: Add /run and /run_sse Routes ====================
class RunSessionRequest(BaseModel):
    """Request body for running agent in a session."""
    new_message: types.Content = Field(description="The message to send to the agent")
    streaming: bool = Field(default=False, description="Whether to stream the response")
    state_delta: Optional[dict[str, Any]] = Field(default=None, description="Optional state changes")

@app.post(
    "/apps/{app_name}/users/{user_id}/sessions/{session_id}/run",
    response_model_exclude_none=True,
)
async def run_session(
    app_name: str,
    user_id: str,
    session_id: str,
    request: RunSessionRequest
):
    """Send a message to the agent and get a response (non-streaming)."""
    session = await session_service.get_session(
        app_name=app_name,
        user_id=user_id,
        session_id=session_id
    )
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")
    
    runner = await web_server.get_runner_async(app_name)
    
    events = []
    async for event in runner.run_async(
        user_id=user_id,
        session_id=session_id,
        new_message=request.new_message,
        state_delta=request.state_delta,
    ):
        events.append({
            "id": event.id,
            "author": event.author,
            "content": event.content,
            "timestamp": event.timestamp
        })
    
    return events

@app.post(
    "/apps/{app_name}/users/{user_id}/sessions/{session_id}/run_sse"
)
async def run_session_sse(
    app_name: str,
    user_id: str,
    session_id: str,
    request: RunSessionRequest
):
    """Send a message to the agent and stream the response (SSE)."""
    session = await session_service.get_session(
        app_name=app_name,
        user_id=user_id,
        session_id=session_id
    )
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")
    
    async def event_generator():
        try:
            runner = await web_server.get_runner_async(app_name)
            
            from google.adk.agents.run_config import RunConfig, StreamingMode
            
            stream_mode = StreamingMode.SSE if request.streaming else StreamingMode.NONE
            
            async for event in runner.run_async(
                user_id=user_id,
                session_id=session_id,
                new_message=request.new_message,
                state_delta=request.state_delta,
                run_config=RunConfig(streaming_mode=stream_mode),
            ):
                event_data = {
                    "id": event.id,
                    "author": event.author,
                    "content": event.content,
                    "timestamp": event.timestamp
                }
                import json
                sse_event = json.dumps(event_data, default=str)
                yield f"data: {sse_event}\n\n"
                
            yield "data: [DONE]\n\n"
            
        except Exception as e:
            import json
            error_data = {"error": str(e)}
            yield f"data: {json.dumps(error_data)}\n\n"
    
    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no"
        }
    )


# ==================== Static Frontend ====================
dist_path = Path(__file__).parent / "dist"
if dist_path.exists():
    app.mount("/assets", StaticFiles(directory=dist_path / "assets"), name="assets")
    
    @app.get("/{full_path:path}")
    async def serve_frontend(full_path: str):
        if full_path.startswith(("apps/", "api/", "docs", "openapi.json", "list-apps")):
            return None
        
        file_path = dist_path / full_path
        if file_path.is_file():
            return FileResponse(file_path)
        return FileResponse(dist_path / "index.html")

# Health check
@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "adk-backend-local",
        "version": "3.2.2",
        "mode": "in-memory",
        "app_name": settings.app_name,
        "model": settings.gemini_model
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host=settings.host, port=settings.port)
