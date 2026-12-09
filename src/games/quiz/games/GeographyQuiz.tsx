import { QuizEngine } from '../QuizEngine';
import { GEOGRAPHY } from '../data/geography';

export default function GeographyQuiz() {
  return (
    <QuizEngine
      id="geography-quiz"
      title="Geography Quiz"
      bank={GEOGRAPHY}
      intro="Countries, capitals, continents, oceans, rivers, mountains, deserts and landmarks."
    />
  );
}
