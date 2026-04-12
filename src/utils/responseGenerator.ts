export function generateResponse(intent: string, result: any, entities: any): string {
  if (!result) return "[ ERROR ] No data loaded. Upload a loan CSV to begin analysis.";
  if (result.error) return result.error;

  if (result.type === "applicant") {
    const r = result.row;
    const dti = r.debt_to_income || (r.income > 0 ? Math.round((r.debt / r.income) * 100) : "N/A");
    return [
      `>> APPLICANT ${r.applicant_id} // STATUS: ${r.status?.toUpperCase()}`, ``,
      `CREDIT SCORE  : ${r.credit_score}`,
      `INCOME        : ${Number(r.income).toLocaleString()}`,
      `DEBT          : ${Number(r.debt).toLocaleString()}`,
      `DTI RATIO     : ${dti}%`,
      `REGION        : ${r.region}`,
      `EMPLOYMENT    : ${r.employment}`, ``,
      r.status === "Rejected"
        ? `>> REJECTION CAUSE: ${r.rejection_reason || "Multiple risk factors"}`
        : `>> PROFILE CLEARED. No critical risk factors detected`,
      ``, `SOURCE: loans.csv · risk_policy.txt`
    ].join("\n");
  }

  if (result.type === "summary") {
    const s = result.summary;
    const top = Object.entries(result.regions).sort((a:any,b:any) => b[1].rejectionRate-a[1].rejectionRate)[0] as any;
    return [
      `>> PORTFOLIO SUMMARY // ${s.total} TOTAL APPLICATIONS`, ``,
      `APPROVED        : ${s.approved} (${s.approvalRate}%)`,
      `REJECTED        : ${s.rejected} (${100-s.approvalRate}%)`,
      `TOP RISK REGION : ${top[0]} @ ${top[1].rejectionRate}% rejection`,
      `TOP REJECTION REASON  : ${s.topRejectionReason}`, ``,
      `SOURCE: loans.csv · risk_policy.txt`
    ].join("\n");
  }

  if (result.type === "compare") {
    const s = result.summary;
    const sorted = Object.entries(result.regions).sort((a:any,b:any) => b[1].rejectionRate-a[1].rejectionRate) as any[];
    return [
      `>> REGIONAL COMPARISON`, ``,
      ...sorted.map(([n,d]:any) => `${n.padEnd(10)}: ${d.approved} approved / ${d.rejected} rejected (${d.rejectionRate}% rejection)`),
      ``, `PORTFOLIO_RATE: ${s.approvalRate}% approved of ${s.total} total`
    ].join("\n");
  }

  if (result.type === "breakdown_region") {
    const d = result.data;
    return [
      `>> ${result.region.toUpperCase()} REGION // BREAKDOWN`, ``,
      `TOTAL    : ${d.total}`,
      `APPROVED : ${d.approved} (${Math.round((d.approved/d.total)*100)}%)`,
      `REJECTED : ${d.rejected} (${d.rejectionRate}%)`, ``,
      d.rejectionRate >= 60 ? `[CRITICAL] Region exceeds 60% threshold — compliance review required`
      : d.rejectionRate >= 45 ? `[WARNING] Moderate risk — monitor for further increases`
      : `[OK] Within acceptable range`
    ].join("\n");
  }

  if (result.type === "breakdown_all") {
    const sorted = Object.entries(result.regions).sort((a:any,b:any) => b[1].rejectionRate-a[1].rejectionRate) as any[];
    return [
      `>> FULL BREAKDOWN // ALL REGIONS`, ``,
      ...sorted.map(([n,d]:any) => {
        const flag = d.rejectionRate>=60?"[CRITICAL]":d.rejectionRate>=45?"[WARNING] ":"[OK]      ";
        return `${flag} ${n.padEnd(10)}: ${d.rejectionRate}%`;
      }),
      ``, `Regions above 60% require immediate compliance review.`
    ].join("\n");
  }

  if (result.type === "risk") {
    const top = result.sorted[0] as any;
    return [
      `>> RISK ANALYSIS // RANKED BY REJECTION RATE`, ``,
      ...result.sorted.map(([n,d]:any, i:number) => `  ${i+1}. ${n.padEnd(10)}: ${d.rejectionRate}% rejection (${d.rejected}/${d.total})`),
      ``, `HIGHEST_RISK: ${top[0]} @ ${top[1].rejectionRate}%`,
      top[1].rejectionRate >= 60 ? `[CRITICAL] Flagged for immediate compliance review` : `[OK] No region exceeds 60% threshold`
    ].join("\n");
  }

  if (result.summary) {
    const s = result.summary;
    return `>> GENERAL_INTEL\n\n${s.total} applications on record. ${s.approvalRate}% approval rate.\nTop rejection driver: ${s.topRejectionReason}\n\nTry: "Which region has highest risk?" or "Give me a weekly summary."`;
  }

  return `[ UNKNOWN INTENT ] Could not parse query. Try asking about a specific applicant, region, or request a summary.`;
}