interface RegionData { total: number; approved: number; rejected: number; rejectionRate: number; }

function riskClass(rate: number) {
  if (rate >= 60) return { color: "var(--red)",   bg: "rgba(244,117,107,0.07)", border: "rgba(244,117,107,0.2)", tag: "Critical" };
  if (rate >= 45) return { color: "var(--gold)",  bg: "rgba(232,184,109,0.07)", border: "rgba(232,184,109,0.2)", tag: "Warning"  };
  return               { color: "var(--green)", bg: "rgba(93,216,163,0.07)",   border: "rgba(93,216,163,0.2)",  tag: "Nominal"  };
}

export default function RiskHeatmap({ regions }: { regions: Record<string, RegionData> }) {
  if (!regions || Object.keys(regions).length === 0) return null;

  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="section-label">Regional Risk Map</div>
        <div className="flex items-center gap-3" style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-muted)" }}>
          <span><span style={{ color: "var(--green)" }}>■</span> Nominal</span>
          <span><span style={{ color: "var(--gold)"  }}>■</span> Warning</span>
          <span><span style={{ color: "var(--red)"   }}>■</span> Critical</span>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {Object.entries(regions).map(([name, d]) => {
          const c = riskClass(d.rejectionRate);
          return (
            <div key={name} className="p-3 rounded-xl flex flex-col gap-2"
              style={{
                background: c.bg, border: `1px solid ${c.border}`,
                cursor: "default", transition: "transform 0.15s ease"
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.03)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}>
              <span className="section-label" style={{ color: c.color }}>{name}</span>
              <span style={{ fontFamily: "var(--display)", fontSize: 26, fontWeight: 700, letterSpacing: "-0.03em", color: c.color, lineHeight: 1 }}>
                {d.rejectionRate}<span style={{ fontSize: 13 }}>%</span>
              </span>
              <div className="flex items-center justify-between">
                <span className="section-label">Rejection</span>
                <span className="tag" style={{
                  background: `${c.color}18`, color: c.color,
                  border: `1px solid ${c.color}33`, fontFamily: "var(--mono)", fontSize: 9
                }}>{c.tag}</span>
              </div>
              <div className="w-full rounded-full" style={{ height: 2, background: "var(--surface-4)" }}>
                <div className="h-full rounded-full" style={{ width: `${d.rejectionRate}%`, background: c.color }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}