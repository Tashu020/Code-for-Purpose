export function extractEntities(question: string): Record<string, string> {
  const q = question.toLowerCase();
  const entities: Record<string, string> = {};
  const idMatch = question.match(/\b[Aa]\d{3,4}\b/) || question.match(/applicant\s+(\d+)/i);
  if (idMatch) entities.applicantId = idMatch[0].toUpperCase();
  ["north","south","east","west","central"].forEach(r => { if (q.includes(r)) entities.region = r.charAt(0).toUpperCase()+r.slice(1); });
  if (q.includes("this week")) entities.period = "this_week";
  else if (q.includes("last week")) entities.period = "last_week";
  return entities;
}