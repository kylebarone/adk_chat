# Stage 1: Build frontend
FROM node:20-alpine AS frontend-builder

ARG BUILD_FRONTEND=true

WORKDIR /frontend

# Copy frontend files
COPY frontend/package*.json ./
COPY frontend/tsconfig*.json ./
COPY frontend/vite.config.ts ./
COPY frontend/.env.example ./

# Install dependencies if building
RUN if [ "$BUILD_FRONTEND" = "true" ]; then \
    npm ci; \
    fi

# Copy source and build
COPY frontend/src ./src
RUN if [ "$BUILD_FRONTEND" = "true" ]; then \
    npm run build; \
    fi

# Stage 2: Backend with frontend
FROM python:3.11-slim

WORKDIR /app

# Install dependencies
RUN apt-get update && apt-get install -y \
    gcc g++ curl git \
    && rm -rf /var/lib/apt/lists/*

# Copy backend requirements and install
COPY backend/requirements.txt .
COPY backend/pyproject.toml backend/poetry.lock* ./

# Install dependencies (with ADK from GitHub)
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir git+https://github.com/google/adk-python.git && \
    pip install --no-cache-dir -r requirements.txt

# Copy backend application
COPY backend/main.py .

# Copy frontend build from stage 1
COPY --from=frontend-builder /frontend/dist ./dist

EXPOSE 8000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:8000/api/health || exit 1

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
