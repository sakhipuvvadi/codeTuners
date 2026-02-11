from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json

from groq_service import analyze_code
from storage import save_analysis

app = FastAPI()

# Enable CORS for React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # exact frontend origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CodeRequest(BaseModel):
    code: str
    language: str

def safe_parse(text):
    try:
        start = text.find("{")
        end = text.rfind("}") + 1
        return json.loads(text[start:end])
    except:
        return None

@app.post("/analyze")
def analyze(request: CodeRequest):

    raw_output = analyze_code(request.code, request.language)
    print(raw_output)
    parsed = safe_parse(raw_output)

    if not parsed:
        return {"error": "Invalid JSON from model"}

    save_analysis(parsed)

    return parsed
