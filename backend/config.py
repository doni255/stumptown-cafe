from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "Stumptown Cafe API"
    debug: bool = True
    api_v1_prefix: str = "/api/v1"
    database_url: str = "sqlite:///./cafe.db"

    class Config:
        env_file = ".env"


settings = Settings()
