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

function getRejectionReasons(income, debt, creditScore, loanAmount, employment) {
  const reasons = [];
  const dti = income > 0 ? (debt / income) * 100 : 100;
  if (creditScore < 600) reasons.push(`Your credit score of ${creditScore} is below our minimum of 600.`);
  else if (creditScore < 700) reasons.push(`Your credit score of ${creditScore} is in the medium-risk range.`);
  if (dti > 50) reasons.push(`Your debt-to-income ratio is ${Math.round(dti)}%, which exceeds our 50% limit.`);
  else if (dti > 35) reasons.push(`Your debt-to-income ratio is ${Math.round(dti)}%, which is borderline.`);
  if (loanAmount > income * 5) reasons.push(`The loan amount is ${(loanAmount / income).toFixed(1)}x your annual income, which is above our 5x threshold.`);
  if (employment === "Unemployed") reasons.push("Your employment status is Unemployed, which is a high-risk factor.");
  return reasons;
}

function getAdvice(income, debt, creditScore) {
  const advice = [];
  if (creditScore < 700) advice.push("Pay bills on time for 3-6 months to improve your credit score.");
  if (debt / income > 0.35) advice.push("Try to reduce existing debt before applying — aim for a debt-to-income ratio below 35%.");
  advice.push("Consider applying for a smaller loan amount to increase approval chances.");
  return advice;
}

export default function CustomerView() {
  const [form, setForm] = useState({
    income: 35000, debt: 18000, credit_score: 580,
    loan_amount: 100000, employment: "Salaried", purpose: "Home"
  });
  const [result, setResult] = useState(null);

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    const chance = getApprovalChance(form.income, form.debt, form.credit_score);
    const dti = Math.round((form.debt / form.income) * 100);
    const reasons = getRejectionReasons(form.income, form.debt, form.credit_score, form.loan_amount, form.employment);
    const advice = getAdvice(form.income, form.debt, form.credit_score);
    setResult({ chance, dti, reasons, advice });
  };

  const chanceColor = result
    ? result.chance >= 60 ? "#15803d" : result.chance >= 40 ? "#b45309" : "#b91c1c"
    : "var(--text)";

  return (
    <div className="card">
      <div className="card-title">Understand your loan decision</div>
      <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 18 }}>
        Enter your details to get a plain-English explanation of your approval chances and what you can do to improve them.
      </p>
      <div className="form-grid">
        {[
          { label: "Annual income (£)", field: "income" },
          { label: "Total debt (£)", field: "debt" },
          { label: "Credit score (300–900)", field: "credit_score" },
          { label: "Loan amount (£)", field: "loan_amount" },
        ].map(({ label, field }) => (
          <div className="form-group" key={field}>
            <label>{label}</label>
            <input type="number" value={form[field]}
              onChange={(e) => update(field, Number(e.target.value))} />
          </div>
        ))}
        <div className="form-group">
          <label>Employment</label>
          <select value={form.employment} onChange={(e) => update("employment", e.target.value)}>
            {["Salaried", "Self-employed", "Part-time", "Unemployed"].map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Loan purpose</label>
          <select value={form.purpose} onChange={(e) => update("purpose", e.target.value)}>
            {["Home", "Education", "Business", "Personal", "Vehicle"].map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <button className="submit-btn" onClick={handleSubmit}>
        Explain my decision
      </button>

      {result && (
        <div style={{ marginTop: 20 }}>
          <div className="result-metrics">
            <div className="result-box">
              <div className="result-box-label">Approval chance</div>
              <div className="result-box-value" style={{ color: chanceColor }}>{result.chance}%</div>
            </div>
            <div className="result-box">
              <div className="result-box-label">Debt-to-income</div>
              <div className="result-box-value" style={{ color: result.dti > 50 ? "#b91c1c" : "var(--text)" }}>{result.dti}%</div>
            </div>
            <div className="result-box">
              <div className="result-box-label">Decision</div>
              <div className="result-box-value" style={{ fontSize: 16, paddingTop: 4, color: chanceColor }}>
                {result.chance >= 60 ? "Likely approved" : result.chance >= 40 ? "Borderline" : "Likely rejected"}
              </div>
            </div>
          </div>

          <div className="answer-box">
            {result.reasons.length > 0 ? (
              <>
                <strong>Main concerns:</strong>{"\n"}
                {result.reasons.map((r, i) => `  ${i + 1}. ${r}`).join("\n")}
                {"\n\n"}<strong>What you can do:</strong>{"\n"}
                {result.advice.map((a, i) => `  ${i + 1}. ${a}`).join("\n")}
              </>
            ) : (
              "Your profile looks strong. There are no major risk factors identified. You have a good chance of approval."
            )}
          </div>
          <div className="source-badge" style={{ marginTop: 10 }}>
            Source: risk_policy.txt + loans.csv
          </div>
        </div>
      )}
    </div>
  );
}