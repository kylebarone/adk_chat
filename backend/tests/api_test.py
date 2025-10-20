#!/usr/bin/env python3
"""
ADK Backend API Test Suite v2.0
Tests all endpoints with comprehensive validation
"""
import requests
import json
import time
from typing import Optional, Dict, Any

# Configuration
BASE_URL = "http://localhost:8001"  # Change to 8000 for production mode
APP_NAME = "adk_app"
USER_ID = "test_user"
SESSION_ID = "test_session_" + str(int(time.time()))

class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    CYAN = '\033[96m'
    END = '\033[0m'

def print_test(name: str):
    print(f"\n{Colors.BLUE}{'='*60}{Colors.END}")
    print(f"{Colors.BLUE}TEST: {name}{Colors.END}")
    print(f"{Colors.BLUE}{'='*60}{Colors.END}")

def print_success(msg: str):
    print(f"{Colors.GREEN}✓ {msg}{Colors.END}")

def print_error(msg: str):
    print(f"{Colors.RED}✗ {msg}{Colors.END}")

def print_info(msg: str):
    print(f"{Colors.YELLOW}→ {msg}{Colors.END}")

def print_debug(msg: str):
    print(f"{Colors.CYAN}  {msg}{Colors.END}")

def pretty_json(data):
    return json.dumps(data, indent=2)

def validate_response(response: requests.Response, expected_status: int = 200) -> bool:
    """Validate response status and return JSON if valid."""
    if response.status_code != expected_status:
        print_error(f"Expected status {expected_status}, got {response.status_code}")
        print_debug(f"Response: {response.text}")
        return False
    return True

# Test 1: Health Check
def test_health_check():
    print_test("Health Check")
    try:
        response = requests.get(f"{BASE_URL}/api/health")
        if not validate_response(response):
            return False
            
        data = response.json()
        
        # Validate response structure
        assert "status" in data, "Missing 'status' field"
        assert data["status"] == "healthy", "Status is not healthy"
        assert "version" in data, "Missing 'version' field"
        
        print_success("Health check passed")
        print_info(f"Version: {data.get('version')}")
        print_info(f"Mode: {data.get('mode')}")
        return True
    except AssertionError as e:
        print_error(f"Validation failed: {e}")
        return False
    except Exception as e:
        print_error(f"Health check failed: {e}")
        return False

# Test 2: List Apps
def test_list_apps():
    print_test("List Apps")
    try:
        response = requests.get(f"{BASE_URL}/list-apps")
        if not validate_response(response):
            return False
            
        apps = response.json()
        
        # Validate response
        assert isinstance(apps, list), "Response should be a list"
        assert len(apps) > 0, "No apps found"
        assert APP_NAME in apps, f"Expected app '{APP_NAME}' not found"
        
        print_success(f"Found {len(apps)} app(s)")
        print_info(f"Apps: {apps}")
        return True
    except AssertionError as e:
        print_error(f"Validation failed: {e}")
        return False
    except Exception as e:
        print_error(f"List apps failed: {e}")
        return False

# Test 3: OpenAPI Documentation
def test_openapi_docs():
    print_test("OpenAPI Documentation")
    try:
        # Test docs endpoint
        response = requests.get(f"{BASE_URL}/docs")
        if not validate_response(response):
            return False
        
        print_success("Swagger UI accessible")
        
        # Test OpenAPI schema
        response = requests.get(f"{BASE_URL}/openapi.json")
        if not validate_response(response):
            return False
            
        schema = response.json()
        assert "openapi" in schema, "Missing OpenAPI version"
        assert "paths" in schema, "Missing paths definition"
        
        print_success("OpenAPI schema generated successfully")
        print_info(f"API Paths: {len(schema.get('paths', {}))} endpoints")
        print_info(f"Visit: {BASE_URL}/docs")
        return True
    except AssertionError as e:
        print_error(f"Validation failed: {e}")
        return False
    except Exception as e:
        print_error(f"OpenAPI docs failed: {e}")
        return False

# Test 4: Create Session
def test_create_session():
    print_test("Create Session")
    try:
        url = f"{BASE_URL}/apps/{APP_NAME}/users/{USER_ID}/sessions"
        payload = {
            "session_id": SESSION_ID,
            "state": {"created_at": time.time(), "test_mode": True}
        }
        print_info(f"POST {url}")
        print_debug(f"Payload: {pretty_json(payload)}")
        
        response = requests.post(url, json=payload)
        if not validate_response(response):
            return False
            
        data = response.json()
        
        # Validate response structure
        assert "id" in data, "Missing session ID"
        assert data["id"] == SESSION_ID, "Session ID mismatch"
        assert "appName" in data, "Missing appName"
        assert "userId" in data, "Missing userId"
        assert "state" in data, "Missing state"
        
        print_success("Session created successfully")
        print_info(f"Session ID: {data['id']}")
        print_debug(f"Full response: {pretty_json(data)}")
        return True
    except AssertionError as e:
        print_error(f"Validation failed: {e}")
        return False
    except Exception as e:
        print_error(f"Create session failed: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print_debug(f"Response: {e.response.text}")
        return False

# Test 5: Get Session
def test_get_session():
    print_test("Get Session")
    try:
        url = f"{BASE_URL}/apps/{APP_NAME}/users/{USER_ID}/sessions/{SESSION_ID}"
        print_info(f"GET {url}")
        
        response = requests.get(url)
        if not validate_response(response):
            return False
            
        data = response.json()
        
        # Validate response
        assert data["id"] == SESSION_ID, "Session ID mismatch"
        assert data["userId"] == USER_ID, "User ID mismatch"
        
        print_success("Session retrieved successfully")
        print_debug(f"Response: {pretty_json(data)}")
        return True
    except AssertionError as e:
        print_error(f"Validation failed: {e}")
        return False
    except Exception as e:
        print_error(f"Get session failed: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print_debug(f"Response: {e.response.text}")
        return False

# Test 6: List Sessions (with new format validation)
def test_list_sessions():
    print_test("List Sessions")
    try:
        url = f"{BASE_URL}/apps/{APP_NAME}/users/{USER_ID}/sessions"
        print_info(f"GET {url}")
        
        response = requests.get(url)
        if not validate_response(response):
            return False
            
        data = response.json()
        
        # Validate new wrapped format
        assert isinstance(data, dict), "Response should be a dict"
        assert "sessions" in data, "Missing 'sessions' key"
        assert "count" in data, "Missing 'count' key"
        assert isinstance(data["sessions"], list), "'sessions' should be a list"
        assert data["count"] == len(data["sessions"]), "Count mismatch"
        
        # Find our test session
        found_session = any(s["id"] == SESSION_ID for s in data["sessions"])
        assert found_session, f"Test session {SESSION_ID} not found in list"
        
        print_success(f"Found {data['count']} session(s)")
        print_info(f"Sessions: {[s['id'] for s in data['sessions']]}")
        return True
    except AssertionError as e:
        print_error(f"Validation failed: {e}")
        return False
    except Exception as e:
        print_error(f"List sessions failed: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print_debug(f"Response: {e.response.text}")
        return False

# Test 7: Send Message (Non-Streaming)
def test_send_message_batch():
    print_test("Send Message (Batch/Non-Streaming)")
    try:
        url = f"{BASE_URL}/apps/{APP_NAME}/users/{USER_ID}/sessions/{SESSION_ID}/run"
        payload = {
            "new_message": {
                "role": "user",
                "parts": [{"text": "Hello! What is 2+2?"}]
            },
            "streaming": False
        }
        print_info(f"POST {url}")
        print_debug(f"Payload: {pretty_json(payload)}")
        
        response = requests.post(url, json=payload)
        if not validate_response(response):
            return False
            
        data = response.json()
        
        # Validate response
        assert isinstance(data, list), "Response should be a list of events"
        assert len(data) > 0, "No events returned"
        
        # Check for agent response
        has_agent_response = any(
            event.get("author") != "user" 
            for event in data
        )
        assert has_agent_response, "No agent response found"
        
        print_success("Message sent successfully (batch mode)")
        print_info(f"Received {len(data)} events")
        
        # Show agent's response
        for event in data:
            if event.get("author") != "user":
                content = event.get("content", {})
                if isinstance(content, dict) and "parts" in content:
                    for part in content["parts"]:
                        if "text" in part:
                            print_debug(f"Agent: {part['text'][:100]}...")
                            break
        
        return True
    except AssertionError as e:
        print_error(f"Validation failed: {e}")
        return False
    except Exception as e:
        print_error(f"Send message (batch) failed: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print_debug(f"Response: {e.response.text}")
        return False

# Test 8: Send Message (Streaming SSE)
def test_send_message_streaming():
    print_test("Send Message (Streaming SSE)")
    try:
        url = f"{BASE_URL}/apps/{APP_NAME}/users/{USER_ID}/sessions/{SESSION_ID}/run_sse"
        payload = {
            "new_message": {
                "role": "user",
                "parts": [{"text": "Tell me a very short joke"}]
            },
            "streaming": True
        }
        print_info(f"POST {url}")
        print_debug(f"Payload: {pretty_json(payload)}")
        
        response = requests.post(url, json=payload, stream=True, timeout=30)
        if not validate_response(response):
            return False
        
        # Validate content type
        content_type = response.headers.get("content-type", "")
        assert "text/event-stream" in content_type, f"Invalid content type: {content_type}"
        
        print_info("Receiving streaming response...")
        
        event_count = 0
        agent_messages = []
        
        for line in response.iter_lines(decode_unicode=True):
            if line:
                if line.startswith('data: '):
                    event_data = line[6:]  # Remove 'data: ' prefix
                    
                    if event_data == '[DONE]':
                        print_info("Stream completed: [DONE]")
                        break
                    
                    try:
                        event = json.loads(event_data)
                        event_count += 1
                        
                        # Collect agent messages
                        if event.get("author") != "user":
                            content = event.get("content", {})
                            if isinstance(content, dict) and "parts" in content:
                                for part in content["parts"]:
                                    if "text" in part:
                                        agent_messages.append(part["text"])
                        
                        if event_count <= 3:
                            print_debug(f"Event {event_count}: {event.get('id', 'unknown')}")
                        elif event_count == 4:
                            print_debug("... (more events) ...")
                            
                    except json.JSONDecodeError as e:
                        print_debug(f"Could not parse event data: {event_data[:50]}")
        
        # Validate we got events
        assert event_count > 0, "No events received from stream"
        
        print_success(f"Streaming completed ({event_count} events received)")
        
        if agent_messages:
            print_info(f"Agent response preview: {agent_messages[0][:100]}...")
        
        return True
    except AssertionError as e:
        print_error(f"Validation failed: {e}")
        return False
    except Exception as e:
        print_error(f"Send message (streaming) failed: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print_debug(f"Response: {e.response.text}")
        return False

# Test 9: Delete Session
def test_delete_session():
    print_test("Delete Session")
    try:
        url = f"{BASE_URL}/apps/{APP_NAME}/users/{USER_ID}/sessions/{SESSION_ID}"
        print_info(f"DELETE {url}")
        
        response = requests.delete(url)
        if not validate_response(response):
            return False
        
        print_success("Session deleted successfully")
        
        # Verify deletion
        print_info("Verifying deletion...")
        response = requests.get(url)
        assert response.status_code == 404, "Session still exists after deletion"
        
        print_success("Deletion verified")
        return True
    except AssertionError as e:
        print_error(f"Validation failed: {e}")
        return False
    except Exception as e:
        print_error(f"Delete session failed: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print_debug(f"Response: {e.response.text}")
        return False

# Main Test Runner
def main():
    print(f"\n{Colors.BLUE}{'='*60}")
    print("ADK Backend API Test Suite v2.0")
    print(f"Base URL: {BASE_URL}")
    print(f"Session ID: {SESSION_ID}")
    print(f"{'='*60}{Colors.END}\n")
    
    tests = [
        ("Health Check", test_health_check),
        ("List Apps", test_list_apps),
        ("OpenAPI Docs", test_openapi_docs),
        ("Create Session", test_create_session),
        ("Get Session", test_get_session),
        ("List Sessions", test_list_sessions),
        ("Send Message (Batch)", test_send_message_batch),
        ("Send Message (Streaming)", test_send_message_streaming),
        ("Delete Session", test_delete_session),
    ]
    
    results = []
    for name, test_func in tests:
        try:
            result = test_func()
            results.append((name, result))
        except Exception as e:
            print_error(f"Test '{name}' crashed: {e}")
            import traceback
            traceback.print_exc()
            results.append((name, False))
        time.sleep(0.5)  # Small delay between tests
    
    # Summary
    print(f"\n{Colors.BLUE}{'='*60}")
    print("TEST SUMMARY")
    print(f"{'='*60}{Colors.END}")
    
    passed = sum(1 for _, result in results if result)
    total = len(results)
    
    for name, result in results:
        status = f"{Colors.GREEN}PASS{Colors.END}" if result else f"{Colors.RED}FAIL{Colors.END}"
        print(f"{status} - {name}")
    
    print(f"\n{Colors.BLUE}Total: {passed}/{total} tests passed{Colors.END}")
    
    if passed == total:
        print(f"{Colors.GREEN}🎉 All tests passed!{Colors.END}\n")
        return 0
    else:
        print(f"{Colors.RED}⚠️  Some tests failed{Colors.END}\n")
        return 1

if __name__ == "__main__":
    exit(main())
