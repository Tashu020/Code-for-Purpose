import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function RiskModels() {
  const { data } = useContext(AppContext);

  return (
    <div className="p-6 flex flex-col gap-6">

      {/* Header */}
      <h1 className="text-xl font-semibold">Risk Models</h1>

      {/* Model Overview */}
      <div className="border border-[#2a2a2a] rounded-lg p-4">
        <h2 className="text-sm font-medium mb-3">Model Logic</h2>

        <ul className="text-xs text-gray-400 flex flex-col gap-2">
          <li>• Credit score &lt; 600 → High risk</li>
          <li>• DTI ratio &gt; 50% → Likely rejection</li>
          <li>• Income stability improves approval</li>
        </ul>
      </div>

      {/* Feature Importance */}
      <div className="border border-[#2a2a2a] rounded-lg p-4">
        <h2 className="text-sm font-medium mb-4">Feature Importance</h2>

        {[
          { label: "Credit Score", value: 40 },
          { label: "DTI Ratio", value: 30 },
          { label: "Income", value: 20 },
          { label: "Other", value: 10 },
        ].map((f) => (
          <div key={f.label} className="mb-3">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>{f.label}</span>
              <span>{f.value}%</span>
            </div>

            <div className="w-full h-2 bg-[#222] rounded">
              <div
                className="h-2 bg-purple-500 rounded"
                style={{ width: `${f.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Sample Explanation */}
      <div className="border border-[#2a2a2a] rounded-lg p-4">
        <h2 className="text-sm font-medium mb-3">Sample Decision</h2>

        {data.length === 0 ? (
          <p className="text-xs text-gray-400">
            Upload data to see decision explanations
          </p>
        ) : (
          <p className="text-xs text-gray-300">
            This applicant is likely{" "}
            <span className="text-red-400 font-medium">rejected</span> due to:
            low credit score and high debt ratio.
          </p>
        )}
      </div>

    </div>
  );
}