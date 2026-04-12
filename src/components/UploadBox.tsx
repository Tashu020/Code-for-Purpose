import React from "react";
import Papa from "papaparse";

export default function UploadBox({ setData, rowCount }: { setData: (d: any[]) => void; rowCount: number }) {
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    Papa.parse(file, {
      header: true, skipEmptyLines: true,
      complete: (r: Papa.ParseResult<any>) => setData(r.data),
    });
  };

  return (
    <label className="flex items-center gap-4 px-5 py-4 rounded-xl cursor-pointer transition-all"
      style={{ background: "var(--surface-1)", border: "1px dashed var(--border)" }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border-accent)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; }}>
      <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: "var(--surface-3)", border: "1px solid var(--border)" }}>
        <span className="material-symbols-outlined" style={{ fontSize: 18, color: "var(--accent-dim)" }}>upload_file</span>
      </div>
      <div className="flex-1">
        <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>
          {rowCount > 0 ? `${rowCount} records loaded` : "Upload CSV dataset"}
        </p>
        <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>
          {rowCount > 0 ? "Click to replace dataset" : "loans.csv — click to load"}
        </p>
      </div>
      {rowCount > 0 && <span className="tag tag-green">Loaded</span>}
      <input type="file" accept=".csv" onChange={handleFile} className="hidden" />
    </label>
  );
}