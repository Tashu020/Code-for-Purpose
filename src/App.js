import { useState } from "react";
import UploadBox from "./components/UploadBox";
import QueryInput from "./components/QueryInput";
import InsightCard from "./components/InsightCard";
import SummaryPanel from "./components/SummaryPanel";
import AlertBanner from "./components/AlertBanner";
import RiskHeatmap from "./components/RiskHeatmap";
import WhatIfSimulator from "./components/WhatIfSimulator";
import CustomerView from "./components/CustomerView";
import ChartCard from "./components/ChartCard";
import { detectIntent } from "./utils/intentRouter";
import { extractEntities } from "./utils/entityExtractor";
import { explainApplicant, getSummary, getRegionBreakdown, getAnomalies } from "./utils/dataEngine";
import { generateResponse } from "./utils/responseGenerator";
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState("officer");

  const summary = data.length > 0 ? getSummary(data) : null;
  const regions = data.length > 0 ? getRegionBreakdown(data) : {};
  const alerts = data.length > 0 ? getAnomalies(data) : [];

  const handleAsk = (question) => {
    if (data.length === 0) {
      setAnswer("Please upload a loan CSV file first.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const intent = detectIntent(question);
      const entities = extractEntities(question);
      const result = explainApplicant(data, entities, intent, regions, summary);
      setAnswer(generateResponse(intent, result, entities));
      setLoading(false);
    }, 400);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="header-left">
            <h1 className="app-title">ClearCredit</h1>
            <p className="app-subtitle">Explainable loan decision intelligence</p>
          </div>
          <div className="tab-bar">
            <button
              className={`tab-btn ${tab === "officer" ? "active" : ""}`}
              onClick={() => setTab("officer")}
            >
              Officer view
            </button>
            <button
              className={`tab-btn ${tab === "customer" ? "active" : ""}`}
              onClick={() => setTab("customer")}
            >
              Customer view
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        {tab === "officer" && (
          <>
            <AlertBanner alerts={alerts} />
            <UploadBox setData={setData} rowCount={data.length} />
            {summary && <SummaryPanel summary={summary} />}
            {Object.keys(regions).length > 0 && <ChartCard regions={regions} />}
            {Object.keys(regions).length > 0 && <RiskHeatmap regions={regions} />}
            <QueryInput onAsk={handleAsk} loading={loading} />
            <InsightCard answer={answer} loading={loading} />
            <WhatIfSimulator />
          </>
        )}
        {tab === "customer" && <CustomerView />}
      </main>
    </div>
  );
}

export default App;