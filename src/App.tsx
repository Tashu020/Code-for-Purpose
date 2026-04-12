import { useState, useEffect, useRef } from "react";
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

const LIVE_FEED = [
  { time: "14:22:01", msg: "Handshake initiated: Node 772",              warn: false },
  { time: "14:22:04", msg: "Encryption layer 3 verified",                warn: false },
  { time: "14:22:15", msg: "Warning: unknown proxy detected",             warn: true  },
  { time: "14:22:30", msg: "Redirecting traffic to honeypot A",           warn: false },
  { time: "14:23:02", msg: "Target isolated: 192.168.1.254",              warn: false },
  { time: "14:23:10", msg: "System snapshot captured",                    warn: false },
  { time: "14:23:45", msg: "Resetting uplink dynamics",                   warn: false },
  { time: "14:24:01", msg: "Warning: South region rejection spike",       warn: true  },
  { time: "14:24:12", msg: "RAG index refresh — 2,847 chunks loaded",     warn: false },
  { time: "14:24:30", msg: "FCA compliance check: passed",                warn: false },
];

const NAV_ITEMS = [
  { icon: "dashboard",       label: "Dashboard",    id: "officer"  },
  { icon: "person",          label: "Applicant",    id: "customer" },
  { icon: "analytics",       label: "Risk Models",  id: "risk"     },
  { icon: "account_balance", label: "Ledger",       id: "ledger"   },
  { icon: "hub",             label: "Network",      id: "network"  },
  { icon: "inventory_2",     label: "Archive",      id: "archive"  },
];

const WEEKLY_BARS = [22, 45, 61, 88, 53, 34, 42, 95, 67, 80, 58, 41];

export default function App() {
  const [data,    setData]    = useState<any[]>([]);
  const [answer,  setAnswer]  = useState("");
  const [loading, setLoading] = useState(false);
  const [tab,     setTab]     = useState("officer");
  const [time,    setTime]    = useState(new Date().toLocaleTimeString("en-GB", { hour12: false }));
  const [hovBar,  setHovBar]  = useState<number | null>(null);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date().toLocaleTimeString("en-GB", { hour12: false })), 1000);
    return () => clearInterval(t);
  }, []);

  const summary = data.length > 0 ? getSummary(data) : null;
  const regions = data.length > 0 ? getRegionBreakdown(data) : {};
  const alerts  = data.length > 0 ? getAnomalies(data) : [];

  const handleAsk = (question: string) => {
    if (data.length === 0) { setAnswer("No dataset loaded — upload a CSV file first."); return; }
    setLoading(true);
    setTimeout(() => {
      const intent   = detectIntent(question);
      const entities = extractEntities(question);
      const result   = explainApplicant(data, entities, intent, regions, summary);
      setAnswer(generateResponse(intent, result, entities));
      setLoading(false);
    }, 600);
  };

  const maxBar = Math.max(...WEEKLY_BARS);

  return (
    <div className="flex flex-col h-screen overflow-hidden relative" style={{ background: "var(--surface-0)" }}>

      {/* Scan sweep */}
      <div className="scan-sweep fixed left-0 right-0 z-[998] h-px pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(124,106,247,0.12), transparent)" }} />

      {/* ── TOP BAR ── */}
      <header className="glass fixed top-0 w-full z-50 flex justify-between items-center px-5 border-b shrink-0"
        style={{ borderColor: "var(--border)", height: 52 }}>

        <div className="flex items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: "var(--accent)", boxShadow: "0 0 16px var(--accent-glow)" }}>
              <span className="material-symbols-outlined text-white" style={{ fontSize: 15 }}>credit_score</span>
            </div>
            <span className="font-bold" style={{ fontFamily: "var(--display)", color: "var(--text-primary)", fontSize: 16, letterSpacing: "-0.02em" }}>
              ClearCredit
            </span>
            <span className="tag tag-accent" style={{ fontSize: 10 }}>v2.0</span>
          </div>

          {/* Top nav tabs */}
          <nav className="hidden md:flex items-center gap-0.5">
            {[{ id: "officer", label: "Dashboard" }, { id: "customer", label: "Applicant" }].map(n => (
              <button key={n.id} onClick={() => setTab(n.id)}
                style={{
                  fontFamily: "var(--font)", fontSize: 13, fontWeight: tab === n.id ? 600 : 500,
                  background: tab === n.id ? "var(--accent-subtle)" : "transparent",
                  color: tab === n.id ? "var(--accent-dim)" : "var(--text-secondary)",
                  border: "none", cursor: "pointer", padding: "6px 14px", borderRadius: 8,
                  transition: "all 0.15s",
                }}>
                {n.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
            style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}>
            <span className="material-symbols-outlined" style={{ fontSize: 15, color: "var(--text-muted)" }}>search</span>
            <input placeholder="Search..."
              className="bg-transparent border-none outline-none text-xs w-24 focus:w-36 transition-all"
              style={{ fontFamily: "var(--mono)", color: "var(--text-secondary)" }} />
          </div>

          {/* Icon buttons */}
          <div className="flex items-center gap-1">
            {["security", "sensors", "tune"].map(icon => (
              <button key={icon} className="btn-ghost" style={{ border: "none", padding: "6px", borderRadius: 8, background: "transparent" }}>
                <span className="material-symbols-outlined" style={{ fontSize: 17, color: "var(--text-muted)" }}>{icon}</span>
              </button>
            ))}
          </div>

          {/* Avatar */}
          <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs"
            style={{ background: "var(--accent)", color: "#fff", fontFamily: "var(--mono)" }}>
            A9
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden" style={{ paddingTop: 52 }}>

        {/* ── SIDEBAR ── */}
        <aside className="fixed left-0 flex flex-col z-40 border-r shrink-0"
          style={{ top: 52, height: "calc(100vh - 52px)", width: 216, background: "var(--surface-0)", borderColor: "var(--border)" }}>

          {/* Project badge */}
          <div className="p-4 border-b" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "var(--surface-3)", border: "1px solid var(--border-accent)" }}>
                <span className="material-symbols-outlined" style={{ fontSize: 17, color: "var(--accent-dim)" }}>account_balance</span>
              </div>
              <div>
                <div className="font-bold" style={{ fontFamily: "var(--display)", color: "var(--text-primary)", fontSize: 14, letterSpacing: "-0.02em" }}>
                  ClearCredit
                </div>
                <span className="tag tag-gold" style={{ fontSize: 9, marginTop: 3 }}>Clearance: Omega</span>
              </div>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex-1 py-2 overflow-y-auto thin-scroll">
            <div className="section-label px-6 mb-2 mt-1">Core Modules</div>
            {NAV_ITEMS.map(n => (
              <button key={n.id} onClick={() => setTab(n.id)} className={`nav-item ${tab === n.id ? "active" : ""}`}>
                <span className="material-symbols-outlined" style={{ fontSize: 17 }}>{n.icon}</span>
                {n.label}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="p-3 border-t" style={{ borderColor: "var(--border)" }}>
            <button className="btn-primary w-full"
              style={{ boxShadow: "0 0 20px var(--accent-glow)", width: "100%" }}>
              Initiate Scan
            </button>
          </div>

          {/* Bottom links */}
          <div className="border-t" style={{ borderColor: "var(--border)" }}>
            <button className="nav-item" style={{ color: "var(--text-muted)" }}>
              <span className="material-symbols-outlined" style={{ fontSize: 16 }}>code</span>
              Terminal
            </button>
            <button className="nav-item" style={{ color: "var(--red)" }}>
              <span className="material-symbols-outlined" style={{ fontSize: 16 }}>logout</span>
              Log out
            </button>
          </div>
        </aside>

        {/* ── MAIN CONTENT ── */}
        <main className="flex-1 overflow-y-auto thin-scroll" style={{ marginLeft: 216 }}>

          {/* ── DASHBOARD VIEW ── */}
          {(tab === "officer" || tab === "risk" || tab === "ledger" || tab === "network" || tab === "archive") && (
            <div className="p-5 flex flex-col gap-4" style={{ paddingBottom: 52 }}>

              {/* Page header */}
              <div className="flex justify-between items-start fade-up">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="status-dot ghost-pulse" style={{ background: "var(--gold)" }} />
                    <span className="section-label" style={{ color: "var(--gold)" }}>Live feed active</span>
                  </div>
                  <h1 style={{ fontFamily: "var(--display)", fontSize: 22, fontWeight: 700, letterSpacing: "-0.03em", color: "var(--text-primary)" }}>
                    {tab === "officer" ? "Credit Risk Command" : tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </h1>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="tag tag-accent">{data.length > 0 ? `${data.length} records` : "No data"}</span>
                  <span className="tag tag-muted">Node 01 · FCA Compliant</span>
                </div>
              </div>

              {/* Alerts */}
              {alerts.length > 0 && <div className="fade-up-1"><AlertBanner alerts={alerts} /></div>}

              {/* Upload */}
              <div className="fade-up-1"><UploadBox setData={setData} rowCount={data.length} /></div>

              {/* Grid */}
              <div className="grid grid-cols-12 gap-4">

                {/* Left column */}
                <div className="col-span-12 lg:col-span-8 flex flex-col gap-4">

                  {summary && <div className="fade-up-2"><SummaryPanel summary={summary} /></div>}

                  {Object.keys(regions).length > 0 && (
                    <>
                      <div className="fade-up-3"><ChartCard regions={regions} /></div>
                      <div className="fade-up-3"><RiskHeatmap regions={regions} /></div>
                    </>
                  )}

                  {/* Weekly rejection trend */}
                  <div className="panel p-5 fade-up-3">
                    <div className="flex items-center justify-between mb-4">
                      <div className="section-label">Weekly Rejection Trend</div>
                      <span className="tag tag-muted">Cycle Q2</span>
                    </div>
                    <div className="flex items-end gap-1" style={{ height: 96 }}>
                      {WEEKLY_BARS.map((v, i) => {
                        const pct = (v / maxBar) * 100;
                        const isMax  = v === maxBar;
                        const isHigh = v > 75;
                        const isHov  = hovBar === i;
                        return (
                          <div key={i} className="flex-1 flex flex-col items-center relative cursor-pointer"
                            onMouseEnter={() => setHovBar(i)}
                            onMouseLeave={() => setHovBar(null)}
                            style={{ height: "100%", justifyContent: "flex-end" }}>
                            {isHov && (
                              <div className="absolute z-10 px-2 py-0.5 rounded text-xs whitespace-nowrap"
                                style={{
                                  top: -28, left: "50%", transform: "translateX(-50%)",
                                  background: "var(--surface-3)", color: "var(--text-primary)",
                                  fontFamily: "var(--mono)", fontSize: 10, border: "1px solid var(--border)"
                                }}>
                                Wk {i+1}: {v}%
                              </div>
                            )}
                            <div className="w-full rounded-sm transition-all duration-150"
                              style={{
                                height: `${pct}%`,
                                background: isHov ? "var(--accent-dim)" : isMax ? "var(--red)" : isHigh ? "var(--gold)" : "var(--surface-4)",
                                boxShadow: isHov ? "0 0 10px var(--accent-glow)" : "none",
                              }} />
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex justify-between mt-2 section-label">
                      <span>Wk 1</span><span>Wk 4</span><span>Wk 8</span><span>Wk 12</span>
                    </div>
                  </div>

                  {/* Bottom 3 metric cards */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      {
                        icon: "pie_chart", label: "Approval Rate",
                        value: summary ? `${summary.approvalRate}%` : "N/A",
                        sub: "+2.4% vs last cycle", subColor: "var(--gold)",
                        barColor: "var(--gold)", bar: summary?.approvalRate ?? 0,
                      },
                      {
                        icon: "hub", label: "Regions Monitored",
                        value: "5", sub: "All systems nominal", subColor: "var(--accent-dim)",
                        barColor: "var(--accent)", bar: 100,
                      },
                      {
                        icon: "dangerous", label: "Critical Alerts",
                        value: String(alerts.length),
                        sub: alerts.length > 0 ? "Review required" : "All clear",
                        subColor: alerts.length > 0 ? "var(--red)" : "var(--green)",
                        barColor: "var(--red)", bar: alerts.length * 25,
                      },
                    ].map((m, mi) => (
                      <div key={m.label} className={`metric-card fade-up-${mi + 4}`}>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="material-symbols-outlined" style={{ fontSize: 16, color: "var(--gold)" }}>{m.icon}</span>
                          <span className="section-label">{m.label}</span>
                        </div>
                        <div className="flex items-end justify-between mb-3">
                          <span style={{ fontFamily: "var(--display)", fontSize: 28, fontWeight: 700, letterSpacing: "-0.03em", color: "var(--text-primary)", lineHeight: 1 }}>
                            {m.value}
                          </span>
                          <span style={{ fontSize: 11, fontWeight: 500, color: m.subColor }}>{m.sub}</span>
                        </div>
                        <div className="w-full rounded-full" style={{ height: 2, background: "var(--surface-4)" }}>
                          <div className="h-full rounded-full bar-fill" style={{ width: `${m.bar}%`, background: m.barColor }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="fade-up-5"><WhatIfSimulator /></div>
                  <div className="fade-up-5"><QueryInput onAsk={handleAsk} loading={loading} /></div>
                  <div className="fade-up-6"><InsightCard answer={answer} loading={loading} /></div>
                </div>

                {/* Right column */}
                <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">

                  {/* Live feed */}
                  <div className="panel p-4 flex flex-col fade-up-2">
                    <div className="flex items-center justify-between pb-3 mb-3" style={{ borderBottom: "1px solid var(--border)" }}>
                      <div className="flex items-center gap-2">
                        <span className="status-dot ghost-pulse" style={{ background: "var(--gold)" }} />
                        <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>Live Feed</span>
                      </div>
                      <span className="tag tag-muted">Active</span>
                    </div>
                    <div className="flex flex-col gap-2 overflow-y-auto thin-scroll" style={{ maxHeight: 260 }}>
                      {LIVE_FEED.map((f, i) => (
                        <div key={i} className="flex gap-2 feed-in" style={{ animationDelay: `${i * 0.05}s` }}>
                          <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--text-muted)", flexShrink: 0, marginTop: 1 }}>
                            {f.time}
                          </span>
                          <p style={{ fontSize: 12, fontWeight: 500, lineHeight: 1.5, color: f.warn ? "var(--gold)" : "var(--text-secondary)" }}>
                            {f.msg}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Top rejection reason */}
                  {summary && (
                    <div className="panel p-4 fade-up-3">
                      <div className="section-label mb-2" style={{ color: "var(--gold)" }}>Top Rejection Reason</div>
                      <div className="p-3 rounded-lg text-sm font-medium leading-relaxed"
                        style={{ background: "var(--surface-2)", color: "var(--text-secondary)", borderLeft: "2px solid var(--gold)" }}>
                        {summary.topRejectionReason}
                      </div>
                    </div>
                  )}

                  {/* Network topology */}
                  <div className="panel p-4 fade-up-4">
                    <div className="section-label mb-3" style={{ color: "var(--gold)" }}>Network Topology</div>
                    <div className="rounded-xl flex items-center justify-center relative overflow-hidden"
                      style={{ height: 128, background: "var(--surface-2)", border: "1px solid var(--border)" }}>
                      <div className="absolute inset-0 opacity-10" style={{
                        backgroundImage: "radial-gradient(circle, var(--accent) 1px, transparent 1px)",
                        backgroundSize: "22px 22px"
                      }} />
                      <span className="material-symbols-outlined opacity-20" style={{ fontSize: 52, color: "var(--accent-dim)" }}>radar</span>
                      <div className="absolute bottom-2 right-3 section-label">Geo sync: active</div>
                    </div>
                  </div>

                  {/* Secure terminal */}
                  <div className="panel p-4 fade-up-5" style={{ fontFamily: "var(--mono)" }}>
                    <div className="section-label text-right mb-3">Secure Terminal v.88</div>
                    <div className="flex gap-2 items-start text-xs mb-3">
                      <span style={{ color: "var(--accent-dim)", flexShrink: 0 }}>root@cc:~$</span>
                      <span style={{ color: "var(--text-secondary)" }}>risk_audit --target=portfolio</span>
                    </div>
                    <div className="flex flex-col gap-1.5 mb-3">
                      {[
                        ["Loading dataset...",       "[ ok ]",        "var(--green)"],
                        ["Validating schema...",     "[ ok ]",        "var(--green)"],
                        ["Computing risk scores...", "[ ok ]",        "var(--green)"],
                        ["Detecting anomalies...",   "[ caution ]",   "var(--gold)"],
                        ["Generating FCA report...", "[ connected ]", "var(--accent-dim)"],
                      ].map(([label, status, sc]) => (
                        <div key={label} className="flex justify-between" style={{ fontSize: 11, color: "var(--text-muted)" }}>
                          <span>{label}</span>
                          <span style={{ color: sc as string }}>{status}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="ghost-pulse" style={{ color: "var(--accent)", fontWeight: 700 }}>{">"}</span>
                      <input className="flex-1 bg-transparent border-none outline-none"
                        style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--text-secondary)", caretColor: "var(--accent)" }}
                        placeholder="enter command..." />
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* ── APPLICANT VIEW ── */}
          {tab === "customer" && (
            <div className="p-5 flex flex-col gap-4" style={{ paddingBottom: 52 }}>
              <div className="fade-up">
                <div className="flex items-center gap-2 mb-1">
                  <span className="status-dot ghost-pulse" style={{ background: "var(--accent)" }} />
                  <span className="section-label" style={{ color: "var(--accent-dim)" }}>Applicant module</span>
                </div>
                <h1 style={{ fontFamily: "var(--display)", fontSize: 22, fontWeight: 700, letterSpacing: "-0.03em", color: "var(--text-primary)" }}>
                  Applicant Decision Centre
                </h1>
              </div>
              <div className="max-w-2xl fade-up-1">
                <CustomerView />
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ── STATUS BAR ── */}
      <footer className="glass fixed bottom-0 left-0 w-full z-50 flex items-center px-5 border-t"
        style={{ borderColor: "var(--border)", height: 36 }}>
        <div className="flex items-center gap-3 flex-1">
          <span className="material-symbols-outlined ghost-pulse" style={{ fontSize: 13, color: "var(--gold)" }}>chevron_right</span>
          <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gold)" }}>
            System idle — standby for input<span className="blink">█</span>
          </span>
        </div>
        <div className="flex items-center gap-5">
          {[
            { color: "var(--accent-dim)", label: "Uplink active" },
            { color: "var(--gold)",       label: "RAG ready"     },
            ...(data.length > 0 ? [{ color: "var(--green)", label: "Dataset loaded" }] : []),
          ].map(s => (
            <div key={s.label} className="flex items-center gap-1.5">
              <span className="status-dot" style={{ background: s.color }} />
              <span className="section-label">{s.label}</span>
            </div>
          ))}
          <span style={{ fontFamily: "var(--mono)", fontSize: 11, fontWeight: 600, color: "var(--text-secondary)" }}>
            {time} UTC
          </span>
        </div>
      </footer>

    </div>
  );
}