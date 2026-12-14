import Image from "next/image";
import { WhatsAppGlyph } from "@/components/brand/WhatsAppGlyph";
import { deliveries as dCopy, faq as fCopy, proof as pCopy } from "@/content/copy";
import { deliveries, formatDate } from "@/content/deliveries";
import { faqItems } from "@/content/faq";
import { getMedia } from "@/content/media";
import { site } from "@/content/site";
import { sources } from "@/content/sources";
import { questionMessage, waUrl } from "@/lib/whatsapp";

function IgMark({ size = 16 }: { size?: number }) {
  // Official Instagram mark (theSVG), decorative next to its text.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/social/instagram.svg" alt="" width={size} height={size} loading="lazy" decoding="async" />;
}

/** A small neutral play mark for links to reels. The colour Instagram mark stays on the follow button. */
function PlayGlyph() {
  return (
    <svg className="play-glyph" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.5 5.2v5.6L11 8z" fill="currentColor" />
    </svg>
  );
}

/** Recent handovers (dawn): newest first, each a link to its reel. No faces shown here. */
export function Deliveries() {
  const photo = getMedia("lotRow");
  return (
    <section id="deliveries" className="section deliveries" data-theme="dawn" data-nav="reviews" aria-labelledby="deliveries-title">
      <div className="container deliveries-grid">
        <div className="deliveries-text">
          <h2 id="deliveries-title" className="t-display-l">
            {dCopy.title}
          </h2>
          <p className="t-body-l text-2 measure">{dCopy.intro}</p>
          <ol className="delivery-list">
            {deliveries.map((d) => (
              <li key={d.date}>
                <a className="delivery" href={d.source.url} target="_blank" rel="noopener">
                  <time className="t-label text-3" dateTime={d.date}>
                    {formatDate(d.date)}
                  </time>
                  <span className="delivery-label">{d.label}</span>
                  <span className="delivery-watch">
                    <PlayGlyph />
                    <span className="sr-only">{dCopy.watch}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <a className="btn btn-ghost deliveries-follow" href={site.social.instagram.url} target="_blank" rel="noopener">
            <IgMark size={20} />
            {dCopy.follow}
          </a>
        </div>
        {photo && (
          <figure className="deliveries-photo">
            <Image src={photo.src} alt={photo.alt} placeholder="blur" sizes="(min-width: 64rem) 560px, 100vw" quality={70} />
            <figcaption className="t-small text-3">{dCopy.photoCaption}</figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}

function Stars({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(1, value / 5)) * 100;
  const star = "M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z";
  return (
    <span className="stars" aria-hidden="true">
      <svg viewBox="0 0 100 20" focusable="false">
        <defs>
          <clipPath id={`stars-${Math.round(value * 10)}`}>
            <rect width={pct} height="20" />
          </clipPath>
        </defs>
        <g className="stars-empty">
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={star} transform={`translate(${i * 20} 0)`} />
          ))}
        </g>
        <g className="stars-full" clipPath={`url(#stars-${Math.round(value * 10)})`}>
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={star} transform={`translate(${i * 20} 0)`} />
          ))}
        </g>
      </svg>
    </span>
  );
}

/** Proof (dawn): both ratings, shown apart with their platform and a link; their review reels. */
export function Proof() {
  return (
    <section id="reviews" className="section proof" data-theme="dawn" data-nav="reviews" aria-labelledby="proof-title" tabIndex={-1}>
      <div className="container">
        <h2 id="proof-title" className="t-display-l proof-title">
          {pCopy.title}
        </h2>
        <ul className="ratings">
          {site.ratings.map((r) => (
            <li key={r.platform} className="rating">
              <p className="rating-value t-figure">{r.value.toFixed(1)}</p>
              <Stars value={r.value} />
              <p className="rating-meta">
                {r.platform}, from {r.count} {r.noun}
              </p>
              <a className="link" href={r.source.url} target="_blank" rel="noopener">
                {r.platform === "Google" ? pCopy.google : pCopy.justdial}
              </a>
            </li>
          ))}
          <li className="rating rating--reels">
            <h3 className="t-title">{pCopy.reels}</h3>
            <ul className="reel-links">
              <li>
                <a href={sources.customerReview.url} target="_blank" rel="noopener">
                  <PlayGlyph />
                  {pCopy.reviewLink}
                </a>
              </li>
              <li>
                <a href={sources.repeatCustomer.url} target="_blank" rel="noopener">
                  <PlayGlyph />
                  {pCopy.repeatLink}
                </a>
              </li>
            </ul>
          </li>
        </ul>
        <p className="t-small text-3 proof-checked">{pCopy.checked}</p>
      </div>
    </section>
  );
}

/** Questions people ask first (dawn). Unpublished answers invite a WhatsApp question instead. */
export function Faq() {
  return (
    <section id="faq" className="section faq" data-theme="dawn" data-nav="" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <h2 id="faq-title" className="t-display-l">
          {fCopy.title}
        </h2>
        <div className="faq-list" data-fab-hide>
          {faqItems.map((f) => (
            <details key={f.id} className="faq-item" name="faq">
              <summary>
                <span className="t-title">{f.question}</span>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <div className="faq-body">
                <p className={f.answer ? undefined : "text-2"}>{f.answer ?? fCopy.unknown}</p>
                <a className="faq-ask" href={waUrl(questionMessage(f.ask))}>
                  <WhatsAppGlyph className="h-4 w-4" />
                  {fCopy.ask}
                </a>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
