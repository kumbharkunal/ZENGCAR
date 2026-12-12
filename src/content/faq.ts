import { fleet } from "./fleet";
import { sources, type Source } from "./sources";
import { formatLakh } from "@/lib/format";

export interface FaqItem {
  id: string;
  question: string;
  /** null: not published yet. The page invites the visitor to ask on WhatsApp instead. */
  answer: string | null;
  /** The WhatsApp question, prefilled when the visitor asks. */
  ask: string;
  sources: Source[];
  todo?: string;
}

const amount = (id: string) => {
  const car = fleet.find((c) => c.id === id);
  return car?.leaseAmount ? formatLakh(car.leaseAmount) : "";
};

export const faqItems: FaqItem[] = [
  {
    id: "pay",
    question: "What do I pay, and when?",
    answer: `One payment at the start covers all five years. In our October 2026 offer that was ${amount("hyundai-aura-cng")} for a Hyundai Aura CNG, ${amount("tata-nexon-cng")} for a Tata Nexon CNG and ${amount("maruti-grand-vitara-cng")} for a Maruti Suzuki Grand Vitara CNG.`,
    ask: "What would I pay today for the car I want?",
    sources: [sources.halfPlan, sources.octoberOffer, sources.groundPostCollab],
  },
  {
    id: "after",
    question: "What happens after five years?",
    answer: "You return the car and 50% of what you paid comes back to you. On the ₹4.20 lakh Nexon CNG offer, that's ₹2.10 lakh.",
    ask: "What happens at the end of the five years?",
    sources: [sources.halfPlan, sources.instagramProfile],
    todo: "TODO(client): can a customer keep or buy the car instead? When is the refund paid?",
  },
  {
    id: "rc",
    question: "Whose name is the car registered in?",
    answer: null,
    ask: "Whose name is the car registered in during the lease?",
    sources: [],
    todo: "TODO(client): RC holder.",
  },
  {
    id: "insurance",
    question: "Is insurance included?",
    answer: "Our October offer on the Hyundai Aura CNG came with five years of insurance. Ask us what comes with your car.",
    ask: "Is insurance included with the car I want?",
    sources: [sources.newsCollabAura],
    todo: "TODO(client): insurance on other cars, and its type.",
  },
  {
    id: "servicing",
    question: "Who looks after servicing?",
    answer: null,
    ask: "Who looks after servicing during the lease?",
    sources: [],
    todo: "TODO(client): servicing and maintenance.",
  },
  {
    id: "km",
    question: "Is there a kilometre limit?",
    answer: null,
    ask: "Is there a kilometre limit on the lease?",
    sources: [],
    todo: "TODO(client): kilometre limits.",
  },
  {
    id: "documents",
    question: "What documents do I need?",
    answer: null,
    ask: "What documents do I need to lease a car?",
    sources: [],
    todo: "TODO(client): documents.",
  },
  {
    id: "early",
    question: "Can I end the lease early?",
    answer: null,
    ask: "What happens if I want to end the lease early?",
    sources: [],
    todo: "TODO(client): early exit and its effect on the refund.",
  },
  {
    id: "cars",
    question: "Which cars can I lease?",
    answer: "Brand-new cars in every segment. The cars above are from our recent posts; ask us about any other model.",
    ask: "Can you quote a model that isn't on the site?",
    sources: [sources.halfPlan],
  },
];
