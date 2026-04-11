export function getSummary(data) {
  if (!data || data.length === 0) return null;
  const total = data.length;
  const approved = data.filter(r => r.status === "Approved").length;
  const rejected = total - approved;

  const reasons = data
    .filter(r => r.status === "Rejected" && r.rejection_reason && r.rejection_reason !== "N/A")
    .map(r => r.rejection_reason);

  const freq = {};
  reasons.forEach(r => { freq[r] = (freq[r] || 0) + 1; });
  const topRejectionReason = Object.entries(freq).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";

  return {
    total,
    approved,
    rejected,
    approvalRate: Math.round((approved / total) * 100),
    topRejectionReason,
  };
}

export function getRegionBreakdown(data) {
  if (!data || data.length === 0) return {};
  const regions = {};
  data.forEach(row => {
    const r = row.region;
    if (!r) return;
    if (!regions[r]) regions[r] = { total: 0, approved: 0, rejected: 0 };
    regions[r].total++;
    if (row.status === "Approved") regions[r].approved++;
    else regions[r].rejected++;
  });
  Object.keys(regions).forEach(r => {
    regions[r].rejectionRate = Math.round((regions[r].rejected / regions[r].total) * 100);
  });
  return regions;
}

export function getAnomalies(data) {
  const alerts = [];
  const regions = getRegionBreakdown(data);
  Object.entries(regions).forEach(([name, d]) => {
    if (d.rejectionRate >= 60) {
      alerts.push({ message: `High rejection rate in ${name} region: ${d.rejectionRate}% — above 60% threshold` });
    }
  });
  return alerts;
}

export function explainApplicant(data, entities, intent, regions, summary) {
  if (!data || data.length === 0) return null;

  if (intent === "EXPLAIN" && entities.applicantId) {
    const row = data.find(r =>
      r.applicant_id?.toLowerCase() === entities.applicantId.toLowerCase()
    );
    if (!row) return { error: `Applicant ${entities.applicantId} not found in dataset.` };
    return { type: "applicant", row };
  }

  if (intent === "COMPARE") {
    return { type: "compare", regions, summary };
  }

  if (intent === "BREAKDOWN") {
    const targetRegion = entities.region;
    if (targetRegion && regions[targetRegion]) {
      return { type: "breakdown_region", region: targetRegion, data: regions[targetRegion] };
    }
    return { type: "breakdown_all", regions };
  }

  if (intent === "SUMMARY") {
    return { type: "summary", summary, regions };
  }

  if (intent === "RISK") {
    const sorted = Object.entries(regions).sort((a, b) => b[1].rejectionRate - a[1].rejectionRate);
    return { type: "risk", sorted, regions };
  }

  return { type: "general", summary, regions };
}