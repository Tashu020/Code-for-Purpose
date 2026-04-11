import { useState } from "react";

const QUICK = [
  "Why are rejections rising?",
  "Which region has highest risk?",
  "Compare approved vs rejected",
  "Give me a weekly summary",
  "What is the top rejection reason?",
];

export default function QueryInput({ onAsk, loading }) {
  const [question, setQuestion] = useState("");

  const handleAsk = () => {
    if (!question.trim()) return;
    onAsk(question);
  };

  const handleKey = (e) => {
    if (e.key === "Enter") handleAsk();
  };

  return (
    <div className="card">
      <div className="card-title">Ask a question</div>
      <div className="query-row">
        <input
          className="query-input"
          type="text"
          placeholder="e.g. Why did approvals drop in South region?"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKey}
        />
        <button className="ask-btn" onClick={handleAsk} disabled={loading || !question.trim()}>
          {loading ? <span className="loading-dot">Analysing...</span> : "Ask"}
        </button>
      </div>
      <div className="quick-btns">
        {QUICK.map((q) => (
          <button key={q} className="quick-btn" onClick={() => { setQuestion(q); onAsk(q); }}>
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}