.PHONY: help install install-pip install-poetry test local prod poetry-shell

help:
	@echo "ADK Backend v3.1.0 - Make Commands"
	@echo "=================================="
	@echo "Setup:"
	@echo "  install         Install with Poetry (recommended)"
	@echo "  install-pip     Install with pip"
	@echo "  install-poetry  Install Poetry itself"
	@echo ""
	@echo "Development:"
	@echo "  test           Run tests"
	@echo "  local          Run local server"
	@echo "  prod           Run production server"
	@echo "  poetry-shell   Activate Poetry shell"
	@echo ""
	@echo "Docker:"
	@echo "  up-local       Start local container (8001)"
	@echo "  up-prod        Start prod container (8000)"
	@echo "  down           Stop containers"

install-poetry:
	@command -v poetry >/dev/null 2>&1 || { \
		echo "Installing Poetry..."; \
		curl -sSL https://install.python-poetry.org | python3 -; \
	}
	@echo "Poetry installed!"

install: install-poetry
	poetry install
	poetry run pip install git+https://github.com/google/adk-python.git

install-pip:
	pip install git+https://github.com/google/adk-python.git
	pip install -r requirements.txt

test:
	@command -v poetry >/dev/null 2>&1 && poetry run pytest test_api.py -v || pytest test_api.py -v

local:
	@command -v poetry >/dev/null 2>&1 && poetry run python main_local.py || python main_local.py

prod:
	@command -v poetry >/dev/null 2>&1 && poetry run python main.py || python main.py

poetry-shell:
	poetry shell

up-local:
	cd .. && docker-compose up adk-backend-local

up-prod:
	cd .. && docker-compose up adk-backend

down:
	cd .. && docker-compose down
