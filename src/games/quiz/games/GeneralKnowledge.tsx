import { QuizEngine } from '../QuizEngine';
import { GENERAL_KNOWLEDGE } from '../data/generalKnowledge';

export default function GeneralKnowledge() {
  return (
    <QuizEngine
      id="general-knowledge"
      title="General Knowledge Quiz"
      bank={GENERAL_KNOWLEDGE}
      intro="Science, history, geography, culture, sports and everyday general knowledge. Play untimed or switch on a timer." defaultTimer={30}
    />
  );
}
