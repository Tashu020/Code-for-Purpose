import Papa from "papaparse";

export default function UploadBox({ setData }) {
  const handleFile = (e) => {
    const file = e.target.files[0];

    Papa.parse(file, {
      header: true,
      complete: (results) => {
        setData(results.data);
      }
    });
  };

  return (
    <div>
      <h3>Upload Loan CSV</h3>
      <input type="file" accept=".csv" onChange={handleFile} />
    </div>
  );
}