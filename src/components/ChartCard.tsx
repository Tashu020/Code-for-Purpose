import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

interface RegionData { total: number; approved: number; rejected: number; rejectionRate: number; }

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#0e0e0e] border border-[#353535] px-3 py-2 font-mono text-[10px]">
      <p className="text-[#d0bcff] mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.fill }}>{p.name}: {p.value}</p>
      ))}
    </div>
  );
};

export default function ChartCard({ regions }: { regions: Record<string, RegionData> }) {
  if (!regions || Object.keys(regions).length === 0) return null;
  const data = Object.entries(regions).map(([name, d]) => ({ name, Approved: d.approved, Rejected: d.rejected, rate: d.rejectionRate }));

  return (
    <div className="bg-[#0e0e0e] border border-[#353535] p-4">
      <div className="flex items-center justify-between mb-4">
        <span className="font-headline font-bold text-xs text-[#8b5cf6] tracking-widest uppercase">Approval vs Rejection by Region</span>
        <span className="font-mono text-[9px] text-[#494454] border border-[#353535] px-2 py-0.5">REGIONAL ANALYSIS</span>
      </div>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={20} barGap={2}>
            <XAxis dataKey="name" tick={{ fontFamily:"'JetBrains Mono'", fontSize:10, fill:"#494454" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontFamily:"'JetBrains Mono'", fontSize:9, fill:"#494454" }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill:"rgba(139,92,246,0.05)" }} />
            <Bar dataKey="Approved" fill="#6ee7b7" radius={0} />
            <Bar dataKey="Rejected" fill="#ffb4ab" radius={0} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}