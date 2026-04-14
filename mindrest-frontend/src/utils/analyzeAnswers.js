export function analyzeAnswers(answers) {
  const score = {
    stressed: 0,
    calm: 0,
    tired: 0,
    overwhelmed: 0
  };

  answers.forEach((a) => {
    if (["Stressed", "Racing", "Stressful", "Anxious"].includes(a)) {
      score.stressed++;
    }
    if (["Calm", "Clear", "Smooth"].includes(a)) {
      score.calm++;
    }
    if (["Tired", "Low", "Exhausting"].includes(a)) {
      score.tired++;
    }
    if (["Overwhelmed", "Scattered", "Chaotic"].includes(a)) {
      score.overwhelmed++;
    }
  });

  return Object.keys(score).reduce((a, b) =>
    score[a] > score[b] ? a : b
  );
}