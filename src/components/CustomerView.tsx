import { useState } from "react";

function calcApproval(income: number, debt: number, credit: number) {
  let risk = 0;
  if (credit < 600) risk += 35; else if (credit < 700) risk += 15;
  const dti = income > 0 ? (debt / income) * 100 : 100;
  if (dti > 50) risk += 30; else if (dti > 35) risk += 15;
  return Math.max(0, Math.min(100, Math.round(100 - risk)));
}

export default function CustomerView() {
  const [form, setForm] = useState({ income: 35000, debt: 18000, credit: 580, loan: 100000, employment: "Salaried", purpose: "Home" });
  const [result, setResult] = useState<null | { chance: number; dti: number; reasons: string[] }>(null);
  const upd = (k: string, v: string | number) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    const dti = Math.round((form.debt / form.income) * 100);
    const chance = calcApproval(form.income, form.debt, form.credit);
    const reasons: string[] = [];
    if (form.credit < 600) reasons.push(`Credit score ${form.credit} below minimum threshold of 600`);
    if (dti > 50) reasons.push(`Debt-to-income ratio of ${dti}% exceeds the 50% limit`);
    if (form.loan > form.income * 5) reasons.push(`Loan is ${(form.loan / form.income).toFixed(1)}× your annual income`);
    if (form.employment === "Unemployed") reasons.push("Employment status: Unemployed — high risk classification");
    setResult({ chance, dti, reasons });
  };

  const chance = result?.chance ?? 0;
  const cc = chance >= 60 ? "text-[#6ee7b7] border-[#6ee7b7]" : chance >= 40 ? "text-[#ffb95f] border-[#ffb95f]" : "text-[#ffb4ab] border-[#ffb4ab]";
  const verdict = chance >= 60 ? "LIKELY APPROVED" : chance >= 40 ? "BORDERLINE REVIEW" : "LIKELY REJECTED";

  const inputCls = "w-full bg-[#0e0e0e] border border-[#353535] px-3 py-2 font-mono text-xs text-[#e2e2e2] outline-none focus:border-[#8b5cf6] transition-none placeholder:text-[#353535]";
  const labelCls = "font-mono text-[9px] text-[#494454] tracking-widest uppercase mb-1 block";

  return (
    <div className="flex flex-col gap-4 h-full overflow-y-auto no-scroll pb-4">
      {/* Header */}
      <div className="bg-[#0e0e0e] border-l-4 border-[#8b5cf6] px-4 py-3">
        <h2 className="font-headline font-black text-lg tracking-tighter text-white uppercase">Applicant Decision Explainer</h2>
        <p className="font-mono text-[10px] text-[#494454] mt-1">Enter applicant profile to generate plain-English risk assessment + FCA-compliant explanation</p>
      </div>

      {/* Form */}
      <div className="bg-[#0e0e0e] border border-[#353535] p-4">
        <div className="grid grid-cols-2 gap-4 mb-4">
          {[
            { label: "Annual income (£)", field: "income" },
            { label: "Total debt (£)", field: "debt" },
            { label: "Credit score", field: "credit" },
            { label: "Loan amount (£)", field: "loan" },
          ].map(({ label, field }) => (
            <div key={field}>
              <label className={labelCls}>{label}</label>
              <input type="number" value={(form as any)[field]} onChange={e => upd(field, Number(e.target.value))} className={inputCls} />
            </div>
          ))}
          <div>
            <label className={labelCls}>Employment</label>
            <select value={form.employment} onChange={e => upd("employment", e.target.value)} className={inputCls}>
              {["Salaried","Self-employed","Part-time","Unemployed"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label className={labelCls}>Loan purpose</label>
            <select value={form.purpose} onChange={e => upd("purpose", e.target.value)} className={inputCls}>
              {["Home","Education","Business","Personal","Vehicle"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
        </div>
        <button onClick={submit} className="w-full bg-[#8b5cf6] text-black font-headline font-black py-2.5 text-xs tracking-widest hover:bg-[#d0bcff] transition-none">
          RUN ANALYSIS // GENERATE REPORT
        </button>
      </div>

      {/* Result */}
      {result && (
        <>
          <div className="grid grid-cols-3 gap-px bg-[#353535]">
            {[
              { label: "APPROVAL CHANCE", val: `${result.chance}%`, cls: cc },
              { label: "DTI RATIO", val: `${result.dti}%`, cls: result.dti > 50 ? "text-[#ffb4ab] border-[#ffb4ab]" : "text-[#6ee7b7] border-[#6ee7b7]" },
              { label: "DECISION", val: verdict, cls: cc },
            ].map(m => (
              <div key={m.label} className="bg-[#0e0e0e] p-4 flex flex-col gap-2">
                <span className="font-mono text-[9px] text-[#494454] tracking-widest">{m.label}</span>
                <span className={`font-headline font-black text-xl tracking-tighter ${m.cls.split(" ")[0]}`}>{m.val}</span>
              </div>
            ))}
          </div>

          <div className={`bg-[#0e0e0e] border-l-2 p-4 ${result.reasons.length ? "border-[#ffb4ab]" : "border-[#6ee7b7]"}`}>
            <div className="font-mono text-[9px] tracking-widest mb-3" style={{ color: result.reasons.length ? "#ffb4ab" : "#6ee7b7" }}>
              {result.reasons.length ? ">> REJECTION_FACTORS_IDENTIFIED" : ">> NO_CRITICAL_RISK_FACTORS"}
            </div>
            {result.reasons.length > 0 ? (
              <div className="flex flex-col gap-1.5 mb-3">
                {result.reasons.map((r, i) => (
                  <p key={i} className="font-mono text-[11px] text-[#cbc3d7]">▸ {r}</p>
                ))}
              </div>
            ) : (
              <p className="font-mono text-[11px] text-[#6ee7b7] mb-3">Applicant profile meets approval criteria. Strong candidate.</p>
            )}
            <div className="pt-2 border-t border-[#1b1b1b] font-mono text-[9px] text-[#494454]">
              SOURCE: risk_policy.txt · fca_consumer_duty.pdf · loans.csv
            </div>
          </div>
        </>
      )}
    </div>
  );
}