export default function InsightCard({ answer, loading }: { answer: string; loading: boolean }) {
  return (
    <div className="panel p-5" style={{ minHeight: 110 }}>
      <div className="flex items-center justify-between mb-3">
        <div className="section-label">Analysis Output</div>
        <span className="tag tag-muted" style={{ fontSize: 9 }}>loans.csv · fca_policy</span>
      </div>

      {loading ? (
        <div className="flex items-center gap-3">
          <span className="spin rounded-full border-2 inline-block"
            style={{ width: 14, height: 14, borderColor: "var(--surface-4)", borderTopColor: "var(--accent)", flexShrink: 0 }} />
          <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>
            Analyzing dataset<span className="blink">█</span>
          </span>
        </div>
      ) : answer ? (
        <div className="fade-up">
          <pre style={{
            fontFamily: "var(--mono)", fontSize: 12, color: "var(--text-secondary)",
            lineHeight: 1.7, whiteSpace: "pre-wrap", fontWeight: 400
          }}>{answer}</pre>
        </div>
      ) : (
        <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
          Awaiting query input<span className="blink" style={{ color: "var(--accent)" }}>█</span>
        </p>
      )}
    </div>
  );
}