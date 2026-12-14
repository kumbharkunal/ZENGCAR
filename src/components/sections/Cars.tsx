import { calc, cars as copy } from "@/content/copy";
import { fleet, segmentsInFleet } from "@/content/fleet";
import { getMedia } from "@/content/media";
import { halfBackPlan } from "@/content/plans";
import { indicativeNote } from "@/content/site";
import { quoteForCar } from "@/lib/calc";
import { formatLakh } from "@/lib/format";
import { carQuoteMessage, questionMessage, waUrl } from "@/lib/whatsapp";
import { CarRow, type CarCard } from "./CarRow";

/** Ready to lease (night): cars from ZenGcar's own recent posts, with their published amounts. */
export function Cars() {
  const cards: CarCard[] = fleet.map((car) => {
    const media = getMedia(car.image);
    const quote = quoteForCar(car, halfBackPlan);
    return {
      id: car.id,
      make: car.make,
      model: car.model,
      segment: car.segment,
      fuel: car.fuel,
      pay: quote ? formatLakh(quote.payNow) : undefined,
      price: quote && car.statedPrice ? formatLakh(car.statedPrice) : undefined,
      back: quote ? formatLakh(quote.refund) : undefined,
      label: car.amountLabel,
      image: media ? { src: media.src, alt: media.alt } : null,
      wa: waUrl(carQuoteMessage(car)),
    };
  });

  return (
    <section id="cars" className="section cars" data-theme="night" data-nav="cars" aria-labelledby="cars-title" tabIndex={-1}>
      <div className="container">
        <header className="cars-head">
          <h2 id="cars-title" className="t-display-l">
            {copy.title}
          </h2>
          <p className="t-body-l text-2 measure">{copy.intro}</p>
          <p className="cars-dec t-small" data-offer="dec-2026">
            <strong>{calc.decemberOffer}</strong> {calc.decemberNote}
          </p>
        </header>
      </div>
      <CarRow
        cards={cards}
        segments={[...segmentsInFleet]}
        note={indicativeNote}
        more={{ title: copy.more, cta: copy.moreCta, wa: waUrl(questionMessage("Can you lease a model that isn't on your site?")) }}
      />
    </section>
  );
}
