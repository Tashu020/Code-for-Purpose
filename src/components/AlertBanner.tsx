interface Alert { message: string; level?: string; }

export default function AlertBanner({ alerts }: { alerts: Alert[] }) {
  if (!alerts || alerts.length === 0) return null;
  return (
    <div className="flex flex-col gap-1">
      {alerts.map((a, i) => (
        <div key={i} className="flex items-start gap-3 px-4 py-2 bg-[#1b1b1b] border-l-2 border-[#f59e0b]">
          <span className="font-mono text-[10px] text-[#f59e0b] tracking-widest mt-0.5 shrink-0">[CRITICAL]</span>
          <span className="font-mono text-[11px] text-[#cbc3d7]">{a.message}</span>
        </div>
      ))}
    </div>
  );
}