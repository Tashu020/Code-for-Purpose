import { useState, useEffect } from "react";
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
import "./index.css";

const LIVE_FEED = [
  { time: "14:22:01", msg: "HANDSHAKE_INITIATED: NODE_772",         color: "text-[#d0bcff]", warn: false },
  { time: "14:22:04", msg: "ENCRYPTION_LAYER_3_VERIFIED",            color: "text-[#d0bcff]", warn: false },
  { time: "14:22:15", msg: "WARNING: UNKNOWN_PROXY_DETECTED",         color: "text-[#ffb95f]", warn: true },
  { time: "14:22:30", msg: "REDIRECTING_TRAFFIC_TO_HONEYPOT_A",       color: "text-[#d0bcff]", warn: false },
  { time: "14:23:02", msg: "TARGET_ISOLATED: 192.168.1.254",          color: "text-[#e9ddff]", warn: false },
  { time: "14:23:10", msg: "SYSTEM_SNAPSHOT_CAPTURED",                color: "text-[#d0bcff]", warn: false },
  { time: "14:23:45", msg: "RESETTING_UPLINK_DYNAMICS",               color: "text-[#d0bcff]", warn: false },
  { time: "14:24:01", msg: "WARNING: SOUTH_REGION REJECTION_SPIKE",   color: "text-[#ffb95f]", warn: true },
  { time: "14:24:12", msg: "RAG_INDEX_REFRESH: 2,847 CHUNKS LOADED",  color: "text-[#d0bcff]", warn: false },
  { time: "14:24:30", msg: "FCA_COMPLIANCE_CHECK: PASSED",            color: "text-[#6ee7b7]", warn: false },
];

const NAV_ITEMS = [
  { icon: "terminal",          label: "DASHBOARD",   id: "officer"  },
  { icon: "person",            label: "APPLICANT",   id: "customer" },
  { icon: "analytics",         label: "RISK MODELS", id: "risk"     },
  { icon: "account_balance",   label: "LEDGER",      id: "ledger"   },
  { icon: "hub",               label: "NETWORK",     id: "network"  },
  { icon: "inventory_2",       label: "ARCHIVE",     id: "archive"  },
];

const WEEKLY_BARS = [22, 45, 61, 88, 53, 34, 42, 95, 67, 80, 58, 41];

export default function App() {
  const [data,    setData]    = useState<any[]>([]);
  const [answer,  setAnswer]  = useState("");
  const [loading, setLoading] = useState(false);
  const [tab,     setTab]     = useState("officer");
  const [time,    setTime]    = useState(new Date().toLocaleTimeString("en-GB", { hour12: false }));
  const [feedIdx, setFeedIdx] = useState(LIVE_FEED.length);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date().toLocaleTimeString("en-GB", { hour12: false })), 1000);
    return () => clearInterval(t);
  }, []);

  // Add new feed items periodically
  useEffect(() => {
    const t = setInterval(() => setFeedIdx(i => (i + 1) % (LIVE_FEED.length * 2)), 4000);
    return () => clearInterval(t);
  }, []);

  const summary = data.length > 0 ? getSummary(data) : null;
  const regions = data.length > 0 ? getRegionBreakdown(data) : {};
  const alerts  = data.length > 0 ? getAnomalies(data) : [];

  const handleAsk = (question: string) => {
    if (data.length === 0) { setAnswer("[ ERROR ] No dataset loaded. Upload a CSV file first."); return; }
    setLoading(true);
    setTimeout(() => {
      const intent   = detectIntent(question);
      const entities = extractEntities(question);
      const result   = explainApplicant(data, entities, intent, regions, summary);
      setAnswer(generateResponse(intent, result, entities));
      setLoading(false);
    }, 500);
  };

  const maxBar = Math.max(...WEEKLY_BARS);

  return (
    <div className="flex flex-col h-screen bg-black overflow-hidden relative">
      {/* Scan sweep line */}
      <div className="scan-sweep fixed left-0 right-0 z-[998] h-[3px] bg-gradient-to-b from-transparent via-[#8b5cf6]/10 to-transparent pointer-events-none" />

      {/* CRT overlay */}
      <div className="crt fixed inset-0 z-[997] opacity-[0.07] pointer-events-none" />

      {/* ── TOP BAR ── */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-4 bg-black border-b border-[#353535] h-12 shrink-0">
        <div className="flex items-center gap-6">
          <span className="text-lg font-black text-[#8b5cf6] tracking-widest font-headline">CLEARCREDIT_v2.0</span>
          <nav className="hidden md:flex gap-0 h-full items-center">
            <button onClick={() => setTab("officer")}
              className={`font-mono uppercase tracking-tighter text-[11px] font-bold h-12 flex items-center px-3 border-b-2 transition-none ${tab === "officer" ? "text-[#8b5cf6] border-[#8b5cf6]" : "text-[#cbc3d7] border-transparent hover:bg-[#1b1b1b] hover:text-[#d0bcff]"}`}>
              DASHBOARD
            </button>
            <button onClick={() => setTab("customer")}
              className={`font-mono uppercase tracking-tighter text-[11px] font-bold h-12 flex items-center px-3 border-b-2 transition-none ${tab === "customer" ? "text-[#8b5cf6] border-[#8b5cf6]" : "text-[#cbc3d7] border-transparent hover:bg-[#1b1b1b] hover:text-[#d0bcff]"}`}>
              APPLICANT
            </button>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="bg-[#1b1b1b] px-3 py-1 flex items-center gap-2 border border-[#353535]">
            <span className="material-symbols-outlined text-xs text-[#8b5cf6]" style={{ fontSize:14 }}>search</span>
            <input placeholder="QUERY_SYSTEM..." className="bg-transparent border-none outline-none text-[11px] font-mono text-[#d0bcff] placeholder:text-[#353535] w-28 focus:w-48 transition-all" />
          </div>
          {/* Status icons */}
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#8b5cf6]" style={{ fontSize:18 }}>security</span>
            <span className="material-symbols-outlined text-[#8b5cf6]" style={{ fontSize:18 }}>sensors</span>
            <span className="material-symbols-outlined text-[#8b5cf6]" style={{ fontSize:18 }}>settings_input_component</span>
          </div>
          {/* Avatar */}
          <div className="w-8 h-8 bg-[#353535] border border-[#494454] flex items-center justify-center">
            <span className="font-mono text-[10px] text-[#d0bcff] font-bold">A9</span>
          </div>
        </div>
      </header>

      <div className="flex flex-1 pt-12 overflow-hidden">

        {/* ── SIDEBAR ── */}
        <aside className="fixed left-0 top-0 h-full flex flex-col z-40 bg-[#050505] border-r border-[#353535] w-56 pt-12 shrink-0">
          {/* Project header */}
          <div className="p-4 border-b border-[#353535]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 border-2 border-[#8b5cf6] flex items-center justify-center bg-[#1b1b1b]">
                <span className="material-symbols-outlined text-[#8b5cf6]" style={{ fontSize:16 }}>account_balance</span>
              </div>
              <div>
                <div className="text-sm font-black text-[#8b5cf6] font-headline tracking-tighter">CLEARCREDIT</div>
                <div className="font-mono text-[9px] text-[#ffb95f] tracking-widest">CLEARANCE: OMEGA</div>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 py-3 overflow-y-auto no-scroll">
            <div className="px-4 mb-2 text-[9px] font-mono text-[#494454] uppercase tracking-widest opacity-60">CORE_MODULES</div>
            {NAV_ITEMS.map(n => (
              <button key={n.id} onClick={() => setTab(n.id)}
                className={`w-full flex items-center gap-3 py-2.5 px-4 font-mono text-[11px] font-medium tracking-tight transition-none
                  ${tab === n.id
                    ? "bg-[#1b1b1b] text-[#8b5cf6] border-l-4 border-[#8b5cf6]"
                    : "text-[#cbc3d7] hover:bg-[#131313] hover:text-[#d0bcff] border-l-4 border-transparent"
                  }`}>
                <span className="material-symbols-outlined" style={{ fontSize:15 }}>{n.icon}</span>
                {n.label}
              </button>
            ))}
          </nav>

          {/* Initiate scan button */}
          <div className="p-3 border-t border-[#353535]">
            <button className="w-full bg-[#8b5cf6] text-black font-headline font-black py-2 text-[11px] tracking-widest hover:bg-[#d0bcff] transition-none ghost-glow">
              INITIATE_SCAN
            </button>
          </div>

          {/* Bottom links */}
          <div className="border-t border-[#353535]">
            <button className="w-full flex items-center gap-3 text-[#cbc3d7] py-2.5 px-4 font-mono text-[10px] hover:text-white transition-none">
              <span className="material-symbols-outlined" style={{ fontSize:14 }}>code</span> TERMINAL
            </button>
            <button className="w-full flex items-center gap-3 text-[#ffb4ab] py-2.5 px-4 font-mono text-[10px] hover:bg-[#ffb4ab]/10 transition-none">
              <span className="material-symbols-outlined" style={{ fontSize:14 }}>logout</span> LOGOUT
            </button>
          </div>
        </aside>

        {/* ── MAIN CANVAS ── */}
        <main className="ml-56 flex-1 bg-black overflow-y-auto no-scroll relative">

          {/* Officer / Dashboard view */}
          {(tab === "officer" || tab === "risk" || tab === "ledger" || tab === "network" || tab === "archive") && (
            <div className="p-4 flex flex-col gap-4">

              {/* Page header */}
              <div className="flex justify-between items-end border-l-4 border-[#ffb95f] pl-4 py-1">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-1.5 h-1.5 bg-[#ffb95f] ghost-pulse" />
                    <span className="font-mono text-[9px] text-[#ffb95f] tracking-[0.3em]">LIVE_FEED_ACTIVE</span>
                  </div>
                  <h1 className="font-headline font-black text-2xl tracking-tighter uppercase text-white">
                    {tab === "officer" ? "Credit_Risk_Command" : tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </h1>
                </div>
                <div className="text-right font-mono">
                  <p className="text-[10px] text-[#494454]">NODE_01 // FCA_COMPLIANT</p>
                  <p className="text-xl text-[#d0bcff] font-bold">{data.length > 0 ? `${data.length}_REC` : "NO_DATA"}</p>
                </div>
              </div>

              {/* Alerts */}
              {alerts.length > 0 && <AlertBanner alerts={alerts} />}

              {/* Upload */}
              <UploadBox setData={setData} rowCount={data.length} />

              {/* Main grid */}
              <div className="grid grid-cols-12 gap-4">

                {/* Left: primary panel */}
                <div className="col-span-12 lg:col-span-8 flex flex-col gap-4">

                  {/* Summary metrics */}
                  {summary && <SummaryPanel summary={summary} />}

                  {/* Chart + Heatmap */}
                  {Object.keys(regions).length > 0 && (
                    <>
                      <ChartCard regions={regions} />
                      <RiskHeatmap regions={regions} />
                    </>
                  )}

                  {/* Weekly trend */}
                  <div className="bg-[#0e0e0e] border border-[#353535] p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-headline font-bold text-xs text-[#8b5cf6] tracking-widest uppercase">Weekly Rejection Trend</span>
                      <span className="font-mono text-[9px] text-[#494454] border border-[#353535] px-2 py-0.5">CYCLE_Q2</span>
                    </div>
                    <div className="flex items-end gap-1 h-24">
                      {WEEKLY_BARS.map((v, i) => {
                        const pct = (v / maxBar) * 100;
                        const isMax = v === maxBar; const isHigh = v > 75;
                        return (
                          <div key={i} className="flex-1 flex flex-col items-center gap-1 group cursor-pointer"
                            title={`Wk ${i+1}: ${v}%`}>
                            <div className={`w-full transition-none ${isMax ? "bg-[#ffb4ab]" : isHigh ? "bg-[#ffb95f]" : "bg-[#2a2a2a]"} group-hover:bg-[#d0bcff]`}
                              style={{ height:`${pct}%` }} />
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex justify-between mt-1 font-mono text-[8px] text-[#353535]">
                      <span>Wk 1</span><span>Wk 4</span><span>Wk 8</span><span>Wk 12</span>
                    </div>
                  </div>

                  {/* Bottom metric cards */}
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { icon:"pie_chart", label:"Approval Rate",   value: summary ? `${summary.approvalRate}%` : "N/A", sub:"+2.4% vs last cycle", subColor:"text-[#ffb95f]", barColor:"bg-[#ffb95f]", bar: summary?.approvalRate ?? 0 },
                      { icon:"hub",       label:"Regions Monitored",value:"5",    sub:"All systems nominal",  subColor:"text-[#d0bcff]", barColor:"bg-[#d0bcff]", bar:100 },
                      { icon:"dangerous", label:"Critical Alerts",  value: String(alerts.length), sub: alerts.length > 0 ? "Immediate review required" : "NULL_STATE", subColor: alerts.length > 0 ? "text-[#ffb4ab]" : "text-[#353535]", barColor:"bg-[#ffb4ab]", bar: alerts.length * 25 },
                    ].map(m => (
                      <div key={m.label} className="bg-[#0e0e0e] border border-[#353535] p-4 flex flex-col gap-3">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[#ffb95f]" style={{ fontSize:16 }}>{m.icon}</span>
                          <span className="font-headline font-bold text-[10px] text-white tracking-widest uppercase">{m.label}</span>
                        </div>
                        <div className="flex items-end justify-between">
                          <span className="font-headline font-black text-3xl tracking-tighter text-white">{m.value}</span>
                          <span className={`font-mono text-[10px] ${m.subColor}`}>{m.sub}</span>
                        </div>
                        <div className="w-full h-[2px] bg-[#353535]">
                          <div className={`h-full ${m.barColor}`} style={{ width:`${m.bar}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* What-if */}
                  <WhatIfSimulator />

                  {/* Query */}
                  <QueryInput onAsk={handleAsk} loading={loading} />
                  <InsightCard answer={answer} loading={loading} />
                </div>

                {/* Right panel */}
                <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">

                  {/* Live feed */}
                  <div className="bg-[#1b1b1b] border border-[#353535] flex-1 p-4 flex flex-col">
                    <div className="flex items-center justify-between border-b border-[#353535] pb-2 mb-3">
                      <span className="font-headline font-bold text-xs tracking-widest text-[#8b5cf6]">LIVE_FEED</span>
                      <span className="w-2 h-2 bg-[#ffb95f] ghost-pulse" />
                    </div>
                    <div className="flex flex-col gap-1.5 overflow-y-auto no-scroll flex-1 max-h-72">
                      {LIVE_FEED.map((f, i) => (
                        <p key={i} className={`font-mono text-[10px] leading-relaxed ${f.warn ? "text-[#ffb95f]" : "text-[#cbc3d7]"}`}>
                          <span className="text-[#d0bcff]">[{f.time}]</span> {f.msg}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Top rejection reasons */}
                  {summary && (
                    <div className="bg-[#0e0e0e] border border-[#353535] p-4">
                      <div className="font-mono text-[10px] text-[#ffb95f] mb-3 uppercase tracking-widest">TOP_REJECTION_REASON</div>
                      <div className="bg-[#1b1b1b] px-3 py-2 border-l-2 border-[#ffb95f]">
                        <p className="font-mono text-[11px] text-[#cbc3d7]">{summary.topRejectionReason}</p>
                      </div>
                    </div>
                  )}

                  {/* Network topology placeholder */}
                  <div className="bg-[#0e0e0e] border border-[#353535] p-4">
                    <div className="font-mono text-[10px] text-[#ffb95f] mb-2 uppercase tracking-widest">NETWORK_TOPOLOGY</div>
                    <div className="h-32 w-full bg-black/40 border border-[#1b1b1b] flex items-center justify-center relative overflow-hidden">
                      {/* Simulated globe grid */}
                      <div className="absolute inset-0 opacity-20" style={{
                        backgroundImage: "radial-gradient(circle, #8b5cf6 1px, transparent 1px)",
                        backgroundSize: "20px 20px"
                      }} />
                      <span className="material-symbols-outlined text-[#d0bcff] opacity-30" style={{ fontSize:48 }}>radar</span>
                      <div className="absolute bottom-2 right-2 font-mono text-[8px] text-[#494454]">GEO_SYNC: ACTIVE</div>
                    </div>
                  </div>

                  {/* Secure terminal */}
                  <div className="bg-black border border-[#d0bcff]/20 p-4 font-mono">
                    <div className="text-[9px] text-[#d0bcff] opacity-30 mb-3 tracking-widest text-right">SECURE_TERMINAL_V.88</div>
                    <div className="flex gap-2 items-start text-[11px] mb-2">
                      <span className="text-[#8b5cf6] shrink-0">root@clearcredit:~$</span>
                      <span className="text-[#cbc3d7]">RUN SCRIPT: risk_audit --target=portfolio</span>
                    </div>
                    <div className="flex flex-col gap-1 text-[10px] mb-3">
                      {[
                        ["Loading dataset...",          "[ OK ]",        "text-[#d0bcff]"],
                        ["Validating schema...",        "[ OK ]",        "text-[#d0bcff]"],
                        ["Computing risk scores...",    "[ OK ]",        "text-[#d0bcff]"],
                        ["Detecting anomalies...",      "[ CAUTION ]",   "text-[#ffb95f]"],
                        ["Generating FCA report...",    "[ CONNECTED ]", "text-[#d0bcff]"],
                      ].map(([label, status, sc]) => (
                        <div key={label} className="flex justify-between text-[#494454]">
                          <span>{label}</span>
                          <span className={sc}>{status}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#8b5cf6] ghost-pulse font-bold">{">"}</span>
                      <input className="flex-1 bg-transparent border-none outline-none text-[#d0bcff] text-[11px] caret-[#8b5cf6]" placeholder="enter command..." />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Customer view */}
          {tab === "customer" && (
            <div className="p-4 flex flex-col gap-4">
              <div className="border-l-4 border-[#8b5cf6] pl-4 py-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-1.5 h-1.5 bg-[#8b5cf6] ghost-pulse" />
                  <span className="font-mono text-[9px] text-[#8b5cf6] tracking-[0.3em]">APPLICANT_MODULE</span>
                </div>
                <h1 className="font-headline font-black text-2xl tracking-tighter uppercase text-white">Applicant_Decision_Centre</h1>
              </div>
              <div className="max-w-2xl">
                <CustomerView />
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ── BOTTOM BAR ── */}
      <footer className="fixed bottom-0 left-0 w-full z-50 flex items-center px-6 py-2 bg-[#0e0e0e] border-t border-[#8b5cf6]/30 h-9">
        <div className="flex items-center gap-3 flex-1">
          <span className="material-symbols-outlined text-[#f59e0b] ghost-pulse" style={{ fontSize:14 }}>keyboard_arrow_right</span>
          <span className="font-mono text-[10px] text-[#f59e0b] tracking-wider">
            COMMAND_PROMPT: SYSTEM_IDLE // STANDBY_FOR_INPUT...<span className="blink">█</span>
          </span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d0bcff]" />
            <span className="text-[9px] font-mono text-[#494454]">UPLINK_ACTIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ffb95f]" />
            <span className="text-[9px] font-mono text-[#494454]">RAG_READY</span>
          </div>
          {data.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6ee7b7]" />
              <span className="text-[9px] font-mono text-[#494454]">DATASET_LOADED</span>
            </div>
          )}
          <span className="text-[10px] font-mono text-[#d0bcff] font-bold">{time} UTC</span>
        </div>
      </footer>
    </div>
  );
}