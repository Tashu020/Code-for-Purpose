export default function InsightCard({ answer }) {
  return (
    <div
      style={{
        marginTop: "20px",
        border: "1px solid gray",
        padding: "20px",
        borderRadius: "10px"
      }}
    >
      <h2>Insight</h2>
      <p>{answer}</p>
    </div>
  );
}