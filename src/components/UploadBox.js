import Papa from "papaparse";

export default function UploadBox({ setData, rowCount }) {
  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => setData(results.data),
    });
  };

  return (
    <div className="upload-area">
      <div style={{ flex: 1 }}>
        <div className="upload-label">Upload loan CSV</div>
        <div className="upload-sub">CSV with columns: applicant_id, income, debt, credit_score, region, status, etc.</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
        {rowCount > 0 && (
          <span className="badge badge-green">{rowCount} rows loaded</span>
        )}
        <label style={{ cursor: "pointer" }}>
          <span className="badge badge-blue" style={{ cursor: "pointer" }}>
            {rowCount > 0 ? "Replace file" : "Choose file"}
          </span>
          <input type="file" accept=".csv" onChange={handleFile} style={{ display: "none" }} />
        </label>
      </div>
    </div>
  );
}