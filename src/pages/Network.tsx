import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import UploadBox from "../components/UploadBox";

const LIVE_FEED = [
  { time: "14:22:01", msg: "Handshake initiated: Node 772", warn: false },
  { time: "14:22:04", msg: "Encryption layer verified", warn: false },
  { time: "14:22:15", msg: "Warning: unknown proxy detected", warn: true },
  { time: "14:22:30", msg: "Redirecting traffic", warn: false },
  { time: "14:23:02", msg: "Target isolated", warn: false },
  { time: "14:23:45", msg: "Resetting uplink", warn: false },
];

export default function Network() {
  const { data } = useContext(AppContext);

  return (
    <div className="p-6 flex flex-col gap-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Network</h1>

        <span className="text-xs text-gray-400">
          {data.length > 0 ? `${data.length} records loaded` : "No data"}
        </span>
      </div>

      {/* Upload */}
      <UploadBox />

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Live Feed */}
        <div className="border border-[#2a2a2a] rounded-lg p-4 flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Live Feed</span>
            <span className="text-xs text-green-400">Active</span>
          </div>

          <div className="flex flex-col gap-2 max-h-48 overflow-y-auto">
            {LIVE_FEED.map((f, i) => (
              <div key={i} className="flex gap-2 text-xs">
                <span className="text-gray-500">{f.time}</span>
                <span className={f.warn ? "text-yellow-400" : "text-gray-300"}>
                  {f.msg}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* System Status */}
        <div className="border border-[#2a2a2a] rounded-lg p-4 flex flex-col gap-3">
          <span className="text-sm font-medium">System Status</span>

          <div className="flex flex-col gap-2 text-xs text-gray-400">
            <div className="flex justify-between">
              <span>Data Pipeline</span>
              <span className="text-green-400">Active</span>
            </div>

            <div className="flex justify-between">
              <span>Risk Engine</span>
              <span className="text-green-400">Running</span>
            </div>

            <div className="flex justify-between">
              <span>Alerts System</span>
              <span className="text-yellow-400">
                {data.length > 0 ? "Monitoring" : "Idle"}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Dataset</span>
              <span className={data.length > 0 ? "text-green-400" : "text-red-400"}>
                {data.length > 0 ? "Loaded" : "Not Loaded"}
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}