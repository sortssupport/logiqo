import { QuizEngine } from '../QuizEngine';
import { MATH } from '../data/math';

export default function MathQuiz() {
  return (
    <QuizEngine
      id="math-quiz"
      title="Math Quiz"
      bank={MATH}
      intro="Arithmetic, algebra, geometry, trigonometry, fractions, percentages and number systems. Keep scrap paper handy!"
    />
  );
}
