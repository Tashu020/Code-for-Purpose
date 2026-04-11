export function detectIntent(question) {
  const q = question.toLowerCase();

  if (q.includes("why") || q.includes("reason") || q.includes("cause") || q.includes("explain") || q.includes("applicant"))
    return "EXPLAIN";

  if (q.includes("compare") || q.includes("vs") || q.includes("versus") || q.includes("difference") || q.includes("against"))
    return "COMPARE";

  if (q.includes("breakdown") || q.includes("break down") || q.includes("split") || q.includes("made up") || q.includes("composition"))
    return "BREAKDOWN";

  if (q.includes("summary") || q.includes("overview") || q.includes("this week") || q.includes("overall") || q.includes("report"))
    return "SUMMARY";

  if (q.includes("risk") || q.includes("highest") || q.includes("most") || q.includes("worst") || q.includes("dangerous"))
    return "RISK";

  return "GENERAL";
}