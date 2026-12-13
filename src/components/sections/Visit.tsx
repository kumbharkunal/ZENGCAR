import Image from "next/image";
import {
  MAP_FLYOVER_LABEL,
  MAP_MAJOR,
  MAP_MINOR,
  MAP_PIN,
  MAP_PRIMARY,
  MAP_RAIL,
  MAP_ROUTE,
  MAP_VIEWBOX,
} from "@/components/brand/map-paths";
import { WhatsAppGlyph } from "@/components/brand/WhatsAppGlyph";
import { proof, visit as copy } from "@/content/copy";
import { getMedia } from "@/content/media";
import { site } from "@/content/site";
import { helloMessage, waUrl } from "@/lib/whatsapp";

/** Streets around the pin, traced from OpenStreetMap; the lane line ends here as the route in. */
function MapSketch() {
  const fly = MAP_FLYOVER_LABEL;
  return (
    <svg className="map-svg" viewBox={MAP_VIEWBOX} role="img" aria-label={copy.mapLabel} focusable="false">
      <defs>
        {/* The route draws itself in once (the "route" enhancer); without it, it is simply there. */}
        <mask id="map-route-mask" maskUnits="userSpaceOnUse">
          <path d={MAP_ROUTE} className="map-route-reveal" pathLength={1} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </mask>
      </defs>
      <rect width="100%" height="100%" className="map-bg" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={MAP_MINOR} className="map-minor" />
        <path d={MAP_MAJOR} className="map-major-case" />
        <path d={MAP_PRIMARY} className="map-primary-case" />
        <path d={MAP_MAJOR} className="map-major" />
        <path d={MAP_PRIMARY} className="map-primary" />
        <path d={MAP_RAIL} className="map-rail" />
        <path d={MAP_ROUTE} className="map-route" vectorEffect="non-scaling-stroke" mask="url(#map-route-mask)" />
      </g>
      {fly && (
        <text className="map-label" x={fly.x} y={fly.y - 22} textAnchor="middle" transform={`rotate(${fly.angle} ${fly.x} ${fly.y})`}>
          {copy.flyover}
        </text>
      )}
      <g className="map-pin" transform={`translate(${MAP_PIN.x} ${MAP_PIN.y})`}>
        <circle r="30" className="map-pin-halo" />
        <path d="M0 0c-11-15-18-24-18-33a18 18 0 0 1 36 0c0 9-7 18-18 33z" className="map-pin-body" />
        <circle cy="-33" r="7" className="map-pin-dot" />
        <g transform="translate(28 -44)">
          <rect width="128" height="40" rx="20" className="map-pin-tag" />
          <text x="64" y="27" textAnchor="middle" className="map-pin-text">
            {copy.pin}
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Visit us (dawn): the address from their Maps pin, no hours until confirmed. */
export function Visit() {
  const photo = getMedia("shopfront");
  return (
    <section id="visit" className="section visit" data-theme="dawn" data-nav="visit" data-enhance="route" aria-labelledby="visit-title" tabIndex={-1}>
      <div className="container visit-grid">
        <figure className="visit-map">
          <div className="map-frame">
            <MapSketch />
          </div>
          <figcaption className="t-small text-3">{copy.mapCredit}</figcaption>
        </figure>
        <div className="visit-info">
          <h2 id="visit-title" className="t-display-l">
            {copy.title}
          </h2>
          <address className="t-body-l visit-address">
            {site.address.line1}
            <br />
            {site.address.line2}
          </address>
          <p className="text-2">{copy.hours}</p>
          <p className="visit-phone">
            <a className="link" href={`tel:${site.phone.tel}`}>
              {site.phone.display}
            </a>
          </p>
          <div className="visit-actions" data-fab-hide>
            <a className="btn btn-primary" href={site.address.mapsUrl} target="_blank" rel="noopener">
              {copy.directions}
            </a>
            <a className="btn btn-ghost" href={waUrl(helloMessage)}>
              <WhatsAppGlyph className="h-5 w-5" />
              {copy.whatsapp}
            </a>
            <a className="btn btn-ghost" href={`tel:${site.phone.tel}`}>
              {copy.call}
            </a>
          </div>
          {photo && (
            <figure className="visit-photo">
              <Image src={photo.src} alt={photo.alt} placeholder="blur" sizes="(min-width: 64rem) 480px, 100vw" quality={70} />
              <figcaption className="t-small text-3">{proof.photoCaption}</figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}
