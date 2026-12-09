import { QuizEngine } from '../QuizEngine';
import { SPORTS } from '../data/sports';

export default function SportsQuiz() {
  return (
    <QuizEngine
      id="sports-quiz"
      title="Sports Quiz"
      bank={SPORTS}
      intro="Cricket, football, basketball, tennis, badminton, the Olympics, athletics and sports history — historical facts only."
    />
  );
}
