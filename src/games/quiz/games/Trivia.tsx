import { QuizEngine } from '../QuizEngine';
import { TRIVIA } from '../data/trivia';

export default function Trivia() {
  return (
    <QuizEngine
      id="trivia"
      title="Trivia Quiz"
      bank={TRIVIA}
      intro="Fun facts from food, nature, the human body, inventions, words, space, art and places around the world."
    />
  );
}
