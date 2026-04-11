export function extractEntities(question) {
  const match = question.match(/\d+/);

  return {
    applicantId: match ? match[0] : null
  };
}