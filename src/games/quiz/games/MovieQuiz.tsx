import { QuizEngine } from '../QuizEngine';
import { MOVIES, MOVIE_ICONS } from '../data/movies';

export default function MovieQuiz() {
  return (
    <QuizEngine
      id="movie-quiz"
      title="Movie Quiz"
      bank={MOVIES}
      intro="Genres, famous films, directors, actors, film history, international and Indian cinema. Text-only questions — no posters or clips." catIcon={MOVIE_ICONS}
    />
  );
}
