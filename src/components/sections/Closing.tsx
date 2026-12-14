import { getImageProps } from "next/image";
import { Wordmark } from "@/components/brand/Logo";
import { WhatsAppGlyph } from "@/components/brand/WhatsAppGlyph";
import { finalCta, footer, nav } from "@/content/copy";
import { getMedia } from "@/content/media";
import { site } from "@/content/site";
import { helloMessage, waUrl } from "@/lib/whatsapp";

/** Final call to action (dawn) over the same road at first light. */
export function FinalCta() {
  return (
    <section className="final" data-theme="dawn" data-nav="visit" aria-labelledby="final-title" data-fab-hide>
      <div className="final-scene" aria-hidden="true">
        <FinalBackdrop />
      </div>
      {/* The road runs on into the footer's night. A band of its own, so the nav turns dark over it. */}
      <div className="final-fade" data-theme="night" aria-hidden="true" />
      <div className="container final-content">
        <h2 id="final-title" className="t-display-l">
          {finalCta.title}
        </h2>
        <p className="t-body-l text-2">{finalCta.body}</p>
        <div className="final-ctas">
          <a className="btn btn-primary" href={waUrl(helloMessage)}>
            <WhatsAppGlyph className="h-5 w-5" />
            {finalCta.primary}
          </a>
          <a className="btn btn-ghost" href={`tel:${site.phone.tel}`}>
            {finalCta.secondary}
          </a>
        </div>
      </div>
    </section>
  );
}

/** The dawn photograph once it exists (docs/IMAGE_PROMPTS.md), otherwise the procedural dawn road. */
function FinalBackdrop() {
  const wide = getMedia("finalRoad");
  const tall = getMedia("finalRoadMobile");
  if (wide) {
    const common = { alt: wide.alt, sizes: "100vw", quality: 70, loading: "lazy" } as const;
    const { props: wideProps } = getImageProps({ ...common, src: wide.src });
    const tallSet = tall ? getImageProps({ ...common, src: tall.src }).props.srcSet : undefined;
    return (
      <picture>
        {tallSet && <source media="(max-aspect-ratio: 4/5)" srcSet={tallSet} sizes="100vw" />}
        <img {...wideProps} alt={wideProps.alt} className="scene" />
      </picture>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="scene" src="/scenes/dawn.svg" alt="" width={1600} height={900} loading="lazy" decoding="async" />;
}

const social = [
  { label: "Instagram", href: site.social.instagram.url, icon: "/social/instagram.svg" },
  { label: "Facebook", href: site.social.facebook.url, icon: "/social/facebook.svg" },
  { label: "Threads", href: site.social.threads.url, icon: "/social/threads-on-dark.svg" },
];

/** Footer (ink). Signature moment 5: the wordmark rises out of the dark and only the G lights. */
export function Footer() {
  return (
    <footer className="footer" data-theme="night" data-enhance="headlight">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h2 className="t-label text-3">{footer.contact}</h2>
            <address>
              {site.address.line1}
              <br />
              {site.address.line2}
            </address>
            <p>
              <a className="footer-link" href={`tel:${site.phone.tel}`}>
                {site.phone.display}
              </a>
            </p>
            <p>
              <a className="footer-link" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
          </div>
          <nav className="footer-col" aria-label={footer.explore}>
            <h2 className="t-label text-3">{footer.explore}</h2>
            <ul>
              {nav.links.map((l) => (
                <li key={l.id}>
                  <a className="footer-link" href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer-col">
            <h2 className="t-label text-3">{footer.follow}</h2>
            <ul className="footer-social">
              {social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener" aria-label={`ZenGcar on ${s.label}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.icon} alt="" width={24} height={24} loading="lazy" decoding="async" />
                  </a>
                </li>
              ))}
            </ul>
            <a className="btn btn-primary btn-sm footer-wa" href={waUrl(helloMessage)}>
              <WhatsAppGlyph className="h-4 w-4" />
              {footer.whatsapp}
            </a>
          </div>
        </div>

        <div className="footer-mark" aria-hidden="true">
          <span className="footer-glow" />
          <Wordmark id="footer-wordmark" className="footer-wordmark" />
        </div>

        <div className="footer-base t-small">
          <p>{footer.copyright}</p>
          <p>{footer.indicative}</p>
        </div>
      </div>
    </footer>
  );
}
