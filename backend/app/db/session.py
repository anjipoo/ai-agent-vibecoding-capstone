from collections.abc import Generator
from pathlib import Path

from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

from app.config import PROJECT_ROOT, settings


def _resolve_database_url(url: str) -> str:
    if not url.startswith("sqlite"):
        return url

    db_path = url.replace("sqlite:///", "", 1)
    if db_path.startswith("./"):
        db_path = str(PROJECT_ROOT / db_path[2:])
    elif not Path(db_path).is_absolute():
        db_path = str(PROJECT_ROOT / db_path)

    Path(db_path).parent.mkdir(parents=True, exist_ok=True)
    return f"sqlite:///{db_path}"


database_url = _resolve_database_url(settings.database_url)
connect_args: dict[str, object] = {}

if database_url.startswith("sqlite"):
    connect_args = {"check_same_thread": False}

engine = create_engine(database_url, connect_args=connect_args)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
