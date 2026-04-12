from fastapi import FastAPI
from pydantic import BaseModel
from typing import Optional, List, Dict
from fastapi.middleware.cors import CORSMiddleware

from src.risk_metrics import compute_risk_score, compute_approval_chance
from src.llm import ask_groq, ask_officer

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

print("[STARTUP] Initializing Credit Risk Backend...")

@app.get("/")
def health_check():
    return {"status": "ok", "message": "Credit Risk Q&A Backend is active"}

@app.middleware("http")
async def log_requests(request, call_next):
    print(f"[LOG] {request.method} {request.url.path}")
    response = await call_next(request)
    return response

class CustomerRequest(BaseModel):
    income: float
    debt: float
    credit_score: int

class QueryRequest(BaseModel):
    question: str
    dataset: Optional[List[Dict]] = None

@app.post("/explain")
def explain(body: CustomerRequest):
    risk = compute_risk_score(
        body.income,
        body.debt,
        body.credit_score
    )

    approval = compute_approval_chance(
        body.income,
        body.debt,
        body.credit_score
    )

    applicant_data = f"""
Income: {body.income}
Debt: {body.debt}
Credit Score: {body.credit_score}
Risk Score: {risk}
Approval Chance: {approval}
"""

    question = "Why might this customer be rejected for a loan and how can they improve?"

    answer = ask_groq(question, applicant_data)

    return {
        "risk_score": risk,
        "approval_chance": approval,
        "answer": answer
    }

import re

def get_dataset_summary(dataset):
    if not dataset: return "No data available."
    total = len(dataset)
    try:
        # Attempt to calculate basic metrics if columns exist
        incomes = [float(r.get('income', r.get('Income', 0)) or 0) for r in dataset]
        scores = [float(r.get('credit_score', r.get('CreditScore', 0)) or 0) for r in dataset]
        avg_income = sum(incomes) / total if total > 0 else 0
        avg_score = sum(scores) / total if total > 0 else 0
        return f"Dataset Profile: Total Records: {total}, Average Income: {avg_income:.2f}, Average Credit Score: {avg_score:.2f}"
    except Exception:
        return f"Dataset Profile: {total} records loaded."

def extract_specific_record(question, dataset):
    if not dataset: return None
    # Matches "6th person", "10th record", "row 5", etc.
    match = re.search(r'(\d+)(?:st|nd|rd|th)?\s+(?:person|record|applicant|row)', question, re.IGNORECASE)
    if not match:
        match = re.search(r'row\s+(\d+)', question, re.IGNORECASE)
    
    if match:
        try:
            idx = int(match.group(1)) - 1
            if 0 <= idx < len(dataset):
                return dataset[idx]
        except Exception:
            pass
    return None

def get_ranked_candidates(dataset, question, n=5):
    if not dataset: return []
    q = question.lower()
    
    def val(x, *keys):
        for k in keys:
            v = x.get(k)
            if v is not None:
                try:
                    return float(str(v).replace(',', ''))
                except (ValueError, TypeError):
                    continue
        return 0

    reverse = True
    if "income" in q:
        key_fn = lambda x: val(x, 'income', 'Income', 'Monthly_Income')
    elif "debt" in q or "dti" in q:
        key_fn = lambda x: val(x, 'debt_to_income', 'debt_income_ratio', 'DTI')
        reverse = "lowest" not in q 
    elif "credit score" in q or "top" in q or "best" in q or "most likely" in q:
        def calc_strength(x):
            cs = val(x, 'credit_score', 'CreditScore')
            dti = val(x, 'debt_to_income', 'debt_income_ratio', 'DTI')
            return cs - (dti * 5)
        key_fn = calc_strength
    elif "worst" in q or "lowest" in q:
        key_fn = lambda x: val(x, 'credit_score', 'CreditScore')
        reverse = False
    else:
        return []

    ranked = sorted(dataset, key=key_fn, reverse=reverse)
    return ranked[:n]

@app.post("/query")
def query_officer(body: QueryRequest):
    summary = ""
    specific_record = None
    dataset_sample = None
    ranked_results = None

    if body.dataset and len(body.dataset) > 0:
        summary = get_dataset_summary(body.dataset)
        specific_record = extract_specific_record(body.question, body.dataset)
        ranked_results = get_ranked_candidates(body.dataset, body.question)
        dataset_sample = body.dataset[:5]
    
    answer = ask_officer(body.question, dataset_sample, summary, specific_record, ranked_results)
    return {"answer": answer}