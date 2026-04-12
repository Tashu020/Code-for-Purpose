import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

export default function Ledger() {
  const { data } = useContext(AppContext);
  const [filter, setFilter] = useState("all");

  const filtered = data.filter((row: any) => {
    if (filter === "all") return true;
    return row.decision?.toLowerCase() === filter;
  });

  return (
    <div className="p-6 flex flex-col gap-4">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Ledger</h1>

        {/* Filters */}
        <div className="flex gap-2">
          {["all", "approved", "rejected"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded text-xs ${
                filter === f ? "bg-purple-600 text-white" : "bg-[#1a1a1a]"
              }`}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Empty state */}
      {data.length === 0 ? (
        <div className="text-center text-sm text-gray-400 py-10">
          No records yet — upload a dataset
        </div>
      ) : (
        <div className="overflow-x-auto border border-[#2a2a2a] rounded-lg">
          <table className="w-full text-sm">
            
            <thead className="bg-[#111] text-gray-400 text-xs">
              <tr>
                <th className="p-3 text-left">#</th>
                <th className="p-3 text-left">Amount</th>
                <th className="p-3 text-left">Risk</th>
                <th className="p-3 text-left">Decision</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((row: any, i: number) => {
                const riskColor =
                  row.risk === "High"
                    ? "text-red-400"
                    : row.risk === "Medium"
                    ? "text-yellow-400"
                    : "text-green-400";

                const decisionColor =
                  row.decision === "Approved"
                    ? "text-green-400"
                    : "text-red-400";

                return (
                  <tr
                    key={i}
                    className="border-t border-[#222] hover:bg-[#141414]"
                  >
                    <td className="p-3 text-gray-500">{i + 1}</td>

                    <td className="p-3">
                      {row.amount ?? "-"}
                    </td>

                    <td className={`p-3 font-medium ${riskColor}`}>
                      {row.risk ?? "-"}
                    </td>

                    <td className={`p-3 font-medium ${decisionColor}`}>
                      {row.decision ?? "-"}
                    </td>
                  </tr>
                );
              })}
            </tbody>

          </table>
        </div>
      )}
    </div>
  );
}