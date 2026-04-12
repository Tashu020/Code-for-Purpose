export function detectIntent(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("why") || q.includes("reason") || q.includes("explain") || q.includes("applicant")) return "EXPLAIN";
  if (q.includes("compare") || q.includes("vs") || q.includes("versus") || q.includes("difference")) return "COMPARE";
  if (q.includes("breakdown") || q.includes("break down") || q.includes("split")) return "BREAKDOWN";
  if (q.includes("summary") || q.includes("overview") || q.includes("report") || q.includes("weekly")) return "SUMMARY";
  if (q.includes("risk") || q.includes("highest") || q.includes("worst") || q.includes("most")) return "RISK";
  return "GENERAL";
}