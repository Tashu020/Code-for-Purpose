export function extractEntities(question) {
  const q = question.toLowerCase();
  const entities = {};

  // Extract applicant ID (e.g. A0012, applicant 12)
  const idMatch = question.match(/\b[Aa]\d{3,4}\b/) || question.match(/applicant\s+(\d+)/i);
  if (idMatch) {
    entities.applicantId = idMatch[0].startsWith("A") || idMatch[0].startsWith("a")
      ? idMatch[0].toUpperCase()
      : `A${String(idMatch[1]).padStart(4, "0")}`;
  }

  // Extract region
  const regions = ["north", "south", "east", "west", "central"];
  regions.forEach(r => {
    if (q.includes(r)) entities.region = r.charAt(0).toUpperCase() + r.slice(1);
  });

  // Extract time period
  if (q.includes("this week")) entities.period = "this_week";
  else if (q.includes("last week")) entities.period = "last_week";
  else if (q.includes("this month")) entities.period = "this_month";
  else if (q.includes("last month")) entities.period = "last_month";

  return entities;
}