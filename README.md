# ADK Monorepo v3.2.1

Production-ready monorepo for ADK-powered chat applications with enhanced Material-UI frontend and FastAPI backend.

## 🎨 v3.2.1 Enhancements

**Enhanced:** Complete Material-UI redesign with modern chat interface  
**Added:** Comprehensive Jest + React Testing Library test suite  
**Improved:** Professional UI with avatars, chat bubbles, and better styling  
**Added:** Test coverage reporting and CI-ready testing setup  
**Enhanced:** Better component organization and reusability  

## 🐛 v3.2.0 Bug Fix

**Fixed:** Correct ADK API implementation using `AdkWebServer` class  
**Issue:** v3.1.0 used non-existent `create_api_routes` import  
**Impact:** API now properly registers all ADK endpoints  

## Structure

```
adk-monorepo-v3.2.1/
├── backend/              # FastAPI + ADK
│   ├── main.py          # Production (Vertex AI + GCS)
│   ├── main_local.py    # Local (in-memory)
│   └── ...
├── frontend/            # Enhanced React app ✨ v3.2.1
│   ├── src/
│   │   ├── features/agent-chat/
│   │   │   ├── components/
│   │   │   │   ├── __tests__/     # ✨ NEW: Component tests
│   │   │   │   ├── ChatContainer.tsx
│   │   │   │   ├── MessageItem.tsx  # ✨ Enhanced with chat bubbles
│   │   │   │   ├── ChatInput.tsx    # ✨ Enhanced with icons
│   │   │   │   └── renderers/       # ✨ Enhanced renderers
│   │   │   ├── store/
│   │   │   │   └── __tests__/       # ✨ NEW: Store tests
│   │   │   └── ...
│   │   ├── theme.ts         # ✨ NEW: Material-UI theme
│   │   ├── test-utils.tsx   # ✨ NEW: Test utilities
│   │   └── setupTests.ts    # ✨ NEW: Jest setup
│   ├── jest.config.js       # ✨ NEW: Jest configuration
│   ├── TESTING.md           # ✨ NEW: Testing guide
│   └── ...
├── docker-compose.yml
└── Makefile
```

## 🚀 Quick Start

### Fastest: Local Development

```bash
unzip adk-monorepo-v3.2.1.zip
cd adk-monorepo-v3.2.1

# Install frontend dependencies
cd frontend && npm install && cd ..

# Start backend (no GCP needed)
make up-local
# → http://localhost:8001

# In another terminal, start frontend
make dev
# → http://localhost:5173/chat/default
```

### Run Tests

```bash
cd frontend

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## Features

### Frontend ✨ Enhanced v3.2.1

✅ Modern Material-UI design with professional styling  
✅ Chat bubbles with user/agent avatars  
✅ Enhanced message renderers with accordions  
✅ Comprehensive Jest test suite (70%+ coverage)  
✅ Test utilities and helpers  
✅ Real-time chat with SSE streaming  
✅ Event processing and state management  
✅ Material-UI + Icons  
✅ TanStack Router + Query  
✅ Full TypeScript  

### Backend

✅ Sessions CRUD  
✅ Streaming execution  
✅ Vertex AI + GCS (prod)  
✅ In-memory (local)  
✅ Docker ready  

## Commands

```bash
# Installation
make install     # Install all dependencies

# Development
make dev        # Frontend dev (port 5173)
make dev-backend # Backend dev (port 8000)

# Testing
make test       # Run frontend tests
cd frontend && npm run test:coverage  # With coverage

# Production
make build      # Build frontend
make up-local   # Docker local (port 8001)
make up-prod    # Docker prod (port 8000)
make down       # Stop containers
```

## Configuration

**Backend (`backend/.env`):**
```bash
# Choose ONE authentication:
GOOGLE_API_KEY=your-gemini-key  # Local dev (easy!)
# OR
GCP_PROJECT_ID=your-project     # Production

CORS_ORIGINS=http://localhost:5173
```

**Frontend (`frontend/.env`):**
```bash
VITE_API_BASE_URL=http://localhost:8000
```

Get Gemini API key: https://aistudio.google.com/app/apikey

## Documentation

- `README.md` - This file
- `frontend/README.md` - Frontend details
- `frontend/TESTING.md` - Testing guide ✨ NEW
- `backend/README.md` - Backend details
- `VERSION.txt` - Release notes

## Tech Stack

**Frontend:**
- React 19
- TypeScript
- Material-UI 7 ✨ Enhanced
- Vite
- TanStack Router/Query
- Zustand
- Jest + React Testing Library ✨ NEW

**Backend:**
- Python 3.11
- FastAPI
- Google ADK 1.11+

## What Changed from v3.2.0

### Frontend Enhancements
✨ Complete Material-UI redesign  
✨ Modern chat bubbles with avatars  
✨ Enhanced message renderers with accordions  
✨ Professional theme configuration  
✨ Comprehensive Jest test suite  
✨ Test utilities and helpers  
✨ 70%+ test coverage target  
✨ Better error handling with Material-UI alerts  
✨ Improved streaming indicators  
✨ Enhanced icons throughout  

### Developer Experience
📦 Jest and React Testing Library setup  
📦 Test coverage reporting  
📦 Testing documentation  
📦 Reusable test utilities  
📦 CI/CD ready testing infrastructure  

## Testing

The frontend now includes comprehensive testing:

- **Unit Tests**: Individual component tests
- **Integration Tests**: Store and hook tests
- **Coverage**: 70%+ target across branches, functions, lines, statements
- **CI Ready**: Configured for continuous integration

See `frontend/TESTING.md` for detailed testing guide.

## Next Steps

1. Customize agent in `backend/main_local.py`
2. Customize Material-UI theme in `frontend/src/theme.ts`
3. Add tools and features
4. Write tests for new components
5. Deploy with Docker or K8s

## Contributing

1. Write tests for new features (see `frontend/TESTING.md`)
2. Follow the existing code style
3. Run `npm test` before committing
4. Ensure 70%+ test coverage

---

**Version:** 3.2.1 | **Compatibility:** google-adk >= 1.11.0, Python >= 3.10, Node >= 18
