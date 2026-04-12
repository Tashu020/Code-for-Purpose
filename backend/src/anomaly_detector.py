def detect_anomalies(df):
    alerts = []

    rejection_rate = (df["LoanApproved"] == 0).mean() * 100

    if rejection_rate > 60:
        alerts.append(f"⚠ High rejection rate: {round(rejection_rate,1)}%")

    high_risk = len(df[df["Risk_Score"] > 70])
    if high_risk > len(df) * 0.3:
        alerts.append("⚠ Too many high-risk applicants")

    return alerts