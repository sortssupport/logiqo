import { QuizEngine } from '../QuizEngine';
import { ANIMALS } from '../data/animals';

export default function AnimalQuiz() {
  return (
    <QuizEngine
      id="animal-quiz"
      title="Animal Quiz"
      bank={ANIMALS}
      intro="Mammals, birds, reptiles, sea life, insects, endangered species, habitats and animal traits — every question comes with an illustration." extraAs="art"
    />
  );
}
