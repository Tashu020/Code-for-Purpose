from groq import Groq
from dotenv import load_dotenv
from pathlib import Path
import os

from src.retriever import get_relevant_chunks

env_path = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(dotenv_path=env_path)

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def ask_groq(question, applicant_data):
    policy_text = get_relevant_chunks(question)

    prompt = f"""
Applicant data:
{applicant_data}

Relevant policy:
{policy_text}

Question:
{question}

Answer clearly and explain which policy caused the rejection.
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "system",
                "content": "You are an explainable banking assistant."
            },
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return response.choices[0].message.content