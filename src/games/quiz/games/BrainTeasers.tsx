import { QuizEngine } from '../QuizEngine';
import { BRAIN_TEASERS } from '../data/brainTeasers';

export default function BrainTeasers() {
  return (
    <QuizEngine
      id="brain-teasers"
      title="Brain Teasers"
      bank={BRAIN_TEASERS}
      intro="Riddles, logic puzzles, number patterns and visual thinking. Each puzzle has an optional hint (it halves the points)." extraAs="hint"
    />
  );
}
