import { RoadScene, scenes } from "@/components/brand/RoadScene";
import { hero } from "@/content/copy";
import { site } from "@/content/site";

const google = site.ratings.find((r) => r.platform === "Google");

/**
 * Hero (dusk). The h1 is the LCP element and is in the HTML from the first byte.
 * Lines rise in with CSS from first paint; the road scene settles; scroll motion is added later
 * by the "hero" enhancer.
 */
export function Hero() {
  let i = 0;
  const line = () => ({ "--i": i++ }) as React.CSSProperties;

  return (
    <section id="top" className="hero" data-theme="dusk" data-nav="" data-enhance="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hero-scene" aria-hidden="true">
        <div className="hero-push">
          <div className="hero-scene-inner">
            <RoadScene spec={scenes.heroDesktop} className="scene scene--wide" />
            <RoadScene spec={scenes.heroMobile} className="scene scene--tall" />
          </div>
        </div>
        <div className="hero-mist hero-mist--far" />
        <div className="hero-mist hero-mist--near" />
        <div className="hero-scrim" />
      </div>

      <div className="container hero-content">
        <div className="hero-top">
          <h1 id="hero-title" className="t-display-xl hero-title">
            {hero.titleLines.map((text, n) => (
              <span key={text} className="hero-line" style={line()}>
                {n < hero.titleLines.length - 1 ? `${text} ` : text}
              </span>
            ))}
          </h1>
          <p lang="hi" className="hindi hero-hindi hero-line" style={line()}>
            {site.hindi.hero}
          </p>
        </div>

        <div className="hero-bottom">
          <p className="t-body-l hero-lead hero-line" style={line()}>
            {hero.lead}
          </p>
          <div className="hero-ctas hero-line" style={line()}>
            <a className="btn btn-primary" href="#calculator">
              {hero.primary}
            </a>
            <a className="btn btn-ghost" href="#how">
              {hero.secondary}
            </a>
          </div>
          {google && (
            <a className="hero-proof hero-line" style={line()} href={google.source.url} target="_blank" rel="noopener">
              <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z" fill="currentColor" />
              </svg>
              <span>{hero.proof}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
