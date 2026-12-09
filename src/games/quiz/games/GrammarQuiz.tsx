import { QuizEngine } from '../QuizEngine';
import { GRAMMAR } from '../data/grammar';

export default function GrammarQuiz() {
  return (
    <QuizEngine
      id="grammar-quiz"
      title="English Grammar Quiz"
      bank={GRAMMAR}
      intro="Tenses, articles, prepositions, pronouns, adjectives, adverbs, voice, reported speech and sentence correction."
    />
  );
}
