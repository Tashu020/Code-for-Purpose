interface Alert { message: string; level?: string; }

export default function AlertBanner({ alerts }: { alerts: Alert[] }) {
  if (!alerts || alerts.length === 0) return null;
  return (
    <div className="flex flex-col gap-2">
      {alerts.map((a, i) => (
        <div key={i} className="flex items-start gap-3 px-4 py-3 rounded-xl"
          style={{
            background: "rgba(244,117,107,0.07)",
            border: "1px solid rgba(244,117,107,0.18)",
            borderLeft: "3px solid var(--red)"
          }}>
          <span className="material-symbols-outlined shrink-0 mt-0.5" style={{ fontSize: 16, color: "var(--red)" }}>warning</span>
          <div>
            <div className="section-label mb-1" style={{ color: "var(--red)" }}>Critical Alert</div>
            <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text-secondary)" }}>{a.message}</p>
          </div>
        </div>
      ))}
    </div>
  );
}