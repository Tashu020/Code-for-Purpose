import { useState } from "react";

function calcApproval(income: number, debt: number, credit: number): number {
  let risk = 0;
  if (credit < 600) risk += 35; else if (credit < 700) risk += 15;
  const dti = income > 0 ? (debt / income) * 100 : 100;
  if (dti > 50) risk += 30; else if (dti > 35) risk += 15;
  return Math.max(0, Math.min(100, Math.round(100 - risk)));
}

function riskLabel(pct: number) {
  if (pct >= 60) return { text: "LIKELY_APPROVED", color: "text-[#6ee7b7]", bar: "bg-[#6ee7b7]" };
  if (pct >= 40) return { text: "BORDERLINE_REVIEW", color: "text-[#ffb95f]", bar: "bg-[#ffb95f]" };
  return { text: "LIKELY REJECTED", color: "text-[#ffb4ab]", bar: "bg-[#ffb4ab]" };
}

interface SliderProps { label: string; value: number; min: number; max: number; step: number; fmt: (v: number) => string; set: (v: number) => void; }
function Slider({ label, value, min, max, step, fmt, set }: SliderProps) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between items-center">
        <span className="font-mono text-[9px] text-[#494454] tracking-widest uppercase">{label}</span>
        <span className="font-mono text-[11px] text-[#d0bcff] font-bold">{fmt(value)}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => set(Number(e.target.value))}
        className="w-full h-px appearance-none bg-[#353535] cursor-pointer accent-[#8b5cf6]" />
    </div>
  );
}

export default function WhatIfSimulator() {
  const [income, setIncome] = useState(40000);
  const [debt,   setDebt]   = useState(15000);
  const [credit, setCredit] = useState(650);

  const chance = calcApproval(income, debt, credit);
  const dti = income > 0 ? Math.round((debt / income) * 100) : 0;
  const { text, color, bar } = riskLabel(chance);

  return (
    <div className="bg-[#0e0e0e] border border-[#353535] p-4">
      <div className="flex items-center justify-between mb-4">
        <span className="font-headline font-bold text-xs text-[#8b5cf6] tracking-widest uppercase">What-if Simulator</span>
        <span className="font-mono text-[9px] text-[#494454] border border-[#353535] px-2 py-0.5">LIVE CALC</span>
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div className="flex flex-col gap-4">
          <Slider label="Income"       value={income} min={10000} max={150000} step={1000} fmt={v=>`£${v.toLocaleString()}`} set={setIncome} />
          <Slider label="Debt"         value={debt}   min={0}     max={100000} step={500}  fmt={v=>`£${v.toLocaleString()}`} set={setDebt}   />
          <Slider label="Credit score" value={credit} min={300}   max={900}    step={10}   fmt={v=>`${v}/900`}              set={setCredit} />
          <div className="font-mono text-[10px] text-[#494454] pt-1 border-t border-[#1b1b1b]">
            DTI RATIO: <span className={dti > 50 ? "text-[#ffb4ab]" : "text-[#6ee7b7]"}>{dti}%</span>
            {dti > 50 && <span className="text-[#ffb4ab]"> — EXCEEDS 50% LIMIT</span>}
          </div>
        </div>

        <div className="bg-black border border-[#d0bcff]/15 flex flex-col items-center justify-center gap-3 p-4">
          <span className="font-mono text-[9px] text-[#494454] tracking-widest">APPROVAL_PROBABILITY</span>
          <span className={`font-headline font-black text-5xl tracking-tighter ${color}`}>
            {chance}<span className="text-xl">%</span>
          </span>
          <span className={`font-mono text-[10px] ${color}`}>{text}</span>
          <div className="w-full h-[2px] bg-[#353535] mt-1">
            <div className={`h-full ${bar} transition-all duration-500`} style={{ width:`${chance}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}