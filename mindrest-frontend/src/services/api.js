import { resultContent } from "../data/resultContent";
import { analyzeAnswers } from "../utils/analyzeAnswers";

export async function analyzeAnswersAPI(answers) {
  // 🔥 simulate network latency
  await new Promise((r) => setTimeout(r, 800));

  // 🔥 ใช้ logic จริงของคุณ
  let state = analyzeAnswers(answers);
  state = (state || "calm").toLowerCase().trim();

  const base = resultContent[state] || resultContent["calm"];

  return {
    state,
    message: base.message,
    suggestions: base.suggestions,
    image: base.image,
    sound: "/sounds/sample.mp3"
  };
}