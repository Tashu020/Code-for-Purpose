export default function RiskHeatmap({ regions }) {
  if (!regions || Object.keys(regions).length === 0) return null;

  const getColor = (rate) => {
    if (rate >= 60) return { bg: "#fef2f2", text: "#b91c1c", border: "#fecaca" };
    if (rate >= 45) return { bg: "#fffbeb", text: "#b45309", border: "#fde68a" };
    return { bg: "#f0fdf4", text: "#15803d", border: "#bbf7d0" };
  };

  return (
    <div className="card">
      <div className="card-title">Regional risk heatmap</div>
      <div className="heatmap-grid">
        {Object.entries(regions).map(([name, d]) => {
          const rate = d.rejectionRate;
          const c = getColor(rate);
          return (
            <div
              key={name}
              className="heatmap-cell"
              style={{ background: c.bg, border: `1px solid ${c.border}` }}
            >
              <div className="heatmap-region" style={{ color: c.text }}>{name}</div>
              <div className="heatmap-rate" style={{ color: c.text }}>{rate}%</div>
              <div className="heatmap-sub" style={{ color: c.text }}>rejection rate</div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 12, display: "flex", gap: 16, fontSize: 12, color: "var(--muted)" }}>
        <span style={{ color: "#15803d" }}>&#9632; &lt;45% — low risk</span>
        <span style={{ color: "#b45309" }}>&#9632; 45–60% — medium risk</span>
        <span style={{ color: "#b91c1c" }}>&#9632; &gt;60% — high risk</span>
      </div>
    </div>
  );
}