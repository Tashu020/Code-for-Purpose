import { useState } from "react";

function getApprovalChance(income, debt, creditScore) {
  let risk = 0;
  if (creditScore < 600) risk += 35;
  else if (creditScore < 700) risk += 15;
  const dti = income > 0 ? (debt / income) * 100 : 100;
  if (dti > 50) risk += 30;
  else if (dti > 35) risk += 15;
  return Math.max(0, Math.min(100, Math.round(100 - risk)));
}

function getColor(pct) {
  if (pct >= 60) return "#15803d";
  if (pct >= 40) return "#b45309";
  return "#b91c1c";
}

export default function WhatIfSimulator() {
  const [income, setIncome] = useState(40000);
  const [debt, setDebt] = useState(15000);
  const [credit, setCredit] = useState(650);

  const chance = getApprovalChance(income, debt, credit);
  const dti = income > 0 ? Math.round((debt / income) * 100) : 0;
  const color = getColor(chance);

  return (
    <div className="card">
      <div className="card-title">What-if simulator</div>
      <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 16 }}>
        Adjust the sliders to see how changes affect approval chances — no backend needed.
      </p>
      <div className="whatif-grid">
        <div>
          <div className="slider-row">
            <div className="slider-label">
              <span>Annual income</span>
              <span>£{income.toLocaleString()}</span>
            </div>
            <input type="range" min="10000" max="150000" step="1000"
              value={income} onChange={(e) => setIncome(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <div className="slider-label">
              <span>Total debt</span>
              <span>£{debt.toLocaleString()}</span>
            </div>
            <input type="range" min="0" max="100000" step="500"
              value={debt} onChange={(e) => setDebt(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <div className="slider-label">
              <span>Credit score</span>
              <span>{credit} / 900</span>
            </div>
            <input type="range" min="300" max="900" step="10"
              value={credit} onChange={(e) => setCredit(Number(e.target.value))} />
          </div>
          <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 4 }}>
            Debt-to-income ratio: <strong style={{ color: dti > 50 ? "#b91c1c" : "var(--text)" }}>{dti}%</strong>
            {dti > 50 && " — exceeds 50% threshold"}
          </div>
        </div>
        <div className="approval-display">
          <div className="approval-label" style={{ marginBottom: 8 }}>Approval chance</div>
          <div className="approval-pct" style={{ color }}>{chance}%</div>
          <div className="approval-label" style={{ marginTop: 6 }}>
            {chance >= 60 ? "Likely approved" : chance >= 40 ? "Borderline — needs review" : "Likely rejected"}
          </div>
          <div className="approval-bar-wrap" style={{ marginTop: 16 }}>
            <div className="approval-bar" style={{ width: `${chance}%`, background: color }} />
          </div>
        </div>
      </div>
    </div>
  );
}