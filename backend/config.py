"""
ADK Backend Configuration
Pydantic Settings with environment variable overrides
"""
from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import Optional


class Settings(BaseSettings):
    """Application settings with environment variable overrides."""
    
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore"
    )
    
    # App Configuration
    app_name: str = "adk_app"
    cors_origins: str = "*"
    host: str = "0.0.0.0"
    port: int = 8001
    
    # Google Cloud / Gemini Configuration
    google_api_key: Optional[str] = None  # For Gemini API
    gemini_model: str = "gemini-2.0-flash-exp"
    
    # GCP Settings (for production mode)
    gcp_project_id: Optional[str] = None
    gcp_location: str = "us-central1"
    gcs_bucket: Optional[str] = None
    
    # Storage Mode
    use_local_storage: bool = True  # True = InMemory, False = GCP
    
    # Agent Configuration
    agent_name: str = "Assistant"
    agent_instruction: str = "You are a helpful AI assistant. Be concise and friendly."
    
    @property
    def cors_origins_list(self) -> list[str]:
        """Parse CORS origins from comma-separated string."""
        if self.cors_origins == "*":
            return ["*"]
        return [origin.strip() for origin in self.cors_origins.split(",")]


# Singleton instance
settings = Settings()
