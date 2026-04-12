interface RegionData { total: number; approved: number; rejected: number; rejectionRate: number; }

function riskClass(rate: number) {
  if (rate >= 60) return { border: "border-[#ffb4ab]", text: "text-[#ffb4ab]", bg: "bg-[#ffb4ab]/5", tag: "CRITICAL" };
  if (rate >= 45) return { border: "border-[#ffb95f]", text: "text-[#ffb95f]", bg: "bg-[#ffb95f]/5", tag: "WARNING" };
  return { border: "border-[#6ee7b7]", text: "text-[#6ee7b7]", bg: "bg-[#6ee7b7]/5", tag: "NOMINAL" };
}

export default function RiskHeatmap({ regions }: { regions: Record<string, RegionData> }) {
  if (!regions || Object.keys(regions).length === 0) return null;

  return (
    <div className="bg-[#0e0e0e] border border-[#353535] p-4">
      <div className="flex items-center justify-between mb-4">
        <span className="font-headline font-bold text-xs text-[#8b5cf6] tracking-widest uppercase">Regional Risk Map</span>
        <div className="flex items-center gap-4 font-mono text-[9px] text-[#494454]">
          <span><span className="text-[#6ee7b7]">■</span> Nominal &lt;45%</span>
          <span><span className="text-[#ffb95f]">■</span> Warning 45–60%</span>
          <span><span className="text-[#ffb4ab]">■</span> Critical &gt;60%</span>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {Object.entries(regions).map(([name, d]) => {
          const c = riskClass(d.rejectionRate);
          return (
            <div key={name} className={`${c.bg} border ${c.border} p-3 flex flex-col gap-2`}>
              <span className={`font-mono text-[9px] tracking-widest uppercase ${c.text}`}>{name}</span>
              <span className={`font-headline font-black text-3xl tracking-tighter ${c.text}`}>
                {d.rejectionRate}<span className="text-sm font-mono">%</span>
              </span>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[8px] text-[#494454]">REJECTION</span>
                <span className={`font-mono text-[8px] ${c.text}`}>{c.tag}</span>
              </div>
              <div className="w-full h-[2px] bg-[#353535]">
                <div className={`h-full`} style={{ width:`${d.rejectionRate}%`, background: c.text.replace("text-[","").replace("]","") }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}