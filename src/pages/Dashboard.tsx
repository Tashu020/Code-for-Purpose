import { useContext } from "react";
import { AppContext } from "../context/AppContext";

import ChartCard from "../components/ChartCard";
import SummaryPanel from "../components/SummaryPanel";
import AlertBanner from "../components/AlertBanner";
import RiskHeatmap from "../components/RiskHeatmap";

import { getSummary, getRegionBreakdown, getAnomalies } from "../utils/dataEngine";

export default function Dashboard() {
  const { data } = useContext(AppContext);

  const summary = data.length > 0 ? getSummary(data) : null;
  const regions = data.length > 0 ? getRegionBreakdown(data) : {};
  const alerts = data.length > 0 ? getAnomalies(data) : [];

  return (
    <div className="p-6 flex flex-col gap-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Dashboard</h1>

        <span className="text-xs text-gray-400">
          {data.length > 0 ? `${data.length} records loaded` : "No data"}
        </span>
      </div>

      {/* Empty state */}
      {data.length === 0 ? (
        <div className="text-center text-sm text-gray-400 py-10 border border-dashed border-[#2a2a2a] rounded-lg">
          Upload a CSV file to view analytics
        </div>
      ) : (
        <>
          {/* Alerts */}
          {alerts.length > 0 && <AlertBanner alerts={alerts} />}

          {/* Summary */}
          {summary && <SummaryPanel summary={summary} />}

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <ChartCard regions={regions} />
            <RiskHeatmap regions={regions} />
          </div>
        </>
      )}

    </div>
  );
}