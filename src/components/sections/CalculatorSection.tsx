import Image from "next/image";
import { calc as copy } from "@/content/copy";
import { getMedia } from "@/content/media";
import { Calculator } from "./Calculator";

/** Your numbers (night). The panel is the only interactive island in this band. */
export function CalculatorSection() {
  // The dusk interior (docs/IMAGE_PROMPTS.md) sits dimmed behind the panel once it exists.
  const interior = getMedia("interiorDusk");
  return (
    <section id="calculator" className="section calc" data-theme="night" data-nav="calculator" aria-labelledby="calc-title" tabIndex={-1}>
      <div className="calc-glow" aria-hidden="true">
        {interior && <Image className="calc-photo" src={interior.src} alt="" sizes="100vw" quality={55} loading="lazy" />}
      </div>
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
