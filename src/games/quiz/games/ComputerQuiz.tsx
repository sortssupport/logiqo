import { QuizEngine } from '../QuizEngine';
import { COMPUTER } from '../data/computer';

export default function ComputerQuiz() {
  return (
    <QuizEngine
      id="computer-quiz"
      title="Computer Quiz"
      bank={COMPUTER}
      intro="Hardware, software, operating systems, networking, databases, programming fundamentals, architecture and keyboard shortcuts."
    />
  );
}
