import { useState } from "react";

export default function QueryInput({ onAsk }) {
  const [question, setQuestion] = useState("");

  return (
    <div style={{ marginTop: "20px" }}>
      <input
        type="text"
        placeholder="Ask a question..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        style={{
          width: "300px",
          padding: "10px"
        }}
      />

      <button
        onClick={() => onAsk(question)}
        style={{ marginLeft: "10px", padding: "10px" }}
      >
        Ask
      </button>
    </div>
  );
}