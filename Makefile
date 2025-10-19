.PHONY: help install build dev up-local up-prod down test clean

help:
	@echo "ADK Monorepo v2.1.0 Commands"
	@echo ""
	@echo "Setup:"
	@echo "  make install       - Install all dependencies"
	@echo "  make build         - Build frontend for production"
	@echo ""
	@echo "Development:"
	@echo "  make dev           - Run frontend dev server (port 3000)"
	@echo "  make dev-backend   - Run backend locally (port 8000)"
	@echo ""
	@echo "Docker:"
	@echo "  make up-local      - Start local backend (port 8001)"
	@echo "  make up-prod       - Start production backend (port 8000)"
	@echo "  make up            - Start both services"
	@echo "  make down          - Stop all containers"
	@echo ""
	@echo "Testing:"
	@echo "  make test          - Run backend tests"
	@echo ""
	@echo "Cleanup:"
	@echo "  make clean         - Remove builds and caches"

install:
	@echo "Installing frontend dependencies..."
	cd frontend && npm install
	@echo "Installing backend dependencies..."
	cd backend && pip install -r requirements.txt

build:
	@echo "Building frontend..."
	cd frontend && npm run build

dev:
	@echo "Starting frontend dev server at http://localhost:3000"
	cd frontend && npm run dev

dev-backend:
	@echo "Starting backend at http://localhost:8000"
	cd backend && python main_local.py

up-local:
	docker-compose up adk-backend-local

up-prod:
	docker-compose up adk-backend

up:
	docker-compose up

down:
	docker-compose down

test:
	cd backend && pytest test_api.py -v

clean:
	rm -rf frontend/dist
	rm -rf frontend/node_modules
	rm -rf backend/__pycache__
	find . -type d -name ".pytest_cache" -exec rm -rf {} +
	find . -type f -name "*.pyc" -delete
