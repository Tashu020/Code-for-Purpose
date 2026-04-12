import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

interface RegionData { total: number; approved: number; rejected: number; rejectionRate: number; }

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl px-3 py-2"
      style={{ background: "var(--surface-3)", border: "1px solid var(--border)", fontFamily: "var(--mono)", fontSize: 11 }}>
      <p style={{ color: "var(--text-primary)", fontWeight: 600, marginBottom: 6 }}>{label}</p>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2" style={{ color: p.fill }}>
          <span style={{ width: 8, height: 8, borderRadius: 2, background: p.fill, display: "inline-block" }} />
          {p.name}: {p.value}
        </div>
      ))}
    </div>
  );
};

export default function ChartCard({ regions }: { regions: Record<string, RegionData> }) {
  if (!regions || Object.keys(regions).length === 0) return null;
  const data = Object.entries(regions).map(([name, d]) => ({
    name, Approved: d.approved, Rejected: d.rejected,
  }));

  return (
    <div className="panel p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="section-label">Approval vs Rejection by Region</div>
        <span className="tag tag-muted">Regional Analysis</span>
      </div>
      <div style={{ height: 180 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={18} barGap={4}>
            <XAxis dataKey="name"
              tick={{ fontFamily: "var(--mono)", fontSize: 10, fill: "var(--text-muted)" }}
              axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fontFamily: "var(--mono)", fontSize: 9, fill: "var(--text-muted)" }}
              axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(124,106,247,0.05)", radius: 6 }} />
            <Bar dataKey="Approved" fill="var(--green)" radius={[4,4,0,0]} />
            <Bar dataKey="Rejected" fill="var(--red)"   radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}