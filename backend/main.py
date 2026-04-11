from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

from src.risk_metrics import compute_risk_score, compute_approval_chance
from src.llm import ask_groq

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CustomerRequest(BaseModel):
    income: float
    debt: float
    credit_score: int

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