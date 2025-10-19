"""
ADK Backend v2.0.0 Tests
Run: pytest test_api.py -v
"""
import pytest
from fastapi.testclient import TestClient
from main_local import app

client = TestClient(app)

def test_health():
    """Test health endpoint"""
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_create_session():
    """Test session creation"""
    response = client.post(
        "/apps/test/users/user1/sessions/session1",
        json={"state": {"key": "value"}}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["id"] == "session1"
    assert data["state"]["key"] == "value"

def test_get_session():
    """Test get session"""
    # Create first
    client.post(
        "/apps/test/users/user1/sessions/session2",
        json={"state": {}}
    )
    # Get
    response = client.get("/apps/test/users/user1/sessions/session2")
    assert response.status_code == 200
    assert response.json()["id"] == "session2"

def test_list_sessions():
    """Test list sessions"""
    # Create sessions
    client.post("/apps/test/users/user2/sessions/s1", json={"state": {}})
    client.post("/apps/test/users/user2/sessions/s2", json={"state": {}})
    
    # List
    response = client.get("/apps/test/users/user2/sessions")
    assert response.status_code == 200
    assert len(response.json()) >= 2

def test_delete_session():
    """Test delete session"""
    # Create
    client.post("/apps/test/users/user3/sessions/s1", json={"state": {}})
    # Delete
    response = client.delete("/apps/test/users/user3/sessions/s1")
    assert response.status_code == 204

def test_run_agent():
    """Test agent execution"""
    # Create session
    client.post("/apps/test/users/user4/sessions/s1", json={"state": {}})
    
    # Run agent
    response = client.post(
        "/run",
        json={
            "app_name": "test",
            "user_id": "user4",
            "session_id": "s1",
            "new_message": {
                "role": "user",
                "parts": [{"text": "Hello"}]
            }
        }
    )
    assert response.status_code == 200
    events = response.json()
    assert len(events) > 0

if __name__ == "__main__":
    pytest.main([__file__, "-v"])
