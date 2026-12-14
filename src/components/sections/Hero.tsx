import { getImageProps } from "next/image";
import { preload } from "react-dom";
import { hero } from "@/content/copy";
import { getMedia } from "@/content/media";
import { site } from "@/content/site";

const google = site.ratings.find((r) => r.platform === "Google");

/**
 * Hero (dusk). The h1 is in the HTML from the first byte and rises in with CSS from first paint;
 * the road scene settles; scroll motion is added later by the "hero" enhancer.
 * The road scene is the largest paint (an <img>, found by the preload scanner). The two mist
 * textures are preloaded so they paint with it: as CSS backgrounds they would be found only after
 * the stylesheet is parsed and styled.
 */
export function Hero() {
  preload("/textures/mist-far.webp", { as: "image" });
  preload("/textures/mist-near.webp", { as: "image" });
  let i = 0;
  const line = () => ({ "--i": i++ }) as React.CSSProperties;
  // The photographs are brighter than the drawn road, so they get their own scrims (sections.css).
  const photo = !!(getMedia("heroDesktop") && getMedia("heroMobile"));

  return (
    <section
      id="top"
      className="hero"
      data-theme="dusk"
      data-nav=""
      data-enhance="hero"
      data-photo={photo ? "" : undefined}
      aria-labelledby="hero-title"
      tabIndex={-1}
    >
      <div className="hero-scene" aria-hidden="true">
        <div className="hero-push">
          <div className="hero-scene-inner">
            <HeroBackdrop />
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
          <p className="t-body-l hero-lead hero-line" style={line()}>
            {hero.leadStart} <strong>{hero.leadStrong}</strong>
          </p>
        </div>

        <div className="hero-bottom">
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

/**
 * The mood photographs once `npm run images` has made them (docs/IMAGE_PROMPTS.md), otherwise the
 * procedural road as static SVG files (src/lib/scene.ts). Either way a phone downloads only the
 * tall composition, and the image is fetched early at high priority: it is the largest paint.
 */
function HeroBackdrop() {
  const wide = getMedia("heroDesktop");
  const tall = getMedia("heroMobile");
  if (wide && tall) {
    const common = { alt: wide.alt, sizes: "100vw", quality: 82 } as const;
    const { props: tallProps } = getImageProps({ ...common, src: tall.src });
    const { props: wideProps } = getImageProps({ ...common, src: wide.src, loading: "eager", fetchPriority: "high" });
    return (
      <picture>
        <source media="(max-aspect-ratio: 4/5)" srcSet={tallProps.srcSet} sizes="100vw" />
        <img {...wideProps} alt={wideProps.alt} className="scene" />
      </picture>
    );
  }
  return (
    <picture>
      <source media="(max-aspect-ratio: 4/5)" srcSet="/scenes/hero-tall.svg" width={900} height={1600} />
      <img className="scene" src="/scenes/hero-wide.svg" alt="" width={1600} height={900} fetchPriority="high" />
    </picture>
  );
}
