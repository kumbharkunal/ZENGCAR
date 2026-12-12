import { Enhancers } from "@/components/motion/Enhancers";
import { NavBar } from "@/components/nav/NavBar";
import { CalculatorSection } from "@/components/sections/CalculatorSection";
import { Cars } from "@/components/sections/Cars";
import { FinalCta, Footer } from "@/components/sections/Closing";
import { Compare } from "@/components/sections/Compare";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Offer } from "@/components/sections/Offer";
import { Road } from "@/components/sections/Road";
import { Deliveries, Faq, Proof } from "@/components/sections/Trust";
import { Visit } from "@/components/sections/Visit";

/** Mist veil between bands: blue-hour gradients instead of hard cuts. */
function Sky({ from }: { from: "dusk-day" | "day-night" | "night-dawn" }) {
  return <div className={`sky sky--${from}`} aria-hidden="true" />;
}

/**
 * One drive at blue hour: dusk (arrive), day (understand), night (choose), dawn (trust and start),
 * night again for the footer. Every section is server-rendered and complete without JavaScript.
 */
export default function Home() {
  return (
    <>
      <Intro />
      <NavBar />
      <div className="lane-rail" aria-hidden="true">
        <div className="lane-rail-fill" />
      </div>
      <main id="main">
        <Hero />
        <Sky from="dusk-day" />
        <Offer />
        <Road />
        <Compare />
        <Sky from="day-night" />
        <CalculatorSection />
        <Cars />
        <Sky from="night-dawn" />
        <Deliveries />
        <Proof />
        <Faq />
        <Visit />
        <FinalCta />
      </main>
      <Footer />
      <Enhancers />
    </>
  );
}
