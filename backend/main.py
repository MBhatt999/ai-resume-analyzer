from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import pdfplumber

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():

    return {
        "message": "Backend working successfully"
    }

@app.post("/analyze-resume")
async def analyze_resume(
    resume: UploadFile = File(...)
):

    contents = await resume.read()

    with open("temp_resume.pdf", "wb") as f:
        f.write(contents)

    extracted_text = ""

    with pdfplumber.open("temp_resume.pdf") as pdf:

        for page in pdf.pages:

            text = page.extract_text()

            if text:
                extracted_text += text

    result = {

        "ats_score": "87",

        "skills": [
            "React",
            "Python",
            "MongoDB",
            "FastAPI"
        ],

        "missing_skills": [
            "Docker",
            "AWS",
            "CI/CD"
        ],

        "suggestions": f"""
        Resume analyzed successfully.

        Your resume shows good full stack development skills.

        Improve project descriptions,
        add quantified achievements,
        and include deployment experience.

        Extracted Resume Length:
        {len(extracted_text)} characters.
        """,

        "interview_questions": [
            "Explain React hooks.",
            "Difference between SQL and NoSQL?",
            "Explain REST APIs.",
            "What is FastAPI?",
            "Explain JWT authentication."
        ]
    }

    return result