/**
 * Page copy. Every claim here traces to src/content/sources.ts through the content files;
 * nothing is invented. Rules (docs/DESIGN_DOCTRINE.md W1–W7): buttons are a verb and an object,
 * no em dashes, no exclamation marks, no hype words. Unknown terms become an invitation to ask
 * on WhatsApp, never a guess.
 */

export const meta = {
  title: "ZenGcar · New cars on a 5-year lease in Hisar",
  description:
    "Pay once, drive a brand-new car for five years, return it and get 50% of what you paid back. ZenGcar, Patel Nagar, Hisar.",
  ogTitle: "Brand-new cars on a five-year lease in Hisar",
};

export const nav = {
  links: [
    { href: "#how", id: "how", label: "How it works" },
    { href: "#calculator", id: "calculator", label: "Calculator" },
    { href: "#cars", id: "cars", label: "Cars" },
    { href: "#reviews", id: "reviews", label: "Reviews" },
    { href: "#visit", id: "visit", label: "Visit" },
  ],
  cta: "Get my quote",
  home: "ZenGcar home",
  open: "Open menu",
  close: "Close menu",
  whatsapp: "Chat with ZenGcar on WhatsApp",
  call: "Call",
  chat: "WhatsApp",
  directions: "Directions",
};

const leadStart = "Pay once. Drive it for five years, return it, and";
const leadStrong = "get 50% of what you paid back.";

export const hero = {
  title: "Brand-new cars on a five-year lease in Hisar",
  /** The same title, broken where it reads best. Three lines at 390px (doctrine T2). */
  titleLines: ["Brand-new cars", "on a five-year", "lease in Hisar"],
  lead: `${leadStart} ${leadStrong}`,
  /** The lead in two parts, so the page can pick out the part that carries the offer. */
  leadStart,
  leadStrong,
  primary: "Get my quote",
  secondary: "See how it works",
  whatsapp: "Chat on WhatsApp",
  proof: "Rated 4.9 from 65 Google reviews",
};

/** The worked example: their own October 2026 Nexon CNG offer. */
export const offer = {
  title: "Drive More. Worry Less.",
  intro: "We worked through our October offer on a Tata Nexon CNG, from the car's price to what five years cost you.",
  steps: [
    { key: "price", label: "A new Tata Nexon CNG", stage: "The car's price", note: "The price we quoted with the offer." },
    { key: "pay", label: "You pay once", stage: "Paid up front", note: "One payment covers all five years." },
    { key: "back", label: "Half your payment comes back", stage: "Back after five years", note: "Return the car and you get 50% of your payment back." },
    { key: "net", label: "The other half is your cost", stage: "Your cost for five years", note: "About 20% of the car's price." },
  ],
  cta: "See your numbers",
  source: "October 2026 offer.",
  legendPrice: "The car's price",
  legendNet: "Your cost",
  legendBack: "Comes back after five years",
};

export const road = {
  title: "Five years, start to finish",
  intro: "From choosing the car to getting half your payment back.",
  skip: "Skip to your numbers",
  steps: [
    { id: "choose", year: 0, title: "Choose your car", body: "We lease brand-new cars in every segment. Tell us the model you want." },
    { id: "pay", year: 0, title: "Pay once", body: "One payment covers all five years." },
    { id: "home", year: 0, title: "Drive it home", body: "Collect your new car from our lot in Patel Nagar, Hisar." },
    { id: "drive", year: 1, title: "Drive it for five years", body: "It's your car for the whole term. Ask us what comes with it." },
    { id: "return", year: 5, title: "Return it, get 50% back", body: "Hand the car back after five years and you get 50% of what you paid." },
  ],
  asksLead: "Ask us about",
  asks: [
    { label: "Insurance", question: "Is insurance included for the five years?" },
    { label: "Servicing", question: "Who looks after servicing during the lease?" },
    { label: "Kilometre limit", question: "Is there a kilometre limit?" },
    { label: "Documents", question: "What documents do I need?" },
  ],
  cta: "Get my quote",
  year: "Year",
};

export const compare = {
  title: "Buying, or leasing with ZenGcar",
  intro: "Two ways into a new car, side by side.",
  buy: "Buying",
  lease: "Leasing with ZenGcar",
  rows: [
    { topic: "Up front", buy: "The full price, or a down payment and a loan.", lease: "One payment at the start." },
    { topic: "After five years", buy: "You keep a five-year-old car and whatever it's worth.", lease: "You return it and get 50% of your payment back." },
    { topic: "Choice", buy: "Any car you can pay for or finance.", lease: "Brand-new cars in every segment." },
  ],
  cta: "Ask about your car",
};

export const calc = {
  title: "Your numbers",
  intro: "Pick a car from our recent offers, or enter a price.",
  modes: { car: "Pick a car", price: "Enter a price" },
  carLabel: "Car",
  priceLabel: "Car price",
  priceHelp: "For example 8,70,000 or 8.7 lakh.",
  rule: "Here we use our stated rule of 50% of the car's price. Recent offers came in lower.",
  pay: "You pay once",
  back: "Back after five years",
  net: "Your cost for five years",
  month: "Works out to about",
  perMonth: "a month",
  monthNote: "We show a monthly figure for comparison. It leaves out fuel, insurance and what your money could earn elsewhere.",
  shareOf: "of the car's price",
  askTitle: "Ask for today's price",
  askBody: "We haven't posted an amount for this car yet. Message us and we'll send today's.",
  cta: "Get this quote on WhatsApp",
  askCta: "Ask for today's price",
  tooHigh: "For cars above ₹50 lakh, ask us.",
  tooLow: "The calculator starts at ₹5 lakh.",
  invalid: "Enter a price in rupees, like 8,70,000 or 8.7 lakh.",
  /** The car's price as ZenGcar stated it next to the offer amount. */
  statedPrice: (offer: string, price: string) => `Car price in the ${offer}: ${price}.`,
  decemberOffer: "₹21,000 off cars in stock this December.",
  decemberNote: "The amounts below are from October, so ask us for today's figure.",
};

export const cars = {
  title: "Ready to lease",
  intro: "Cars from our recent posts. Ask for today's price on any of them.",
  all: "All",
  payOnce: "once",
  onCar: (price: string) => `on a ${price} car`,
  back: "back after 5 years",
  askPrice: "Ask for today's price",
  enquire: "Ask about this car",
  prev: "Previous cars",
  next: "Next cars",
  filter: "Filter cars by type",
  more: "Looking for another model?",
  moreCta: "Ask us on WhatsApp",
};

export const deliveries = {
  title: "Recent handovers",
  intro: "Handovers from our Instagram, newest first. Tap one to watch its reel.",
  watch: "Watch on Instagram",
  follow: "Follow @zengcar",
  photoCaption: "New cars on our lot, from our reel of 29 Nov 2026",
};

export const proof = {
  title: "Rated 4.9 on Google and Justdial",
  checked: "Ratings as of 12 December 2026.",
  google: "Read the Google reviews",
  justdial: "See the Justdial ratings",
  reels: "Watch customer reviews on Instagram",
  reviewLink: "A customer review, 26 Nov 2026",
  repeatLink: "A repeat customer with 5+ cars in 4–5 months",
  photoCaption: "Our office on Kaimri–Mangali Road",
};

export const faq = {
  title: "Questions people ask first",
  ask: "Ask on WhatsApp",
  unknown: "We'll walk you through it on WhatsApp.",
};

export const visit = {
  title: "Visit us in Patel Nagar",
  hours: "Message us to fix a time.",
  callLabel: "Call",
  whatsapp: "Chat on WhatsApp",
  directions: "Get directions",
  mapLabel: "Map: ZenGcar on Kaimri–Mangali Road, near Detailing Mafia, Patel Nagar, Hisar",
  mapCredit: "Map data © OpenStreetMap contributors",
  pin: "ZenGcar",
  flyover: "Hisar Bypass flyover",
};

export const finalCta = {
  title: "Tell us which car you want",
  body: "Send us the model on WhatsApp and we'll share today's amount.",
  primary: "Chat on WhatsApp",
  secondary: "Call us",
};

export const footer = {
  indicative: "Figures are indicative. Final terms from ZenGcar.",
  follow: "Follow ZenGcar",
  explore: "On this page",
  contact: "Contact",
  whatsapp: "Chat on WhatsApp",
  copyright: "© 2026 ZenGcar, Hisar",
};
