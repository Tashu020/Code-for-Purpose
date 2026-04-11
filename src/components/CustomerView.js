import { useState } from "react";

export default function CustomerView() {
  const [income, setIncome] = useState(30000);
  const [debt, setDebt] = useState(20000);
  const [creditScore, setCreditScore] = useState(550);
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    const response = await fetch("http://127.0.0.1:8000/explain", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        income,
        debt,
        credit_score: creditScore
      })
    });

    const data = await response.json();
    setResult(data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Loan Decision Explainer</h2>

      <input
        type="number"
        value={income}
        onChange={(e) => setIncome(Number(e.target.value))}
        placeholder="Income"
      />

      <br /><br />

      <input
        type="number"
        value={debt}
        onChange={(e) => setDebt(Number(e.target.value))}
        placeholder="Debt"
      />

      <br /><br />

      <input
        type="number"
        value={creditScore}
        onChange={(e) => setCreditScore(Number(e.target.value))}
        placeholder="Credit Score"
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Explain My Decision
      </button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>Risk Score: {result.risk_score}</h3>
          <h3>Approval Chance: {result.approval_chance}%</h3>
          <p>{result.answer}</p>
        </div>
      )}
    </div>
  );
}