import type { GameMeta } from '../games/meta';
import type { GameSeoContent } from '../data/seoContent';

export function GameSeoSections({ game, content }: { game: GameMeta; content: GameSeoContent }) {
  return (
    <article className="game-seo wrap" aria-label={`About ${game.title}`}>
      <section className="seo-block">
        <h2>About {game.title}</h2>
        <p>{content.intro}</p>
      </section>

      <section className="seo-block">
        <h2>How to play</h2>
        <ol>
          {content.howToPlay.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="seo-block seo-grid-2">
        <div>
          <h2>Controls</h2>
          <p>{content.controls}</p>
        </div>
        <div>
          <h2>Rules</h2>
          <ul>
            {content.rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="seo-block">
        <h2>Tips and strategies</h2>
        <ul>
          {content.tips.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      {content.deepDive && content.deepDive.length > 0 && (
        <section className="seo-block game-guide-detail">
          <h2>Reading the game and refining your approach</h2>
          {content.deepDive.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      )}

      {content.faqs.length > 0 && (
        <section className="seo-block" aria-labelledby={`faq-${game.slug}`}>
          <h2 id={`faq-${game.slug}`}>Frequently asked questions</h2>
          <div className="faq-list">
            {content.faqs.map((f, index) => (
              <details key={`${game.slug}-faq-${index}`} className="faq-item">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
