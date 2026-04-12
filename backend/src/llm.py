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

def ask_officer(question, dataset_sample=None, summary="", specific_record=None, ranked_results=None):
    policy_text = get_relevant_chunks(question)
    
    context_parts = []
    if summary:
        context_parts.append(f"GLOBAL DATASET SUMMARY:\n{summary}")
    
    if ranked_results:
        context_parts.append(f"TOP RANKED DATA (Top results across the WHOLE dataset based on your query):\n{ranked_results}")
    
    if specific_record:
        context_parts.append(f"FOCUSED RECORD DATA (User is asking about this one):\n{specific_record}")
    
    if dataset_sample and not ranked_results:
        context_parts.append(f"DATASET SAMPLE (First 5 records):\n{dataset_sample}")

    context_str = "\n\n".join(context_parts)
    
    prompt = f"""
RELEVANT CREDIT POLICY:
{policy_text}

DATASET CONTEXT:
{context_str}

QUESTION: {question}

INSTRUCTIONS:
You are a senior credit risk analyst. Use the provided policy and dataset context to answer the question.
- If TOP RANKED DATA is provided, use it to answer analytical questions (like "Who are the top 5?").
- If the user asks about a specific person, prioritize FOCUSED RECORD DATA.
- If the user asks about trends, use the GLOBAL DATASET SUMMARY.
- Be concise, professional, and cite specific data points (AppID, Credit Score, DTI) to justify your answer.
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "system",
                "content": "You are an expert credit risk analyst specializing in portfolio auditing."
            },
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return response.choices[0].message.content