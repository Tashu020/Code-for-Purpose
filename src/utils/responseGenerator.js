export function generateExplanation(result) {
  return `Applicant ${result.applicantId} was rejected because: ${result.reasons.join(", ")}.`;
}