"use client";

import { useEffect, useId, useRef, useState } from "react";
import { WhatsAppGlyph } from "@/components/brand/WhatsAppGlyph";
import { calc as copy } from "@/content/copy";
import { carName, featuredCar, fleet } from "@/content/fleet";
import { halfBackPlan } from "@/content/plans";
import { indicativeNote } from "@/content/site";
import { PRICE_MAX, PRICE_MIN, PRICE_STEP, clampPrice, quoteForCar, quoteForPrice } from "@/lib/calc";
import { formatGrouped, formatINR, formatLakh, formatPercent } from "@/lib/format";
import { odometerHTML, setOdometer } from "@/lib/odometer";
import { parsePrice } from "@/lib/parse";
import { carQuoteMessage, priceQuoteMessage, waUrl } from "@/lib/whatsapp";

type Mode = "car" | "price";
const DEFAULT_PRICE = 1_000_000;
const withAmount = fleet.filter((c) => c.leaseAmount);
const withoutAmount = fleet.filter((c) => !c.leaseAmount);

/** "8.7" or "12" on their own mean lakh: nobody prices a car at ₹12. */
function readPrice(raw: string): number | null {
  const plain = raw.replace(/[₹,\s]/g, "");
  if (/^\d+(\.\d+)?$/.test(plain) && Number(plain) < 1000) return Math.round(Number(plain) * 100_000);
  return parsePrice(raw);
}

/** Odometer figure. React renders it once; later values roll in place (src/lib/odometer.ts). */
function Figure({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [initial] = useState(() => ({ value, html: odometerHTML(value) }));
  useEffect(() => {
    if (ref.current) setOdometer(ref.current, value, window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, [value]);
  return (
    <span ref={ref} className={`odo ${className ?? ""}`} data-value={initial.value} dangerouslySetInnerHTML={{ __html: initial.html }} />
  );
}

export function Calculator() {
  const uid = useId();
  const [mode, setMode] = useState<Mode>("car");
  const [carId, setCarId] = useState(featuredCar.id);
  const [price, setPrice] = useState(DEFAULT_PRICE);
  const [text, setText] = useState(formatGrouped(DEFAULT_PRICE));
  const [invalid, setInvalid] = useState(false);
  const [showInvalid, setShowInvalid] = useState(false);
  const [clamped, setClamped] = useState<"low" | "high" | null>(null);
  const [announce, setAnnounce] = useState("");
  const touched = useRef(false);

  const car = fleet.find((c) => c.id === carId) ?? featuredCar;
  const quote = mode === "car" ? quoteForCar(car, halfBackPlan) : quoteForPrice(price, halfBackPlan);
  const asking = mode === "car" && !quote;
  const message = mode === "car" ? carQuoteMessage(car) : priceQuoteMessage(price);
  const share = quote?.netShareOfPrice ? `About ${formatPercent(quote.netShareOfPrice)} ${copy.shareOf}` : null;
  const basis = mode === "car" ? (car.amountLabel ? `${car.amountLabel}. ${indicativeNote}` : indicativeNote) : `${copy.rule} ${indicativeNote}`;
  const fill = ((price - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;

  // Results are announced once the visitor has changed something, never on page load.
  const summary = quote
    ? `${copy.pay} ${formatINR(quote.payNow)}. ${copy.back} ${formatINR(quote.refund)}. ${copy.net} ${formatINR(quote.net)}.`
    : `${copy.askTitle} on the ${carName(car)}.`;
  useEffect(() => {
    if (!touched.current) return;
    const t = window.setTimeout(() => setAnnounce(summary), 450);
    return () => window.clearTimeout(t);
  }, [summary]);

  const touch = () => {
    touched.current = true;
  };

  const onText = (raw: string) => {
    touch();
    setText(raw);
    const parsed = readPrice(raw);
    if (parsed == null) {
      setInvalid(raw.trim().length > 0);
      return;
    }
    setInvalid(false);
    setShowInvalid(false);
    if (parsed < PRICE_MIN) return; // still typing; settled on blur
    const c = clampPrice(parsed);
    setPrice(c.value);
    setClamped(c.clamped);
  };

  const onBlur = () => {
    if (invalid) {
      setShowInvalid(true);
      return;
    }
    const parsed = readPrice(text);
    if (parsed != null) {
      const c = clampPrice(parsed);
      setPrice(c.value);
      setClamped(c.clamped);
      setText(formatGrouped(c.value));
    }
  };

  const onSlide = (v: number) => {
    touch();
    setPrice(v);
    setText(formatGrouped(v));
    setClamped(null);
    setInvalid(false);
    setShowInvalid(false);
  };

  return (
    <div className="calc-panel">
      <div className="calc-inputs">
        <fieldset className="seg">
          <legend className="sr-only">How to work out your numbers</legend>
          {(["car", "price"] as const).map((m) => (
            <label key={m} className="seg-option">
              <input
                type="radio"
                name={`${uid}-mode`}
                value={m}
                checked={mode === m}
                onChange={() => {
                  touch();
                  setMode(m);
                }}
              />
              <span>{copy.modes[m]}</span>
            </label>
          ))}
        </fieldset>

        {mode === "car" ? (
          <div className="field">
            <label className="t-label field-label" htmlFor={`${uid}-car`}>
              {copy.carLabel}
            </label>
            <div className="select">
              <select
                id={`${uid}-car`}
                value={carId}
                onChange={(e) => {
                  touch();
                  setCarId(e.target.value);
                }}
              >
                <optgroup label="From our October 2026 offer">
                  {withAmount.map((c) => (
                    <option key={c.id} value={c.id}>
                      {carName(c)}
                    </option>
                  ))}
                </optgroup>
                <optgroup label={copy.askTitle}>
                  {withoutAmount.map((c) => (
                    <option key={c.id} value={c.id}>
                      {carName(c)}
                    </option>
                  ))}
                </optgroup>
              </select>
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            {car.statedPrice ? (
              <p className="field-help">{copy.statedPrice(car.amountLabel ?? "offer", formatLakh(car.statedPrice))}</p>
            ) : null}
          </div>
        ) : (
          <div className="field">
            <label className="t-label field-label" htmlFor={`${uid}-price`}>
              {copy.priceLabel}
            </label>
            <div className="price-input" data-invalid={showInvalid || undefined}>
              <span aria-hidden="true">₹</span>
              <input
                id={`${uid}-price`}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                spellCheck={false}
                value={text}
                onChange={(e) => onText(e.target.value)}
                onBlur={onBlur}
                aria-invalid={showInvalid || undefined}
                aria-describedby={`${uid}-help${showInvalid ? ` ${uid}-err` : ""}${clamped ? ` ${uid}-note` : ""}`}
              />
            </div>
            <input
              className="lane-range"
              type="range"
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={PRICE_STEP}
              value={price}
              onChange={(e) => onSlide(Number(e.target.value))}
              aria-label={`${copy.priceLabel}, slider`}
              aria-valuetext={formatLakh(price)}
              style={{ "--fill": `${fill}%` } as React.CSSProperties}
            />
            <div className="range-scale t-small text-3" aria-hidden="true">
              <span>{formatLakh(PRICE_MIN)}</span>
              <span>{formatLakh(PRICE_MAX)}</span>
            </div>
            <p id={`${uid}-help`} className="field-help">
              {copy.priceHelp}
            </p>
            {showInvalid && (
              <p id={`${uid}-err`} className="field-error">
                {copy.invalid}
              </p>
            )}
            {clamped && (
              <p id={`${uid}-note`} className="field-note">
                {clamped === "high" ? copy.tooHigh : copy.tooLow}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="calc-results" data-fab-hide>
        {quote ? (
          <div className="calc-figures">
            <div className="calc-main">
              <p className="t-label text-2">{copy.pay}</p>
              <Figure value={formatINR(quote.payNow)} className="t-figure calc-big" />
            </div>
            {/* The payment as one bar: the half that comes back and the half that is your cost,
                each over its figure below (the offer section's key: hatched and solid). */}
            <div className="calc-split" aria-hidden="true">
              <span className="calc-split-back" style={{ flexGrow: quote.refund }} />
              <span className="calc-split-cost" style={{ flexGrow: quote.net }} />
            </div>
            <dl className="calc-pair">
              <div>
                <dt className="t-label text-2">{copy.back}</dt>
                <dd>
                  <Figure value={formatINR(quote.refund)} className="calc-mid" />
                </dd>
              </div>
              <div>
                <dt className="t-label text-2">{copy.net}</dt>
                <dd>
                  <Figure value={formatINR(quote.net)} className="calc-mid" />
                </dd>
                {share && <dd className="t-small text-3 calc-share">{share}</dd>}
              </div>
            </dl>
            <p className="calc-month">
              <span className="text-2">{copy.month}</span> <Figure value={formatINR(quote.perMonth)} className="calc-small" />{" "}
              <span className="text-2">{copy.perMonth}</span>
            </p>
            <p className="t-small text-3">{copy.monthNote}</p>
          </div>
        ) : (
          <div className="calc-ask">
            <p className="t-display-m">{copy.askTitle}</p>
            <p className="text-2">{copy.askBody}</p>
          </div>
        )}
        <a className="btn btn-primary calc-cta" href={waUrl(message)}>
          <WhatsAppGlyph className="h-5 w-5" />
          {asking ? copy.askCta : copy.cta}
        </a>
        <p className="t-small text-3 calc-basis">{basis}</p>
      </div>

      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </div>
  );
}
