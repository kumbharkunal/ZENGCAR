import { carName, type FleetCar } from "@/content/fleet";
import { site } from "@/content/site";
import { formatLakh } from "./format";

/** https://wa.me/917404406692?text=… */
export function waUrl(text?: string): string {
  const base = `https://wa.me/${site.phone.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function carQuoteMessage(car: FleetCar): string {
  if (car.leaseAmount) {
    const month = car.amountLabel?.startsWith("October") ? "October" : "recent";
    return `Hi ZenGcar, I'd like the 5-year lease on a ${carName(car)}. Your ${month} offer showed ${formatLakh(car.leaseAmount)}, with 50% back after 5 years. What's the price today?`;
  }
  return `Hi ZenGcar, what's today's 5-year lease price on the ${carName(car)}?`;
}

export function priceQuoteMessage(price: number): string {
  return `Hi ZenGcar, I'm looking at a car priced around ${formatLakh(price)}. How much would the 5-year lease be?`;
}

export function questionMessage(question: string): string {
  return `Hi ZenGcar, a question about the 5-year lease: ${question}`;
}

export const helloMessage = "Hi ZenGcar, I'd like to know more about leasing a new car for 5 years.";
