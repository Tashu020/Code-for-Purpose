import pandas as pd
import os

DATA_PATH = os.path.join(os.path.dirname(__file__), "D:\Project\Code for purpose\Code-for-Purpose\backend\data\final_loans_dataset.csv")

def load_data():
    return pd.read_csv(DATA_PATH)

def get_summary(df):
    total = len(df)
    approved = len(df[df["LoanApproved"] == 1])
    rejected = total - approved

    return {
        "total": total,
        "approved": approved,
        "rejected": rejected,
        "approval_rate": round((approved / total) * 100, 1)
    }

def get_city_distribution(df):
    return df.groupby("City")["LoanApproved"].count().to_dict()

def get_risk_distribution(df):
    return {
        "low": len(df[df["Risk_Score"] < 30]),
        "medium": len(df[(df["Risk_Score"] >= 30) & (df["Risk_Score"] < 70)]),
        "high": len(df[df["Risk_Score"] >= 70])
    }