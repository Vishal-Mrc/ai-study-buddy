from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests
import os
import io
import json
from dotenv import load_dotenv
from PyPDF2 import PdfReader
from auth import router as auth_router
import re

load_dotenv()

AI_API_KEY = os.getenv("AI_API_KEY")
print("AI API key loaded:", bool(AI_API_KEY))

# -------------------------
# 1. CREATE THE APP FIRST
# -------------------------
app = FastAPI()
app.include_router(auth_router)

# -------------------------
# 2. ADD CORS AFTER APP
# -------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------
# 3. DEFINE MODELS
# -------------------------
class Message(BaseModel):
    role: str
    content: str

class ChatHistory(BaseModel):
    messages: list[Message]


# -------------------------
# 4. ASK ROUTE
# -------------------------
@app.post("/ask")
@app.post("/ask")
def ask_ai(chat: ChatHistory):
    try:
        messages = [msg.dict() for msg in chat.messages]

        print("SENDING TO GROQ:", messages)

        response = requests.post(
            "https://api.groq.com/openai/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {AI_API_KEY}",
                "Content-Type": "application/json"
            },
            json={
                "model": "openai/gpt-oss-20b",
                "messages": messages
            },
            timeout=30
        )

        print("GROQ STATUS:", response.status_code)
        print("GROQ RESPONSE:", response.text)

        if response.status_code != 200:
            return {
                "error": "Groq API request failed",
                "status": response.status_code,
                "details": response.text
            }

        data = response.json()

        if "choices" not in data:
            return {
                "error": "No choices returned from Groq",
                "details": data
            }

        ai_text = data["choices"][0]["message"]["content"]

        return {"answer": ai_text}

    except Exception as e:
        print("ASK ERROR:", str(e))
        return {
            "error": str(e)
        }
# -------------------------
# 5. PDF UPLOAD ROUTE
# -------------------------
@app.post("/upload-pdf")
async def upload_pdf(
    file: UploadFile = File(...),
    output_type: str = Form(...)
):
    contents = await file.read()
    reader = PdfReader(io.BytesIO(contents))
    text = ""
    for page in reader.pages:
        text += page.extract_text() or ""

    excerpt = text[:2000]

    if output_type == "flashcards":
        prompt = f"Create 10 flashcards from this content:\n\n{excerpt}"
        raw = call_groq(prompt)
        flashcards = parse_flashcards(raw)
        return {"flashcards": flashcards}

    elif output_type == "exam":
        prompt = (
    "You must respond with ONLY valid JSON.\n\n"
    "Create a 10-question multiple-choice mock exam from this content:\n\n"
    f"{excerpt}\n\n"
    "Format strictly as a JSON array:\n"
    "[{\"question\":\"...\",\"options\":[\"A\",\"B\",\"C\",\"D\"],\"answer\":\"B\"}]"
)

        raw = call_groq(prompt)
        print("RAW EXAM RESPONSE:", raw)
        exam = parse_exam(raw)
        if not exam:
            return {"error": "Failed to generate exam. Please try a different PDF or check formatting."}
        return {"exam": exam}

    else:
        return {"error": "Invalid output type. Must be 'flashcards' or 'exam'."}

# -------------------------
# 6. HELPER FUNCTIONS
# -------------------------
def call_groq(prompt: str) -> str:
    response = requests.post(
        "https://api.groq.com/openai/v1/chat/completions",
        headers={
            "Authorization": f"Bearer {AI_API_KEY}",
            "Content-Type": "application/json"
        },
        json={
            "model": "openai/gpt-oss-20b",
            "messages": [{"role": "user", "content": prompt}]
        }
    )
    data = response.json()
    return data.get("choices", [{}])[0].get("message", {}).get("content", "")

def parse_flashcards(raw_text: str):
    cards = []
    for block in raw_text.split("Q:")[1:]:
        parts = block.strip().split("A:")
        if len(parts) == 2:
            cards.append({
                "question": parts[0].strip(),
                "answer": parts[1].strip()
            })
    return cards

def parse_exam(raw_text: str):
    try:
        # Extract JSON array from text
        match = re.search(r'\[.*\]', raw_text, re.DOTALL)
        if not match:
            print("No JSON array found in response.")
            return []

        json_text = match.group(0)
        return json.loads(json_text)

    except Exception as e:
        print("Failed to parse exam:", e)
        return []

