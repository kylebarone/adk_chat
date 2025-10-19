# ADK Backend v3.1.0

FastAPI backend for Google ADK with Poetry, Vertex AI, and Gemini API support.

## Quick Start

### Local Development

**With Poetry (Recommended):**
```bash
poetry install
poetry run python main_local.py
# → http://localhost:8000
```

**With Docker:**
```bash
docker-compose up adk-backend-local
# → http://localhost:8001
```

### Production

```bash
cp .env.example .env
# Edit: GCP_PROJECT_ID, GCS_BUCKET

poetry run python main.py
# Or: docker-compose up adk-backend
```

## Configuration (`.env`)

**Choose ONE authentication method:**

**Option 1: Gemini API Key (Local/Dev)**
```bash
GOOGLE_API_KEY=your-key-here
```
Get key: https://aistudio.google.com/app/apikey

**Option 2: Vertex AI (Production)**
```bash
GCP_PROJECT_ID=your-project-id
GCP_LOCATION=us-central1
GCS_BUCKET=your-bucket-name
```
Requires: `gcloud auth application-default login`

**Always set:**
```bash
APP_NAME=adk_app
CORS_ORIGINS=http://localhost:5173
```

## Poetry Setup

**Install Poetry:**
```bash
curl -sSL https://install.python-poetry.org | python3 -
```

**Commands:**
```bash
poetry install              # Install deps
poetry add <package>        # Add package
poetry run python main.py   # Run app
poetry shell               # Activate env
```

## Files

- `main.py` - Production (Vertex AI + GCS)
- `main_local.py` - Local (in-memory)
- `pyproject.toml` - Poetry config ✨ NEW
- `requirements.txt` - pip fallback
- `Dockerfile` - Production container
- `Dockerfile.local` - Local container

## Features

✅ Vertex AI + Gemini API ✨ NEW  
✅ Poetry package management ✨ NEW  
✅ Both Docker modes use `.env` ✨ NEW  
✅ Sessions CRUD + streaming  
✅ In-memory + GCS storage  

## Customizing Agent

```python
agent = Agent(
    name="MyAgent",
    model="gemini-2.0-flash-exp",
    instruction="Your instructions",
    tools=[your_tools],
)
```

## Testing

```bash
poetry run pytest test_api.py -v
```

## What's New in v3.1.0

✅ Poetry support  
✅ Gemini API key option  
✅ Improved env handling  
✅ Updated dependencies  

---

**Version:** 3.1.0 | **Python:** >= 3.10
