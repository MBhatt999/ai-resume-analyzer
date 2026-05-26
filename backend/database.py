from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()

client = MongoClient(
    os.getenv("MONGO_URL")
)

db = client["ai_resume_analyzer"]

users_collection = db["users"]

resumes_collection = db["resumes"]

interviews_collection = db["interviews"]