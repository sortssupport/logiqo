import { QuizEngine } from '../QuizEngine';
import { SCIENCE } from '../data/science';

export default function ScienceQuiz() {
  return (
    <QuizEngine
      id="science-quiz"
      title="Science Quiz"
      bank={SCIENCE}
      intro="Physics, chemistry, biology and astronomy questions with explanations."
    />
  );
}
