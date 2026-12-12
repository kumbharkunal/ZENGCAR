import { calc as copy } from "@/content/copy";
import { Calculator } from "./Calculator";

/** Your numbers (night). The panel is the only interactive island in this band. */
export function CalculatorSection() {
  return (
    <section id="calculator" className="section calc" data-theme="night" data-nav="calculator" aria-labelledby="calc-title" tabIndex={-1}>
      <div className="calc-glow" aria-hidden="true" />
      <div className="container">
        <header className="calc-head">
          <h2 id="calc-title" className="t-display-l">
            {copy.title}
          </h2>
          <p className="t-body-l text-2 measure">{copy.intro}</p>
        </header>
        <Calculator />
      </div>
    </section>
  );
}
