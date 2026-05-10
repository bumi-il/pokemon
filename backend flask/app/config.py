import os

from dotenv import load_dotenv


load_dotenv()


class Config:
    SQLALCHEMY_DATABASE_URI = "sqlite:///default.db"
    SQLALCHEMY_BINDS = {
        "pokemon": "sqlite:///pokemon.db",
        "chat": "sqlite:///chat.db"
    }
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    OPENAI_SECRET_KEY = os.getenv("OPENAI_SECRET_KEY")
