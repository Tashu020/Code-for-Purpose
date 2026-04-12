import { useState } from "react";

function calcApproval(income: number, debt: number, credit: number) {
  let risk = 0;
  if (credit < 600) risk += 35; else if (credit < 700) risk += 15;
  const dti = income > 0 ? (debt / income) * 100 : 100;
  if (dti > 50) risk += 30; else if (dti > 35) risk += 15;
  return Math.max(0, Math.min(100, Math.round(100 - risk)));
}

export default function CustomerView() {
  const [form, setForm] = useState({
    income: 35000, debt: 18000, credit: 580, loan: 100000,
    employment: "Salaried", purpose: "Home",
  });
  const [result, setResult] = useState<null | { chance: number; dti: number; reasons: string[] }>(null);
  const upd = (k: string, v: string | number) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    const dti = Math.round((form.debt / form.income) * 100);
    const chance = calcApproval(form.income, form.debt, form.credit);
    const reasons: string[] = [];
    if (form.credit < 600) reasons.push(`Credit score ${form.credit} is below the minimum threshold of 600`);
    if (dti > 50) reasons.push(`Debt-to-income ratio of ${dti}% exceeds the 50% limit`);
    if (form.loan > form.income * 5) reasons.push(`Loan is ${(form.loan / form.income).toFixed(1)}× your annual income`);
    if (form.employment === "Unemployed") reasons.push("Employment status: Unemployed — high risk classification");
    setResult({ chance, dti, reasons });
  };

  const chance = result?.chance ?? 0;
  const resultColor = chance >= 60 ? "var(--green)" : chance >= 40 ? "var(--gold)" : "var(--red)";
  const verdict = chance >= 60 ? "Likely Approved" : chance >= 40 ? "Borderline Review" : "Likely Rejected";

  return (
    <div className="flex flex-col gap-4">

      {/* Header */}
      <div className="panel p-5" style={{ borderLeft: "3px solid var(--accent)" }}>
        <h2 style={{ fontFamily: "var(--display)", fontSize: 18, fontWeight: 700, letterSpacing: "-0.02em", color: "var(--text-primary)", marginBottom: 4 }}>
          Applicant Decision Explainer
        </h2>
        <p style={{ fontSize: 12, color: "var(--text-muted)" }}>
          Enter applicant profile to generate a risk assessment with FCA-compliant explanation
        </p>
      </div>

      {/* Form */}
      <div className="panel p-5">
        <div className="grid grid-cols-2 gap-4 mb-5">
          {[
            { label: "Annual Income",  field: "income", placeholder: "35000"  },
            { label: "Total Debt",     field: "debt",   placeholder: "18000"  },
            { label: "Credit Score",   field: "credit", placeholder: "580"    },
            { label: "Loan Amount",    field: "loan",   placeholder: "100000" },
          ].map(({ label, field, placeholder }) => (
            <div key={field}>
              <label className="section-label" style={{ display: "block", marginBottom: 6 }}>{label}</label>
              <input type="number" value={(form as any)[field]} placeholder={placeholder}
                onChange={e => upd(field, Number(e.target.value))} className="input-field" />
            </div>
          ))}
          <div>
            <label className="section-label" style={{ display: "block", marginBottom: 6 }}>Employment</label>
            <select value={form.employment} onChange={e => upd("employment", e.target.value)} className="input-field">
              {["Salaried","Self-employed","Part-time","Unemployed"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className="section-label" style={{ display: "block", marginBottom: 6 }}>Loan Purpose</label>
            <select value={form.purpose} onChange={e => upd("purpose", e.target.value)} className="input-field">
              {["Home","Education","Business","Personal","Vehicle"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
        </div>
        <button onClick={submit} className="btn-primary" style={{ width: "100%", padding: "13px" }}>
          Run Analysis · Generate Report
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="flex flex-col gap-3 fade-up">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Approval Chance", val: `${result.chance}%`, color: resultColor },
              { label: "DTI Ratio",       val: `${result.dti}%`,    color: result.dti > 50 ? "var(--red)" : "var(--green)" },
              { label: "Decision",        val: verdict,              color: resultColor },
            ].map(m => (
              <div key={m.label} className="metric-card" style={{ textAlign: "center" }}>
                <div className="section-label" style={{ marginBottom: 8 }}>{m.label}</div>
                <div style={{ fontFamily: "var(--display)", fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em", color: m.color }}>
                  {m.val}
                </div>
              </div>
            ))}
          </div>

          <div className="panel p-4" style={{ borderLeft: `3px solid ${result.reasons.length ? "var(--red)" : "var(--green)"}` }}>
            <div className="section-label mb-2" style={{ color: result.reasons.length ? "var(--red)" : "var(--green)" }}>
              {result.reasons.length ? "Rejection factors identified" : "No critical risk factors"}
            </div>
            {result.reasons.length > 0 ? (
              <div className="flex flex-col gap-2 mb-3">
                {result.reasons.map((r, i) => (
                  <p key={i} className="flex gap-2" style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                    <span style={{ color: "var(--red)", flexShrink: 0 }}>▸</span>{r}
                  </p>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: 13, color: "var(--green)", marginBottom: 12 }}>
                Applicant profile meets approval criteria. Strong candidate.
              </p>
            )}
            <div className="section-label" style={{ borderTop: "1px solid var(--border)", paddingTop: 8 }}>
              Source: risk_policy.txt · fca_consumer_duty.pdf · loans.csv
            </div>
          </div>
        </div>
      )}
    </div>
  );
}