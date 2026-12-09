import { QuizEngine } from '../QuizEngine';
import { HISTORY } from '../data/history';

export default function HistoryQuiz() {
  return (
    <QuizEngine
      id="history-quiz"
      title="History Quiz"
      bank={HISTORY}
      intro="Ancient, medieval, modern, world and Indian history plus famous personalities."
    />
  );
}
