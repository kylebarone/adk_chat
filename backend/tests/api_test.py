#!/usr/bin/env python3
"""
ADK Backend API Test Suite
Tests all endpoints with real API calls
"""
import requests
import json
import time
from typing import Optional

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

def pretty_json(data):
    return json.dumps(data, indent=2)

# Test 1: Health Check
def test_health_check():
    print_test("Health Check")
    try:
        response = requests.get(f"{BASE_URL}/api/health")
        response.raise_for_status()
        data = response.json()
        print_success("Health check passed")
        print_info(f"Response: {pretty_json(data)}")
        return True
    except Exception as e:
        print_error(f"Health check failed: {e}")
        return False

# Test 2: List Apps
def test_list_apps():
    print_test("List Apps")
    try:
        response = requests.get(f"{BASE_URL}/list-apps")
        response.raise_for_status()
        apps = response.json()
        print_success(f"Found {len(apps)} app(s)")
        print_info(f"Apps: {apps}")
        return True
    except Exception as e:
        print_error(f"List apps failed: {e}")
        return False

# Test 3: Create Session
def test_create_session():
    print_test("Create Session")
    try:
        url = f"{BASE_URL}/apps/{APP_NAME}/users/{USER_ID}/sessions"
        payload = {
            "session_id": SESSION_ID,
            "state": {"created_at": time.time()}
        }
        print_info(f"POST {url}")
        print_info(f"Payload: {pretty_json(payload)}")
        
        response = requests.post(url, json=payload)
        response.raise_for_status()
        data = response.json()
        print_success("Session created successfully")
        print_info(f"Response: {pretty_json(data)}")
        return True
    except Exception as e:
        print_error(f"Create session failed: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print_error(f"Response: {e.response.text}")
        return False

# Test 4: Get Session
def test_get_session():
    print_test("Get Session")
    try:
        url = f"{BASE_URL}/apps/{APP_NAME}/users/{USER_ID}/sessions/{SESSION_ID}"
        print_info(f"GET {url}")
        
        response = requests.get(url)
        response.raise_for_status()
        data = response.json()
        print_success("Session retrieved successfully")
        print_info(f"Response: {pretty_json(data)}")
        return True
    except Exception as e:
        print_error(f"Get session failed: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print_error(f"Response: {e.response.text}")
        return False

# Test 5: List Sessions
def test_list_sessions():
    print_test("List Sessions")
    try:
        url = f"{BASE_URL}/apps/{APP_NAME}/users/{USER_ID}/sessions"
        print_info(f"GET {url}")
        
        response = requests.get(url)
        response.raise_for_status()
        data = response.json()
        print_success(f"Found {len(data.get('sessions', []))} session(s)")
        print_info(f"Response: {pretty_json(data)}")
        return True
    except Exception as e:
        print_error(f"List sessions failed: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print_error(f"Response: {e.response.text}")
        return False

# Test 6: Send Message (Non-Streaming)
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
        print_info(f"Payload: {pretty_json(payload)}")
        
        response = requests.post(url, json=payload)
        response.raise_for_status()
        data = response.json()
        print_success("Message sent successfully (batch mode)")
        print_info(f"Response: {pretty_json(data)}")
        return True
    except Exception as e:
        print_error(f"Send message (batch) failed: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print_error(f"Response: {e.response.text}")
        return False

# Test 7: Send Message (Streaming SSE)
def test_send_message_streaming():
    print_test("Send Message (Streaming SSE)")
    try:
        url = f"{BASE_URL}/apps/{APP_NAME}/users/{USER_ID}/sessions/{SESSION_ID}/run_sse"
        payload = {
            "message": {
                "role": "user",
                "parts": [{"text": "Tell me a very short joke"}]
            },
            "streaming": True
        }
        print_info(f"POST {url}")
        print_info(f"Payload: {pretty_json(payload)}")
        print_info("Streaming response (showing first few events):")
        
        response = requests.post(url, json=payload, stream=True)
        response.raise_for_status()
        
        event_count = 0
        for line in response.iter_lines():
            if line:
                decoded = line.decode('utf-8')
                if decoded.startswith('data: '):
                    event_data = decoded[6:]  # Remove 'data: ' prefix
                    if event_data == '[DONE]':
                        print_info("Stream completed: [DONE]")
                        break
                    try:
                        event = json.loads(event_data)
                        event_count += 1
                        if event_count <= 3:  # Show first 3 events
                            print_info(f"Event {event_count}: {pretty_json(event)}")
                        elif event_count == 4:
                            print_info("... (more events) ...")
                    except json.JSONDecodeError:
                        pass
        
        print_success(f"Streaming completed ({event_count} events received)")
        return True
    except Exception as e:
        print_error(f"Send message (streaming) failed: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print_error(f"Response: {e.response.text}")
        return False

# Test 8: Delete Session
def test_delete_session():
    print_test("Delete Session")
    try:
        url = f"{BASE_URL}/apps/{APP_NAME}/users/{USER_ID}/sessions/{SESSION_ID}"
        print_info(f"DELETE {url}")
        
        response = requests.delete(url)
        response.raise_for_status()
        print_success("Session deleted successfully")
        return True
    except Exception as e:
        print_error(f"Delete session failed: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print_error(f"Response: {e.response.text}")
        return False

# Test 9: OpenAPI Docs
def test_openapi_docs():
    print_test("OpenAPI Documentation")
    try:
        response = requests.get(f"{BASE_URL}/docs")
        response.raise_for_status()
        print_success("OpenAPI docs accessible")
        print_info(f"Visit: {BASE_URL}/docs")
        return True
    except Exception as e:
        print_error(f"OpenAPI docs failed: {e}")
        return False

# Main Test Runner
def main():
    print(f"\n{Colors.BLUE}{'='*60}")
    print("ADK Backend API Test Suite")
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