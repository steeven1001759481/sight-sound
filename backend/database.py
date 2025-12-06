# backend/database.py
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost")
DB_NAME = os.getenv("DB_NAME", "sight_sound_db")

client = AsyncIOMotorClient(MONGO_URI)
db = client[DB_NAME]

def get_movie_collection():
    return db["movies"]
