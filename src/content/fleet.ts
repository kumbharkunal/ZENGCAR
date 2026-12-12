import { sources, type Source } from "./sources";

export type Segment = "Hatchback" | "Sedan" | "SUV";
export type Fuel = "CNG" | "Petrol" | "Diesel" | "Electric";

export interface FleetCar {
  id: string;
  make: string;
  model: string;
  segment: Segment;
  /** Only where a source states it. */
  fuel?: Fuel;
  /** Published one-time lease amount (₹). */
  leaseAmount?: number;
  /** The car price ZenGcar stated next to it (₹), if any. */
  statedPrice?: number;
  /** Where the amount came from, shown as a quiet label. */
  amountLabel?: string;
  /** Key into src/content/media.ts: a face-free frame of their own car, from their own reel. */
  image?: string;
  sources: Source[];
}

/**
 * Cars ZenGcar has shown on its own Instagram, newest offers first.
 * Amounts are from their October 2026 offer. Cars without one show "Ask for today's price".
 * zengcar.com lists more models and amounts; none are used because no other source backs them
 * (TODO(client): confirm that list).
 */
export const fleet: FleetCar[] = [
  {
    id: "tata-nexon-cng",
    make: "Tata",
    model: "Nexon CNG",
    segment: "SUV",
    fuel: "CNG",
    leaseAmount: 420_000,
    statedPrice: 1_040_000,
    amountLabel: "October 2026 offer",
    image: "carNexon",
    sources: [sources.octoberOffer, sources.groundPostCollab],
  },
  {
    id: "maruti-grand-vitara-cng",
    make: "Maruti Suzuki",
    model: "Grand Vitara CNG",
    segment: "SUV",
    fuel: "CNG",
    leaseAmount: 570_000,
    statedPrice: 1_300_000,
    amountLabel: "October 2026 offer",
    image: "carGrandVitara",
    sources: [sources.octoberOffer, sources.groundPostCollab, sources.grandVitaraReady],
  },
  {
    id: "hyundai-aura-cng",
    make: "Hyundai",
    model: "Aura CNG",
    segment: "Sedan",
    fuel: "CNG",
    leaseAmount: 370_000,
    amountLabel: "October 2026 offer",
    image: "carAura",
    sources: [sources.octoberOffer, sources.newsCollabAura, sources.groundPostCollab],
  },
  {
    id: "mahindra-scorpio-n",
    make: "Mahindra",
    model: "Scorpio-N",
    segment: "SUV",
    image: "carScorpioN",
    sources: [sources.scorpioNReady],
  },
  {
    id: "mahindra-thar-roxx",
    make: "Mahindra",
    model: "Thar ROXX",
    segment: "SUV",
    sources: [sources.tharRoxx],
  },
  {
    id: "mahindra-scorpio-classic",
    make: "Mahindra",
    model: "Scorpio Classic S11",
    segment: "SUV",
    sources: [sources.scorpioClassic],
  },
  {
    id: "mahindra-bolero",
    make: "Mahindra",
    model: "Bolero",
    segment: "SUV",
    image: "carBolero",
    sources: [sources.bolero],
  },
  {
    id: "tata-nexon-ev",
    make: "Tata",
    model: "Nexon EV",
    segment: "SUV",
    fuel: "Electric",
    sources: [sources.nexonEv],
  },
  {
    id: "mg-hector",
    make: "MG",
    model: "Hector",
    segment: "SUV",
    sources: [sources.mgHector],
  },
];

export const carName = (car: FleetCar) => `${car.make} ${car.model}`;

/** Segments that actually have cars, in a fixed order. No empty filter chips. */
export const segmentsInFleet = (["Hatchback", "Sedan", "SUV"] as const).filter((s) =>
  fleet.some((car) => car.segment === s),
);

/** The worked example used by the offer section and the calculator's default. */
export const featuredCar = fleet[0];
