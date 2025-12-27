export const calculateHealthScore = ({
  clientSatisfaction, // 1-5 (avg or last)
  employeeConfidence, // 1-5
  progressVsTime,     // 0-1 (progress / timeElapsed ratio approx)
  flaggedIssuesCount  // integer
}) => {
  // Weights (Simple logic)
  // Client Satisfaction: 40%
  // Employee Confidence: 30%
  // Flagged Issues: -10 points each
  // Progress Health: 30%

  let score = 0;

  // Normalize Satisfaction (1-5) -> 0-40
  score += (clientSatisfaction / 5) * 40;

  // Normalize Confidence (1-5) -> 0-30
  score += (employeeConfidence / 5) * 30;

  // Progress Component (start with 30, deduct if behind)
  // detailed math skipped for simplicity -> assume perfect progress adds 30
  const progressScore = progressVsTime >= 0.9 ? 30 : progressVsTime * 30;
  score += progressScore;

  // Penalties
  score -= (flaggedIssuesCount * 10);

  // Clamp 0-100
  score = Math.max(0, Math.min(100, score));

  let status = 'On Track';
  if (score < 40) status = 'Critical';
  else if (score < 70) status = 'At Risk';

  return { score: Math.round(score), status };
};
