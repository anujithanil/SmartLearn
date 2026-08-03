import os
from dotenv import load_dotenv

load_dotenv()

class Config:

    SECRET_KEY = os.getenv("SECRET_KEY")

    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY")

    DB_USERNAME = os.getenv("DB_USERNAME")
    DB_PASSWORD = os.getenv("DB_PASSWORD")
    DB_HOST = os.getenv("DB_HOST")
    DB_NAME = os.getenv("DB_NAME")
    DATABASE_URL = os.getenv("DATABASE_URL")

    if DATABASE_URL:
        SQLALCHEMY_DATABASE_URI = DATABASE_URL
    elif all([DB_USERNAME, DB_PASSWORD, DB_HOST, DB_NAME]):
        SQLALCHEMY_DATABASE_URI = (
            f"mysql+pymysql://"
            f"{DB_USERNAME}:{DB_PASSWORD}@"
            f"{DB_HOST}/"
            f"{DB_NAME}"
        )
    else:
        SQLALCHEMY_DATABASE_URI = "sqlite:///smartlearn.db"

    SQLALCHEMY_TRACK_MODIFICATIONS = False

    MY_CLOUD_NAME=os.getenv("MY_CLOUD_NAME")
    MY_API_KEY=os.getenv("MY_API_KEY")
    MY_API_SECRET=os.getenv("MY_API_SECRET")

    GEMINI_API_KEY=os.getenv("GEMINI_API_KEY")