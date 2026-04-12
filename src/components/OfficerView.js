import { useState, useContext } from "react";
import UploadBox from "./UploadBox";
import QueryInput from "./QueryInput";
import { AppContext } from "../context/AppContext";

export default function OfficerView() {
  const { data } = useContext(AppContext);
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState("");

  const handleAsk = async (question) => {
    setLoading(true);
    setAnswer("");
    try {
      const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:8000";
      const response = await fetch(`${apiUrl}/query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          dataset: data && data.length > 0 ? data : [],
        }),
      });
      const result = await response.json();
      setAnswer(result.answer);
    } catch (error) {
      console.error("Error querying officer backend:", error);
      setAnswer("Error: Could not get a response from the server.");
    } finally {
      setLoading(false);
    }
  };

  const formatAnswer = (text) => {
    if (!text) return null;
    return text.split("\n").map((line, i) => {
      let cleanLine = line.trim();
      let isBullet = false;
      let isNumber = false;
      let numberPrefix = "";

      // Detect and strip bullet prefix
      if (cleanLine.startsWith("* ") || cleanLine.startsWith("- ")) {
        cleanLine = cleanLine.substring(2);
        isBullet = true;
      } 
      // Detect numbered list prefix (e.g., "1. ")
      else {
        const numMatch = cleanLine.match(/^(\d+\.\s+)(.*)/);
        if (numMatch) {
          numberPrefix = numMatch[1];
          cleanLine = numMatch[2];
          isNumber = true;
        }
      }

      // Handle Bold within the remaining text
      const parts = cleanLine.split(/(\*\*.*?\*\*)/g);
      const formattedParts = parts.map((part, j) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={j} style={{ color: "white", fontWeight: "700" }}>
              {part.slice(2, -2)}
            </strong>
          );
        }
        return part;
      });

      if (isBullet) {
        return (
          <li key={i} style={{ marginLeft: "24px", marginBottom: "8px", color: "#cbd5e1" }}>
            {formattedParts}
          </li>
        );
      }

      if (isNumber) {
        return (
          <div key={i} style={{ display: "flex", gap: "8px", marginLeft: "8px", marginBottom: "8px", color: "#cbd5e1" }}>
            <span style={{ color: "#38bdf8", fontWeight: "700", minWidth: "24px" }}>{numberPrefix}</span>
            <span>{formattedParts}</span>
          </div>
        );
      }

      // Handle empty lines (paragraph breaks)
      if (!cleanLine) return <div key={i} style={{ height: "16px" }} />;

      return (
        <p key={i} style={{ marginBottom: "12px", color: "#cbd5e1" }}>
          {formattedParts}
        </p>
      );
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--surface-0)",
        color: "white",
        padding: "48px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h1
          style={{
            fontSize: "40px",
            marginBottom: "12px",
            fontWeight: "700",
          }}
        >
          Credit Officer Dashboard
        </h1>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "18px",
            marginBottom: "32px",
          }}
        >
          Analyse loan portfolios, investigate anomalies and ask questions about
          your dataset.
        </p>

        <div
          style={{
            marginTop: "24px",
            background: "#0f172a",
            border: "1px solid #1e293b",
            borderRadius: "20px",
            padding: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "16px",
            }}
          >
            <h3 style={{ color: "white", margin: 0 }}>
              Choose how to continue
            </h3>

            <span style={{ color: "#94a3b8", fontSize: "14px" }}>
              {data && data.length > 0
                ? `${data.length} records loaded — AI will use this context`
                : "Upload CSV or ask directly from policy RAG"}
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
            }}
          >
            <div
              style={{
                background: "#111827",
                border: "1px solid #1f2937",
                borderRadius: "16px",
                padding: "20px",
              }}
            >
              <h4
                style={{
                  color: "white",
                  marginBottom: "8px",
                  fontSize: "20px",
                }}
              >
                Data Source
              </h4>

              <p
                style={{
                  color: "#94a3b8",
                  marginBottom: "16px",
                  fontSize: "14px",
                }}
              >
                Upload loan records for dataset-specific analysis.
              </p>

              <UploadBox />
            </div>

            <div
              style={{
                background: "#111827",
                border: "1px solid #1f2937",
                borderRadius: "16px",
                padding: "20px",
              }}
            >
              <h4
                style={{
                  color: "white",
                  marginBottom: "8px",
                  fontSize: "20px",
                }}
              >
                AI Assistant
              </h4>

              <p
                style={{
                  color: "#94a3b8",
                  marginBottom: "16px",
                  fontSize: "14px",
                }}
              >
                Ask questions about the uploaded dataset or general risk policy.
              </p>

              <QueryInput onAsk={handleAsk} loading={loading} />
            </div>
          </div>

          {answer && (
            <div
              style={{
                marginTop: "24px",
                padding: "28px",
                background: "#1e293b",
                borderRadius: "16px",
                border: "1px solid #334155",
                lineHeight: "1.7",
                animation: "fadeIn 0.5s ease-out",
                boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "20px",
                  color: "#38bdf8",
                  fontSize: "14px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "22px" }}>
                  smart_toy
                </span>
                AI Analysis Results
              </div>
              <div style={{ color: "#cbd5e1", fontSize: "16px" }}>
                {formatAnswer(answer)}
              </div>
            </div>
          )}
        </div>
      </div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}