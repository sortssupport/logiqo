import { QuizEngine } from '../QuizEngine';
import { TECHNOLOGY } from '../data/technology';

export default function TechnologyQuiz() {
  return (
    <QuizEngine
      id="technology-quiz"
      title="Technology Quiz"
      bank={TECHNOLOGY}
      intro="Computers, AI, robotics, the internet, programming, cybersecurity, electronics and tech history."
    />
  );
}
