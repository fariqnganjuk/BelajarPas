export function calculateScores(answers) {
  const scores = { V: 0, A: 0, K: 0 };
  
  Object.values(answers).forEach((type) => {
    if (scores[type] !== undefined) {
      scores[type] += 1;
    }
  });

  return scores;
}

export function determineResult(scores) {
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [topStyle, topScore] = sorted[0];
  const [secondStyle, secondScore] = sorted[1];

  // Check for tie scenarios (e.g., 4-4-0, 3-3-2, or 3-3-3, 4-4-4)
  if (topScore === secondScore) {
    return {
      isTie: true,
      primary: topStyle,
      secondary: secondStyle,
      scores
    };
  }

  return {
    isTie: false,
    primary: topStyle,
    secondary: secondStyle,
    scores
  };
}
