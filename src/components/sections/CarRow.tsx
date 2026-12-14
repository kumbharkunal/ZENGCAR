"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { CarOutline } from "@/components/brand/CarSilhouette";
import { WhatsAppGlyph } from "@/components/brand/WhatsAppGlyph";
import { cars as copy } from "@/content/copy";

export interface CarCard {
  id: string;
  make: string;
  model: string;
  segment: "Hatchback" | "Sedan" | "SUV";
  fuel?: string;
  pay?: string;
  /** The car's price as stated with the offer, when there is one. */
  price?: string;
  back?: string;
  label?: string;
  image: { src: StaticImageData; alt: string } | null;
  wa: string;
}

interface Props {
  cards: CarCard[];
  segments: string[];
  note: string;
  more: { title: string; cta: string; wa: string };
}

/** One native scroll-snap row at every width: chips filter, paddles on desktop, lane-line progress. */
export function CarRow({ cards, segments, note, more }: Props) {
  const listRef = useRef<HTMLUListElement>(null);
  const [seg, setSeg] = useState("All");
  const [edges, setEdges] = useState({ start: true, end: false });
  const [filtered, setFiltered] = useState(false);
  const shown = seg === "All" ? cards : cards.filter((c) => c.segment === seg);

  const measure = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft >= max - 4 });
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        measure();
      });
    };
    measure();
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, [measure, seg]);

  const page = (dir: 1 | -1) => {
    const el = listRef.current;
    const card = el?.querySelector<HTMLElement>(".car-card");
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.offsetWidth + 16) * Math.max(1, Math.floor(el.clientWidth / card.offsetWidth) - 1), behavior: reduce ? "auto" : "smooth" });
  };

  const choose = (s: string) => {
    if (s === seg) return;
    setSeg(s);
    setFiltered(true);
    listRef.current?.scrollTo({ left: 0 });
  };

  return (
    <div className="cars-row" data-fab-hide>
      <div className="container cars-controls">
        <div className="cars-chips" role="group" aria-label={copy.filter}>
          {["All", ...segments].map((s) => (
            <button key={s} type="button" className="chip" aria-pressed={seg === s} onClick={() => choose(s)}>
              {s === "All" ? copy.all : s}
            </button>
          ))}
        </div>
        <div className="cars-paddles">
          <button type="button" className="paddle" aria-label={copy.prev} disabled={edges.start} onClick={() => page(-1)}>
            <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
              <path d="M12 5l-5 5 5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" className="paddle" aria-label={copy.next} disabled={edges.end} onClick={() => page(1)}>
            <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
              <path d="M8 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <ul ref={listRef} key={seg} className="cars-list" data-filtered={filtered || undefined} aria-label={copy.title}>
        {shown.map((c, i) => (
          <li key={c.id} className="car-card" style={{ "--i": i } as React.CSSProperties}>
            <div className="car-media">
              {c.image ? (
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  placeholder="blur"
                  sizes="(min-width: 64rem) 340px, 78vw"
                  quality={70}
                />
              ) : (
                <div className="car-sil">
                  <CarOutline shape={c.segment === "Sedan" ? "Sedan" : "SUV"} className="car-sil-svg" />
                </div>
              )}
            </div>
            <div className="car-info">
              <h3 className="car-name">
                <span className="car-make t-small">{c.make}</span>
                <span className="t-title">{c.model}</span>
              </h3>
              <ul className="car-tags t-small" aria-label="Type">
                <li>{c.segment}</li>
                {c.fuel && <li>{c.fuel}</li>}
              </ul>
              {c.pay ? (
                <div className="car-price">
                  <p>
                    <span className="car-pay t-num">{c.pay}</span> <span className="text-2">{copy.payOnce}</span>
                  </p>
                  {c.price && <p className="text-2 t-small">{copy.onCar(c.price)}</p>}
                  <p className="text-2 t-small">
                    <span className="t-num">{c.back}</span> {copy.back}
                  </p>
                  <p className="t-small text-3 car-label">
                    {c.label}. {note}
                  </p>
                </div>
              ) : (
                <p className="car-ask text-2">{copy.askPrice}</p>
              )}
              <a className="btn btn-ghost btn-sm car-cta" href={c.wa}>
                <WhatsAppGlyph className="h-4 w-4" />
                {copy.enquire}
              </a>
            </div>
          </li>
        ))}
        <li className="car-card car-card--more">
          <p className="t-display-m">{more.title}</p>
          <a className="btn btn-primary" href={more.wa}>
            <WhatsAppGlyph className="h-5 w-5" />
            {more.cta}
          </a>
        </li>
      </ul>

      <div className="container">
        <div className="cars-progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
