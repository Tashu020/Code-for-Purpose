import React from "react";
import Papa, { ParseResult } from "papaparse";

export default function UploadBox({
  setData,
  rowCount,
}: {
  setData: (d: any[]) => void;
  rowCount: number;
}) {
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (r: Papa.ParseResult<any>) => {
        setData(r.data);
      },
    });
  };

  return (
    <label className="flex items-center gap-4 px-4 py-3 bg-[#0e0e0e] border border-[#353535] cursor-pointer hover:border-[#8b5cf6] transition-none group">
      <span className="font-mono text-[10px] text-[#494454] tracking-widest uppercase">
        [ UPLOAD CSV ]
      </span>

      <span className="font-mono text-[11px] text-[#cbc3d7] flex-1">
        {rowCount > 0
          ? `${rowCount} records loaded — click to replace`
          : "loans.csv — click to load dataset"}
      </span>

      {rowCount > 0 && (
        <span className="font-mono text-[10px] text-[#8b5cf6] border border-[#8b5cf6] px-2 py-0.5">
          LOADED
        </span>
      )}

      <input type="file" accept=".csv" onChange={handleFile} className="hidden" />
    </label>
  );
}