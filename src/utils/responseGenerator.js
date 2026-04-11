export function generateResponse(intent, result, entities) {
  if (!result) return "No data available. Please upload a loan CSV first.";
  if (result.error) return result.error;

  // --- Applicant explanation ---
  if (result.type === "applicant") {
    const r = result.row;
    const dti = r.debt_to_income || (r.income > 0 ? Math.round((r.debt / r.income) * 100) : "N/A");
    const lines = [
      `Applicant ${r.applicant_id} — Status: ${r.status}`,
      "",
      `Credit score: ${r.credit_score} | Income: £${Number(r.income).toLocaleString()} | Debt: £${Number(r.debt).toLocaleString()}`,
      `Debt-to-income ratio: ${dti}% | Region: ${r.region} | Employment: ${r.employment}`,
    ];

    if (r.status === "Rejected") {
      lines.push("");
      lines.push(`Primary rejection reason: ${r.rejection_reason || "Multiple risk factors"}`);
      if (r.credit_score < 600) lines.push("• Credit score is below the 600 minimum threshold.");
      if (dti > 50) lines.push(`• Debt-to-income ratio of ${dti}% exceeds the 50% limit.`);
      if (r.employment === "Unemployed") lines.push("• Employment status is Unemployed — high risk factor.");
    } else {
      lines.push("");
      lines.push("This applicant meets the approval criteria. No major risk factors identified.");
    }

    lines.push("");
    lines.push(`Confidence: ${r.risk_score ? `Risk score ${r.risk_score}/100` : "Computed from data"}`);
    return lines.join("\n");
  }

  // --- Summary ---
  if (result.type === "summary") {
    const s = result.summary;
    const topRegion = Object.entries(result.regions)
      .sort((a, b) => b[1].rejectionRate - a[1].rejectionRate)[0];

    return [
      `Portfolio summary — ${s.total} total applications`,
      "",
      `• ${s.approved} approved (${s.approvalRate}%) and ${s.rejected} rejected (${100 - s.approvalRate}%)`,
      `• Top rejection reason: ${s.topRejectionReason}`,
      `• Highest risk region: ${topRegion[0]} at ${topRegion[1].rejectionRate}% rejection rate`,
      "",
      "Use the heatmap below to see regional risk at a glance, or ask about a specific region or applicant.",
    ].join("\n");
  }

  // --- Compare ---
  if (result.type === "compare") {
    const s = result.summary;
    const sorted = Object.entries(result.regions).sort((a, b) => b[1].rejectionRate - a[1].rejectionRate);
    const highest = sorted[0];
    const lowest = sorted[sorted.length - 1];

    return [
      `Approval vs rejection comparison across all regions:`,
      "",
      ...sorted.map(([name, d]) => `• ${name}: ${d.approved} approved, ${d.rejected} rejected (${d.rejectionRate}% rejection rate)`),
      "",
      `Highest risk: ${highest[0]} (${highest[1].rejectionRate}%)`,
      `Lowest risk: ${lowest[0]} (${lowest[1].rejectionRate}%)`,
      "",
      `Overall: ${s.approvalRate}% of ${s.total} applications were approved.`,
    ].join("\n");
  }

  // --- Breakdown by region ---
  if (result.type === "breakdown_region") {
    const d = result.data;
    return [
      `${result.region} region breakdown:`,
      "",
      `• Total applications: ${d.total}`,
      `• Approved: ${d.approved} (${Math.round((d.approved / d.total) * 100)}%)`,
      `• Rejected: ${d.rejected} (${d.rejectionRate}%)`,
      "",
      d.rejectionRate >= 60
        ? `⚠ Rejection rate is ${d.rejectionRate}% — above the 60% alert threshold. This region needs review.`
        : d.rejectionRate >= 45
        ? `Rejection rate is moderate at ${d.rejectionRate}%. Monitor for further increases.`
        : `Rejection rate is within acceptable range at ${d.rejectionRate}%.`,
    ].join("\n");
  }

  // --- Breakdown all ---
  if (result.type === "breakdown_all") {
    const sorted = Object.entries(result.regions).sort((a, b) => b[1].rejectionRate - a[1].rejectionRate);
    return [
      "Rejection rate breakdown by region:",
      "",
      ...sorted.map(([name, d]) => {
        const flag = d.rejectionRate >= 60 ? " ⚠ HIGH" : d.rejectionRate >= 45 ? " — moderate" : " — low";
        return `• ${name}: ${d.rejectionRate}%${flag}`;
      }),
      "",
      "Regions above 60% are flagged as high risk and require compliance review.",
    ].join("\n");
  }

  // --- Risk ---
  if (result.type === "risk") {
    const top = result.sorted[0];
    return [
      `Highest risk region: ${top[0]} with a ${top[1].rejectionRate}% rejection rate.`,
      "",
      "Full ranking by rejection rate:",
      ...result.sorted.map(([name, d], i) => `  ${i + 1}. ${name} — ${d.rejectionRate}% (${d.rejected} rejected of ${d.total})`),
      "",
      top[1].rejectionRate >= 60
        ? `⚠ ${top[0]} region exceeds the 60% threshold and should be flagged for review under risk policy guidelines.`
        : `No region currently exceeds the 60% alert threshold.`,
    ].join("\n");
  }

  // --- General fallback ---
  if (result.summary) {
    const s = result.summary;
    return `Based on ${s.total} loan applications: ${s.approvalRate}% approval rate. Top rejection reason: ${s.topRejectionReason}. Try asking "Which region has highest risk?" or "Give me a weekly summary."`;
  }

  return "I couldn't interpret that question. Try asking about a specific applicant (e.g. 'Why was A0012 rejected?'), a region, or ask for a summary.";
}