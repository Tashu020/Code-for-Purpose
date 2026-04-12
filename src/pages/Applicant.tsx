import WhatIfSimulator from "../components/WhatIfSimulator";

export default function Applicant() {
  return (
    <div className="p-6 flex flex-col gap-6">

      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold">Applicant</h1>
        <p className="text-xs text-gray-400 mt-1">
          Simulate loan approval outcomes based on financial inputs
        </p>
      </div>

      {/* Simulator */}
      <WhatIfSimulator />

      {/* Info panel */}
      <div className="border border-[#2a2a2a] rounded-lg p-4 text-sm text-gray-400">
        <p className="mb-2 font-medium text-gray-300">
          How decisions are made:
        </p>
        <ul className="list-disc pl-4 space-y-1">
          <li>Credit score impacts risk classification</li>
          <li>High debt-to-income ratio reduces approval chances</li>
          <li>Stable income improves approval probability</li>
        </ul>
      </div>

    </div>
  );
}