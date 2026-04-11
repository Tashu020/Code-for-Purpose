export function detectIntent(question) {
  const q = question.toLowerCase();

  if (q.includes("why")) return "EXPLAIN";
  if (q.includes("compare")) return "COMPARE";
  if (q.includes("breakdown")) return "BREAKDOWN";
  if (q.includes("summary")) return "SUMMARY";

  return "UNKNOWN";
}