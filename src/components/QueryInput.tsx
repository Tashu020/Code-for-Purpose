import { useState } from "react";

const QUICK = [
  "Why are rejections rising?",
  "Which region has highest risk?",
  "Compare approval rates",
  "Give me a weekly summary",
  "What is the top rejection reason?",
];

export default function QueryInput({ onAsk, loading }: { onAsk: (q: string) => void; loading: boolean }) {
  const [q, setQ] = useState("");

  const fire = (question: string) => {
    if (!question.trim()) return;
    onAsk(question);
  };

  return (
    <div className="bg-black border border-[#d0bcff]/20 p-4 font-mono relative">
      <div className="absolute top-2 right-3 text-[9px] text-[#d0bcff] opacity-30 tracking-widest">QUERY_INTERFACE_v1</div>

      {/* Command line */}
      <div className="flex items-center gap-3 mb-3">
        <span className="text-[#8b5cf6] text-sm shrink-0">root@clearcredit:~$</span>
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter") fire(q); }}
          placeholder="ASK_QUERY --target=loan_dataset"
          className="flex-1 bg-transparent border-none outline-none text-[#d0bcff] text-sm placeholder:text-[#353535] caret-[#8b5cf6]"
        />
        <button
          onClick={() => fire(q)}
          disabled={loading || !q.trim()}
          className="px-4 py-1 bg-[#8b5cf6] text-black font-black text-[11px] tracking-widest hover:bg-[#d0bcff] disabled:opacity-30 disabled:cursor-not-allowed transition-none"
        >
          {loading ? "PROC..." : "EXECUTE"}
        </button>
      </div>

      {/* Quick fire */}
      <div className="flex flex-wrap gap-2">
        {QUICK.map(qq => (
          <button
            key={qq}
            onClick={() => { setQ(qq); fire(qq); }}
            className="font-mono text-[9px] text-[#494454] border border-[#353535] px-2 py-1 hover:border-[#8b5cf6] hover:text-[#d0bcff] transition-none"
          >
            [ {qq} ]
          </button>
        ))}
      </div>
    </div>
  );
}