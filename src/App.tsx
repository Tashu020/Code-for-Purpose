import { useState, useEffect, useContext } from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import { AppContext } from "./context/AppContext";

import UploadBox from "./components/UploadBox";
import QueryInput from "./components/QueryInput";
import InsightCard from "./components/InsightCard";
import SummaryPanel from "./components/SummaryPanel";
import AlertBanner from "./components/AlertBanner";
import RiskHeatmap from "./components/RiskHeatmap";
import WhatIfSimulator from "./components/WhatIfSimulator";
import CustomerView from "./components/CustomerView";
import ChartCard from "./components/ChartCard";

import {
  detectIntent,
} from "./utils/intentRouter";
import { extractEntities } from "./utils/entityExtractor";
import {
  explainApplicant,
  getSummary,
  getRegionBreakdown,
  getAnomalies,
} from "./utils/dataEngine";
import { generateResponse } from "./utils/responseGenerator";

const NAV_ITEMS = [
  { icon: "dashboard", label: "Dashboard", path: "/" },
  { icon: "person", label: "Applicant", path: "/applicant" },
  { icon: "analytics", label: "Risk Models", path: "/risk" },
  { icon: "account_balance", label: "Ledger", path: "/ledger" },
  { icon: "hub", label: "Network", path: "/network" },
];

export default function App() {
  const { data } = useContext(AppContext);

  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [time, setTime] = useState(
    new Date().toLocaleTimeString("en-GB", { hour12: false })
  );

  // Clock
  useEffect(() => {
    const t = setInterval(() => {
      setTime(new Date().toLocaleTimeString("en-GB", { hour12: false }));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  // Derived data
  const summary = data.length ? getSummary(data) : null;
  const regions = data.length ? getRegionBreakdown(data) : {};
  const alerts = data.length ? getAnomalies(data) : [];

  // Ask logic
  const handleAsk = (question: string) => {
    if (!data.length) {
      setAnswer("Upload a dataset first.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const intent = detectIntent(question);
      const entities = extractEntities(question);
      const result = explainApplicant(
        data,
        entities,
        intent,
        regions,
        summary
      );

      setAnswer(generateResponse(intent, result, entities));
      setLoading(false);
    }, 600);
  };

  return (
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{ background: "var(--surface-0)" }}
    >
      {/* TOP BAR */}
      <header
        className="fixed top-0 w-full z-50 flex justify-between items-center px-5 border-b"
        style={{
          height: 52,
          borderColor: "var(--border)",
          background: "var(--surface-0)",
        }}
      >
        <span className="font-bold">ClearCredit</span>
        <span className="text-xs text-gray-400">{time} UTC</span>
      </header>

      <div className="flex flex-1 overflow-hidden" style={{ paddingTop: 52 }}>
        {/* SIDEBAR */}
        <aside
          className="fixed left-0 flex flex-col border-r"
          style={{
            width: 216,
            height: "100%",
            borderColor: "var(--border)",
            background: "var(--surface-0)",
          }}
        >
          <div className="p-4 font-bold">Modules</div>

          {NAV_ITEMS.map((n) => (
            <NavLink
              key={n.label}
              to={n.path}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              <span className="material-symbols-outlined" style={{ fontSize: 17 }}>
                {n.icon}
              </span>
              {n.label}
            </NavLink>
          ))}
        </aside>

        {/* MAIN */}
        <main className="flex-1 overflow-y-auto" style={{ marginLeft: 216 }}>
          <Routes>
            {/* DASHBOARD */}
            <Route
              path="/"
              element={
                <div className="p-5 flex flex-col gap-4">
                  <h1 className="text-xl font-bold">Dashboard</h1>

                  {/* EMPTY STATE */}
                  {data.length === 0 && (
                    <div className="text-sm text-gray-400 border border-dashed border-[#2a2a2a] rounded-lg p-6 text-center">
                      Upload a CSV to begin analysis
                    </div>
                  )}

                  {/* ALERTS */}
                  {alerts.length > 0 && <AlertBanner alerts={alerts} />}

                  {/* UPLOAD */}
                  <UploadBox />

                  {/* SUMMARY */}
                  {summary && <SummaryPanel summary={summary} />}

                  {/* CHARTS */}
                  {Object.keys(regions).length > 0 && (
                    <>
                      <ChartCard regions={regions} />
                      <RiskHeatmap regions={regions} />
                    </>
                  )}

                  {/* AI QUERY */}
                  <QueryInput onAsk={handleAsk} loading={loading} />
                  <InsightCard answer={answer} loading={loading} />
                </div>
              }
            />

            {/* NETWORK */}
            <Route
              path="/network"
              element={
                <div className="p-5 flex flex-col gap-4">
                  <h1 className="text-xl font-bold">Network</h1>
                  <UploadBox />
                </div>
              }
            />

            {/* APPLICANT */}
            <Route
              path="/applicant"
              element={
                <div className="p-5 flex flex-col gap-4">
                  <h1 className="text-xl font-bold">Applicant</h1>
                  <CustomerView />
                  <WhatIfSimulator />
                </div>
              }
            />

            {/* RISK */}
            <Route
              path="/risk"
              element={
                <div className="p-5">
                  <h1 className="text-xl font-bold">Risk Models</h1>
                  <p className="text-sm text-gray-400">
                    Model explanation and feature importance
                  </p>
                </div>
              }
            />

            {/* LEDGER */}
            <Route
              path="/ledger"
              element={
                <div className="p-5">
                  <h1 className="text-xl font-bold">Ledger</h1>
                  <p className="text-sm text-gray-400">
                    Historical loan decisions will appear here
                  </p>
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}