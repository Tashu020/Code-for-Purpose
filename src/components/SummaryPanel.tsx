interface Summary { total: number; approved: number; rejected: number; approvalRate: number; topRejectionReason: string; }

export default function SummaryPanel({ summary }: { summary: Summary | null }) {
  if (!summary) return null;

  const metrics = [
    { label: "Total Applications", value: summary.total.toString(),      color: "var(--accent-dim)", bar: 100,                        barColor: "var(--accent)" },
    { label: "Approved",           value: summary.approved.toString(),    color: "var(--green)",      bar: summary.approvalRate,       barColor: "var(--green)"  },
    { label: "Rejected",           value: summary.rejected.toString(),    color: "var(--red)",        bar: 100 - summary.approvalRate, barColor: "var(--red)"    },
    { label: "Approval Rate",      value: `${summary.approvalRate}%`,     color: "var(--gold)",       bar: summary.approvalRate,       barColor: "var(--gold)"   },
  ];

  return (
    <div className="grid grid-cols-4 gap-3">
      {metrics.map((m, i) => (
        <div key={m.label} className={`metric-card fade-up-${i + 2}`}>
          <div className="section-label mb-2">{m.label}</div>
          <div style={{ fontFamily: "var(--display)", fontSize: 26, fontWeight: 700, letterSpacing: "-0.03em", color: m.color, marginBottom: 10 }}>
            {m.value}
          </div>
          <div className="w-full rounded-full" style={{ height: 2, background: "var(--surface-4)" }}>
            <div className="h-full rounded-full bar-fill" style={{ width: `${m.bar}%`, background: m.barColor }} />
          </div>
        </div>
      ))}
    </div>
  );
}