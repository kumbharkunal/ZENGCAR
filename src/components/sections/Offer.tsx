import { CAR_FRONT, CAR_REAR, CAR_VIEWBOX, carShape } from "@/components/brand/CarSilhouette";
import { offer as copy } from "@/content/copy";
import { featuredCar } from "@/content/fleet";
import { halfBackPlan } from "@/content/plans";
import { indicativeNote, site } from "@/content/site";
import { quoteForCar } from "@/lib/calc";
import { formatINR, formatPercent } from "@/lib/format";
import { odometerHTML } from "@/lib/odometer";

/**
 * Signature moment 2: the offer in one glance. Their own October 2026 Nexon CNG offer, worked
 * through. Every number is in the step text; the stage beside it is a picture of the same numbers
 * (hidden from screen readers). Without JS the stage shows the finished state.
 */
export function Offer() {
  const car = featuredCar;
  const quote = quoteForCar(car, halfBackPlan);
  const price = car.statedPrice;
  if (!quote || !price) return null;

  const values: Record<string, string> = {
    price: formatINR(price),
    pay: formatINR(quote.payNow),
    back: formatINR(quote.refund),
    net: formatINR(quote.net),
  };
  const notes: Record<string, string> = {
    net: `About ${formatPercent(quote.net / price)} of the car's price.`,
  };
  const len = CAR_REAR - CAR_FRONT;
  const payW = (len * quote.payNow) / price;
  const netW = (len * quote.net) / price;
  const suv = carShape("SUV");
  const last = copy.steps[copy.steps.length - 1];

  return (
    <section id="offer" className="section offer" data-theme="day" data-nav="how" data-enhance="offer" aria-labelledby="offer-title">
      <div className="container">
        <header className="offer-head">
          <h2 id="offer-title" className="t-display-l">
            {copy.title}
          </h2>
          <p lang="hi" className="hindi offer-hindi">
            {site.hindi.offer}
          </p>
          <p className="t-body-l text-2 measure">{copy.intro}</p>
        </header>

        <div className="offer-body">
          <div className="offer-stage" aria-hidden="true">
            <div className="offer-readout">
              <p className="offer-stage-label t-label">{last.label}</p>
              <span
                className="odo t-figure offer-odo"
                data-value={values.net}
                dangerouslySetInnerHTML={{ __html: odometerHTML(values.net) }}
              />
            </div>
            <svg className="offer-car" viewBox={CAR_VIEWBOX} focusable="false">
              <defs>
                <clipPath id="offer-body">
                  <path d={suv.body} />
                </clipPath>
                <pattern id="offer-hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect width="14" height="14" style={{ fill: "var(--bg)" }} />
                  <rect width="5" height="14" className="hatch-line" />
                </pattern>
              </defs>
              <g clipPath="url(#offer-body)">
                <rect className="fill-pay" x={CAR_FRONT} y="40" width={payW} height="330" />
                <rect className="fill-back" x={CAR_FRONT + netW} y="40" width={payW - netW} height="330" fill="url(#offer-hatch)" />
              </g>
              <g className="offer-outline" fill="none" strokeLinejoin="round" strokeLinecap="round">
                <path d={suv.body} vectorEffect="non-scaling-stroke" />
                <path d={suv.glass} opacity=".6" vectorEffect="non-scaling-stroke" />
                <path d={suv.lines} opacity=".4" vectorEffect="non-scaling-stroke" />
                <path d={suv.lamps} opacity=".6" vectorEffect="non-scaling-stroke" />
                {suv.wheels.map((x) => (
                  <g key={x}>
                    <circle cx={x} cy={suv.wheelY} r={suv.wheelR} className="offer-wheel" vectorEffect="non-scaling-stroke" />
                    <circle cx={x} cy={suv.wheelY} r={suv.rimR} opacity=".55" vectorEffect="non-scaling-stroke" />
                  </g>
                ))}
              </g>
            </svg>
            <div className="offer-legend">
              <span>
                <i className="sw sw-price" />
                {copy.legendPrice}
              </span>
              <span>
                <i className="sw sw-net" />
                {copy.legendNet}
              </span>
              <span className="offer-legend-back">
                <i className="sw sw-back" />
                {copy.legendBack}
              </span>
            </div>
          </div>

          <ol className="offer-steps">
            {copy.steps.map((step) => (
              <li
                key={step.key}
                className="offer-step"
                data-step={step.key}
                data-value={values[step.key]}
                data-label={step.label}
              >
                <p className="t-label text-2 offer-step-label">{step.label}</p>
                <p className="t-figure offer-step-figure">{values[step.key]}</p>
                <p className="text-2 offer-step-note">{notes[step.key] ?? step.note}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="offer-foot">
          <p className="t-small text-3">
            {copy.source} {indicativeNote}
          </p>
          <a className="btn btn-primary" href="#calculator">
            {copy.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
