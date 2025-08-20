from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from utils import extract_text_from_pdf, extract_text_from_docx
from question_generator import generate_question
from pymongo import MongoClient
import os
import shutil

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = MongoClient("mongodb://localhost:27017/")
db = client["quiz_db"]
collection = db["quizzes"]

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)
@app.get("/")
def home():
    return {"message": "Quiz Generator API is running!"}


@app.post("/generate-quiz")
async def generate_quiz(file: UploadFile = File(...)):
    print("Received file:", file.filename)
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    if file.filename.endswith(".pdf"):
        text = extract_text_from_pdf(file_path)
    elif file.filename.endswith(".docx"):
        text = extract_text_from_docx(file_path)
    else:
        return {"error": "Unsupported file format"}

    sentences = text.split(".")[:10]
    questions = [generate_question(sentence.strip()) for sentence in sentences if sentence.strip()]

    quiz_data = {"filename": file.filename, "questions": questions}
    collection.insert_one(quiz_data)

    return {"filename": file.filename, "questions": questions}
