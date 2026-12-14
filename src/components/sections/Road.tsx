import { WhatsAppGlyph } from "@/components/brand/WhatsAppGlyph";
import { road as copy } from "@/content/copy";
import { odometerHTML } from "@/lib/odometer";
import { questionMessage, waUrl } from "@/lib/whatsapp";

function Stone({ year, label }: { year: number; label: string }) {
  return (
    <span className="road-stone" data-year={year} aria-hidden="true">
      <span className="road-stone-cap">{label}</span>
      <span className="road-stone-num">{year}</span>
    </span>
  );
}

/** A small car seen from above, pointing down the road. Static stand-in for the moving one. */
export function TopCar({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 40" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="20" height="36" rx="7" className="tc-body" />
      <path d="M5 26h14l-1.6 5.6a2 2 0 0 1-1.9 1.4H8.5a2 2 0 0 1-1.9-1.4z" className="tc-glass" />
      <path d="M6 12.5h12l-1.4-4.2A2 2 0 0 0 14.7 7H9.3a2 2 0 0 0-1.9 1.3z" className="tc-glass" />
      <rect x="0" y="22" width="3" height="5" rx="1.2" className="tc-body" />
      <rect x="21" y="22" width="3" height="5" rx="1.2" className="tc-body" />
    </svg>
  );
}

/**
 * Signature moment 3, the page's peak: the five-year road. Server HTML is complete: every step,
 * a straight road, all five stones lit and the car parked at Year 5. The "road" enhancer swaps in
 * a winding road that a car drives as you scroll, lighting each stone as it passes.
 */
export function Road() {
  const [choose, pay, home, drive, back] = copy.steps;
  const year = copy.year;

  return (
    <section id="how" className="section road" data-theme="day" data-nav="how" data-enhance="road" aria-labelledby="road-title" tabIndex={-1}>
      <div className="container">
        <header className="road-head">
          <h2 id="road-title" className="t-display-l">
            {copy.title}
          </h2>
          <p className="t-body-l text-2 measure">{copy.intro}</p>
          <a className="link road-skip" href="#calculator">
            {copy.skip}
          </a>
        </header>

        <div className="road-body">
          <ol className="road-steps">
            {[choose, pay, home].map((step, i) => (
              <li key={step.id} className="road-step" data-side={i % 2 ? "right" : "left"}>
                <span className="road-marker road-dot" aria-hidden="true" />
                <div className="road-card">
                  <h3 className="t-title">{step.title}</h3>
                  <p className="text-2">{step.body}</p>
                </div>
              </li>
            ))}

            <li className="road-step road-step--drive" data-side="right">
              <span className="road-marker" aria-hidden="true">
                <Stone year={1} label={year} />
              </span>
              <div className="road-card">
                <h3 className="t-title">{drive.title}</h3>
                <p className="text-2">{drive.body}</p>
                <p className="road-asks-lead">{copy.asksLead}</p>
                <ul className="road-asks" data-fab-hide>
                  {copy.asks.map((ask) => (
                    <li key={ask.label}>
                      <a
                        className="chip"
                        href={waUrl(questionMessage(ask.question))}
                        aria-label={`Ask about ${ask.label.toLowerCase()} on WhatsApp`}
                      >
                        <WhatsAppGlyph className="h-4 w-4" />
                        {ask.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="road-milestones" aria-hidden="true">
                {[2, 3, 4].map((n) => (
                  <span key={n} className="road-marker">
                    <Stone year={n} label={year} />
                  </span>
                ))}
              </div>
              {/* The year counter rides beside the road, level with the car, in the space next to Years 2 to 4. */}
              <div className="road-hud" aria-hidden="true">
                <span className="road-hud-label">{year}</span>
                <span className="odo road-hud-odo" data-value="5" dangerouslySetInnerHTML={{ __html: odometerHTML("5") }} />
                <span className="road-hud-of">of 5</span>
              </div>
            </li>

            <li className="road-step road-step--return" data-side="left">
              <span className="road-marker" aria-hidden="true">
                <Stone year={5} label={year} />
                <TopCar className="road-parked" />
              </span>
              <div className="road-card">
                <h3 className="t-title">{back.title}</h3>
                <p className="text-2">{back.body}</p>
              </div>
            </li>
          </ol>
        </div>

        <div className="road-foot">
          <a className="btn btn-primary" href="#calculator">
            {copy.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
