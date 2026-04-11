export function explainApplicant(data, applicantId) {
  const applicant = data.find(
    (row) => row.Applicant_ID === applicantId
  );

  if (!applicant) {
    return null;
  }

  let reasons = [];

  const income = Number(applicant.Income);
  const debt = Number(applicant.Debt);
  const creditScore = Number(applicant.Credit_Score);
  const existingLoans = Number(applicant.Existing_Loans);

  const debtRatio = debt / income;

  if (debtRatio > 0.45) {
    reasons.push("Debt-to-income ratio is too high");
  }

  if (creditScore < 650) {
    reasons.push("Credit score is too low");
  }

  if (existingLoans > 1) {
    reasons.push("Too many existing loans");
  }

  return {
    applicantId,
    reasons
  };
}