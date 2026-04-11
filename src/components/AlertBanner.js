export default function AlertBanner({ alerts }) {
  if (!alerts || alerts.length === 0) return null;
  return (
    <div className="alert-banner">
      {alerts.map((a, i) => (
        <div key={i}>&#9888; {a.message}</div>
      ))}
    </div>
  );
}