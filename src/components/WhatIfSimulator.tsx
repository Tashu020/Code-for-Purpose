import { useState } from "react";

function calcApproval(income: number, debt: number, credit: number): number {
  let risk = 0;
  if (credit < 600) risk += 35; else if (credit < 700) risk += 15;
  const dti = income > 0 ? (debt / income) * 100 : 100;
  if (dti > 50) risk += 30; else if (dti > 35) risk += 15;
  return Math.max(0, Math.min(100, Math.round(100 - risk)));
}

function riskLabel(pct: number) {
  if (pct >= 60) return { text: "Likely Approved",   color: "var(--green)" };
  if (pct >= 40) return { text: "Borderline Review", color: "var(--gold)"  };
  return               { text: "Likely Rejected",    color: "var(--red)"   };
}

interface SliderProps {
  label: string; value: number; min: number; max: number;
  step: number; fmt: (v: number) => string; set: (v: number) => void;
}
function Slider({ label, value, min, max, step, fmt, set }: SliderProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <span className="section-label">{label}</span>
        <span style={{ fontFamily: "var(--mono)", fontSize: 12, fontWeight: 600, color: "var(--text-primary)" }}>
          {fmt(value)}
        </span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => set(Number(e.target.value))} />
    </div>
  );
}

export default function WhatIfSimulator() {
  const [income, setIncome] = useState(40000);
  const [debt,   setDebt]   = useState(15000);
  const [credit, setCredit] = useState(650);

  const chance = calcApproval(income, debt, credit);
  const dti = income > 0 ? Math.round((debt / income) * 100) : 0;
  const { text, color } = riskLabel(chance);

  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="section-label mb-1">What-if Simulator</div>
          <p style={{ fontSize: 12, color: "var(--text-muted)" }}>Model approval probability in real time</p>
        </div>
        <span className="tag tag-accent">Live Calc</span>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="flex flex-col gap-5">
          <Slider label="Annual Income" value={income} min={10000} max={150000} step={1000}
            fmt={v => `${v.toLocaleString()}`} set={setIncome} />
          <Slider label="Total Debt"    value={debt}   min={0}     max={100000} step={500}
            fmt={v => `${v.toLocaleString()}`} set={setDebt}   />
          <Slider label="Credit Score"  value={credit} min={300}   max={900}    step={10}
            fmt={v => `${v} / 900`}             set={setCredit} />
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 10, fontFamily: "var(--mono)", fontSize: 11 }}>
            <span style={{ color: "var(--text-muted)" }}>DTI Ratio: </span>
            <span style={{ color: dti > 50 ? "var(--red)" : "var(--green)", fontWeight: 600 }}>{dti}%</span>
            {dti > 50 && <span style={{ color: "var(--red)" }}> — exceeds 50% limit</span>}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 rounded-xl p-5"
          style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}>
          <span className="section-label">Approval Probability</span>
          <span style={{
            fontFamily: "var(--display)", fontSize: 54, fontWeight: 700,
            letterSpacing: "-0.04em", color, lineHeight: 1, transition: "color 0.4s ease"
          }}>
            {chance}<span style={{ fontSize: 22 }}>%</span>
          </span>
          <span className="tag" style={{
            background: `${color}18`, color,
            border: `1px solid ${color}35`, fontFamily: "var(--mono)"
          }}>
            {text}
          </span>
          <div className="w-full rounded-full" style={{ height: 3, background: "var(--surface-4)" }}>
            <div className="rounded-full" style={{
              height: "100%", width: `${chance}%`, background: color,
              transition: "width 0.5s cubic-bezier(0.4,0,0.2,1)"
            }} />
          </div>
        </div>
      </div>
    </div>
  );
}