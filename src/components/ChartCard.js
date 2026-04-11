import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, Cell } from "recharts";

export default function ChartCard({ regions }) {
  if (!regions || Object.keys(regions).length === 0) return null;

  const data = Object.entries(regions).map(([name, d]) => ({
    name,
    Approved: d.approved,
    Rejected: d.rejected,
  }));

  return (
    <div className="card">
      <div className="card-title">Approvals vs rejections by region</div>
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={28}>
            <XAxis dataKey="name" tick={{ fontSize: 13 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: 13 }} />
            <Bar dataKey="Approved" fill="#15803d" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Rejected" fill="#b91c1c" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}