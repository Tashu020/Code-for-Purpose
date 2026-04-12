import { useState } from "react";

const QUICK = [
  "Why are rejections rising?",
  "Which region has highest risk?",
  "Compare approval rates",
  "Weekly summary",
  "Top rejection reason?",
];

export default function QueryInput({ onAsk, loading }: { onAsk: (q: string) => void; loading: boolean }) {
  const [q, setQ] = useState("");
  const fire = (question: string) => { if (!question.trim()) return; onAsk(question); };

  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="section-label mb-1">Query Interface</div>
          <p style={{ fontSize: 12, color: "var(--text-muted)" }}>Ask anything about your loan portfolio</p>
        </div>
        <span className="tag tag-muted" style={{ fontSize: 9 }}>v1.0</span>
      </div>

      <div className="flex gap-2 mb-3">
        <input value={q} onChange={e => setQ(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter") fire(q); }}
          placeholder="Ask a question about the dataset..."
          className="input-field flex-1" />
        <button onClick={() => fire(q)} disabled={loading || !q.trim()} className="btn-primary shrink-0">
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="spin rounded-full border-2 inline-block"
                style={{ width: 12, height: 12, borderColor: "rgba(255,255,255,0.3)", borderTopColor: "white" }} />
              Processing
            </span>
          ) : "Run Query"}
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {QUICK.map(qq => (
          <button key={qq} onClick={() => { setQ(qq); fire(qq); }} className="btn-ghost" style={{ fontSize: 11 }}>
            {qq}
          </button>
        ))}
      </div>
    </div>
  );
}