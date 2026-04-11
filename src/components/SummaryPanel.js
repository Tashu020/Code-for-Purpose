export default function SummaryPanel({ summary }) {
  if (!summary) return null;
  return (
    <div className="card">
      <div className="card-title">Portfolio overview</div>
      <div className="metric-grid">
        <div className="metric-card">
          <div className="metric-label">Total applications</div>
          <div className="metric-value blue">{summary.total}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Approved</div>
          <div className="metric-value green">{summary.approved}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Rejected</div>
          <div className="metric-value red">{summary.rejected}</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Approval rate</div>
          <div className="metric-value">{summary.approvalRate}%</div>
        </div>
      </div>
      {summary.topRejectionReason && (
        <div style={{ marginTop: 12, fontSize: 13, color: "var(--muted)" }}>
          Top rejection reason: <strong style={{ color: "var(--text)" }}>{summary.topRejectionReason}</strong>
        </div>
      )}
    </div>
  );
}