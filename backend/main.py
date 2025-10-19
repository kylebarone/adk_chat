"""
ADK Backend v3.2.0 - Production
Vertex AI + GCS
Requires GCP authentication
"""
import os
from pathlib import Path
from google.adk.agents import Agent
from google.adk.services import VertexAiSessionService, GcsArtifactService
from google.adk.cli.adk_web_server import AdkWebServer
from google.adk.cli.utils.agent_loader import AgentLoader
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

# Environment
CORS_ORIGINS = os.getenv("CORS_ORIGINS", "*").split(",")
APP_NAME = os.getenv("APP_NAME", "adk_app")
GCP_PROJECT_ID = os.getenv("GCP_PROJECT_ID")
GCP_LOCATION = os.getenv("GCP_LOCATION", "us-central1")
GCS_BUCKET = os.getenv("GCS_BUCKET")

if not GCP_PROJECT_ID or not GCS_BUCKET:
    raise ValueError(
        "GCP_PROJECT_ID and GCS_BUCKET must be set in .env for production mode"
    )

print(f"🚀 PRODUCTION MODE: Vertex AI + GCS ({GCP_PROJECT_ID})")

# Production services
session_service = VertexAiSessionService(
    project_id=GCP_PROJECT_ID,
    location=GCP_LOCATION,
)
artifact_service = GcsArtifactService(
    bucket_name=GCS_BUCKET,
    project_id=GCP_PROJECT_ID,
)

# Agent definition
agent = Agent(
    name="Assistant",
    model="gemini-2.0-flash-exp",
    instruction="You are a helpful AI assistant. Be concise and friendly.",
)

# Simple AgentLoader
class SimpleAgentLoader(AgentLoader):
    def load_agent(self, app_name: str):
        return agent
    
    def list_agents(self) -> list[str]:
        return [APP_NAME]

# Create ADK Web Server
web_server = AdkWebServer(
    agent_loader=SimpleAgentLoader(),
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
    allow_origins=CORS_ORIGINS if CORS_ORIGINS != ["*"] else None,
)

# Serve static frontend if available
dist_path = Path(__file__).parent / "dist"
if dist_path.exists():
    app.mount("/assets", StaticFiles(directory=dist_path / "assets"), name="assets")
    
    @app.get("/{full_path:path}")
    async def serve_frontend(full_path: str):
        # Let API routes be handled by AdkWebServer
        if full_path.startswith(("apps/", "api/", "docs", "openapi.json", "list-apps")):
            return None
        
        # Serve static files or index.html for SPA routing
        file_path = dist_path / full_path
        if file_path.is_file():
            return FileResponse(file_path)
        return FileResponse(dist_path / "index.html")

# Health check endpoint
@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "adk-backend",
        "version": "3.2.0",
        "mode": "production",
        "project": GCP_PROJECT_ID
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
