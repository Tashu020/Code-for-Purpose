export default function InsightCard({ answer, loading }) {
  return (
    <div className="card">
      <div className="card-title">Insight</div>
      {loading ? (
        <div className="insight-empty">
          <span className="loading-dot">Analysing your data...</span>
        </div>
      ) : answer ? (
        <>
          <div className="insight-answer">{answer}</div>
          <div className="source-badge">Source: loans.csv + risk_policy.txt</div>
        </>
      ) : (
        <div className="insight-empty">Ask a question above to get an insight.</div>
      )}
    </div>
  );
}