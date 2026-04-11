def compute_risk_score(income, debt, credit_score):
    dti = (debt / income) * 100 if income > 0 else 100

    risk = 0

    if credit_score < 600:
        risk += 40
    elif credit_score < 700:
        risk += 20

    if dti > 50:
        risk += 35
    elif dti > 40:
        risk += 15

    return min(risk, 100)

def compute_approval_chance(income, debt, credit_score):
    return max(0, 100 - compute_risk_score(income, debt, credit_score))