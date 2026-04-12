interface Summary { total: number; approved: number; rejected: number; approvalRate: number; topRejectionReason: string; }

export default function SummaryPanel({ summary }: { summary: Summary | null }) {
  if (!summary) return null;

  const metrics = [
    { label: "TOTAL APPLICATIONS", value: summary.total.toString(), color: "text-[#d0bcff]", bar: 100, barColor: "bg-[#8b5cf6]" },
    { label: "APPROVED",           value: summary.approved.toString(), color: "text-[#6ee7b7]", bar: summary.approvalRate, barColor: "bg-[#6ee7b7]" },
    { label: "REJECTED",           value: summary.rejected.toString(), color: "text-[#ffb4ab]", bar: 100 - summary.approvalRate, barColor: "bg-[#ffb4ab]" },
    { label: "APPROVAL RATE",      value: `${summary.approvalRate}%`, color: "text-[#ffb95f]", bar: summary.approvalRate, barColor: "bg-[#ffb95f]" },
  ];

  return (
    <div className="grid grid-cols-4 gap-px bg-[#353535]">
      {metrics.map((m) => (
        <div key={m.label} className="bg-[#0e0e0e] p-4 flex flex-col gap-3">
          <span className="font-mono text-[9px] text-[#494454] tracking-widest uppercase">{m.label}</span>
          <span className={`font-headline font-black text-2xl tracking-tighter ${m.color}`}>{m.value}</span>
          <div className="w-full h-[2px] bg-[#353535]">
            <div className={`h-full ${m.barColor}`} style={{ width: `${m.bar}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}