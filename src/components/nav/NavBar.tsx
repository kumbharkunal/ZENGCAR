"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Lockup } from "@/components/brand/Logo";
import { WhatsAppGlyph } from "@/components/brand/WhatsAppGlyph";
import { nav } from "@/content/copy";
import { site } from "@/content/site";
import { helloMessage, waUrl } from "@/lib/whatsapp";
import { travelTo } from "./travel";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Floating glass pill (docs/PLAN.md section 6).
 * Per-frame state (compact, hidden, tint) is written straight to data attributes, so scrolling
 * never re-renders React. Only the menu and the active link are React state.
 */
export function NavBar() {
  const headerRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const fabRef = useRef<HTMLAnchorElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Compact and hidden states. One passive listener, at most one rAF per frame.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let lastY = window.scrollY;
    let queued = false;
    // Only the reader's own scrolling hides the nav. Trips started from a link, scroll anchoring
    // and other scripted scrolls leave it where it is, so the next link is always in reach.
    let lastInput = -Infinity;
    const SCROLL_KEYS = new Set([" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End"]);
    const onInput = (e: Event) => {
      if (e instanceof KeyboardEvent && !SCROLL_KEYS.has(e.key)) return;
      lastInput = performance.now();
    };
    const update = () => {
      queued = false;
      const y = window.scrollY;
      header.dataset.compact = String(y >= 80);
      if (y < 80) {
        header.dataset.hidden = "false";
        lastY = y;
        return;
      }
      const dy = y - lastY;
      if (Math.abs(dy) > 8) {
        if (dy < 0) header.dataset.hidden = "false";
        else if (y > window.innerHeight * 0.7 && performance.now() - lastInput < 800 && !header.contains(document.activeElement)) {
          header.dataset.hidden = "true";
        }
        lastY = y;
      }
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    };
    const inputs = ["wheel", "touchmove", "keydown"] as const;
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    for (const t of inputs) window.addEventListener(t, onInput, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      for (const t of inputs) window.removeEventListener(t, onInput);
    };
  }, []);

  // Tint from the band under the pill; active link from the section at mid-screen;
  // the WhatsApp button once the hero has gone.
  useEffect(() => {
    const header = headerRef.current;
    const fab = fabRef.current;
    if (!header) return;
    const html = document.documentElement;

    // Bands can overlap (the closing road's fade is a night band inside a dawn section), so keep
    // every band under the pill and let the one latest in the page set the tint.
    const inBand = new Set<HTMLElement>();
    const tintIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) inBand.add(el);
          else inBand.delete(el);
        }
        let pick: HTMLElement | null = null;
        for (const el of inBand) {
          if (!pick || pick.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) pick = el;
        }
        if (!pick) return;
        const tint = pick.dataset.theme ?? "day";
        header.dataset.tint = tint;
        html.dataset.tint = tint;
      },
      { rootMargin: "-36px 0px -94% 0px" },
    );
    document.querySelectorAll<HTMLElement>("main [data-theme], footer[data-theme]").forEach((el) => tintIO.observe(el));

    const activeIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.nav || null);
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    document.querySelectorAll<HTMLElement>("[data-nav]").forEach((el) => activeIO.observe(el));

    // The WhatsApp button shows between the hero and the footer, and steps aside wherever a
    // section shows its own WhatsApp button ([data-fab-hide]), so it never covers that content.
    const seen = new Map<Element, boolean>();
    const fabIO = new IntersectionObserver((entries) => {
      for (const e of entries) seen.set(e.target, e.isIntersecting);
      if (fab) fab.dataset.visible = String(![...seen.values()].some(Boolean));
    });
    document.querySelectorAll("#top, footer, [data-fab-hide]").forEach((el) => fabIO.observe(el));

    return () => {
      tintIO.disconnect();
      activeIO.disconnect();
      fabIO.disconnect();
    };
  }, []);

  // Slide the indicator to the active link. It appears in place the first time (no sweep).
  useEffect(() => {
    const ul = linksRef.current;
    const ind = indicatorRef.current;
    if (!ul || !ind) return;
    const place = () => {
      const a = active ? ul.querySelector<HTMLElement>(`a[href="#${active}"]`) : null;
      if (!a || a.offsetWidth === 0) {
        ind.dataset.visible = "false";
        return;
      }
      const appearing = ind.dataset.visible !== "true";
      if (appearing) ind.style.transition = "none";
      ind.style.setProperty("--l", `${a.offsetLeft}px`);
      ind.style.setProperty("--r", `${ul.clientWidth - a.offsetLeft - a.offsetWidth}px`);
      if (appearing) {
        void ind.offsetWidth;
        ind.style.transition = "";
      }
      ind.dataset.visible = "true";
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(ul);
    return () => ro.disconnect();
  }, [active]);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) buttonRef.current?.focus({ preventScroll: true });
  }, []);

  // The sheet grows out of the pill: start its clip-path exactly on the pill's rect.
  const openSheet = useCallback(() => {
    const pill = pillRef.current?.getBoundingClientRect();
    const sheet = sheetRef.current;
    if (pill && sheet) {
      const s = sheet.getBoundingClientRect();
      sheet.style.setProperty("--from-t", `${Math.max(0, pill.top - s.top)}px`);
      sheet.style.setProperty("--from-l", `${Math.max(0, pill.left - s.left)}px`);
      sheet.style.setProperty("--from-r", `${Math.max(0, s.right - pill.right)}px`);
      sheet.style.setProperty("--from-b", `${Math.max(0, s.bottom - pill.bottom)}px`);
    }
    setOpen(true);
  }, []);

  // While open: lock scroll, make the page inert, keep focus inside, close on Esc.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const behind = document.querySelectorAll<HTMLElement>("main, footer, .skip-link, .wa-fab");
    html.classList.add("menu-open");
    behind.forEach((el) => (el.inert = true));
    window.dispatchEvent(new CustomEvent("zg:scroll-lock", { detail: true }));
    sheetRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const pool = [buttonRef.current, ...(sheetRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])].filter(
        (el): el is HTMLElement => !!el,
      );
      const i = pool.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? pool.length - 1 : i - 1) : i === pool.length - 1 ? 0 : i + 1;
      e.preventDefault();
      pool[next]?.focus();
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) close(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      html.classList.remove("menu-open");
      behind.forEach((el) => (el.inert = false));
      window.dispatchEvent(new CustomEvent("zg:scroll-lock", { detail: false }));
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  // A link in the sheet closes it first, then travels once the page is scrollable again.
  const go = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      e.preventDefault();
      close(false);
      requestAnimationFrame(() => requestAnimationFrame(() => travelTo(id)));
    },
    [close],
  );

  const wa = waUrl(helloMessage);

  return (
    <>
      <header ref={headerRef} className="nav" data-tint="dusk" data-compact="false" data-hidden="false" data-open={open}>
        <div ref={pillRef} className="nav-pill">
          <span className="nav-glass" aria-hidden="true" />
          <a className="nav-home" href="#top" aria-label={nav.home}>
            <Lockup id="nav-logo" className="nav-logo" />
          </a>
          <nav className="nav-desktop" aria-label="Sections">
            <div className="nav-track">
              <span ref={indicatorRef} className="nav-indicator" data-visible="false" aria-hidden="true" />
              <ul ref={linksRef} className="nav-links">
                {nav.links.map((l) => (
                  <li key={l.id}>
                    <a href={l.href} aria-current={active === l.id ? "location" : undefined}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <div className="nav-actions">
            <a className="btn btn-primary btn-sm nav-cta" href="#calculator">
              {nav.cta}
            </a>
            <a className="nav-icon" href={wa} aria-label={nav.whatsapp}>
              <WhatsAppGlyph className="h-[22px] w-[22px]" />
            </a>
            <button
              ref={buttonRef}
              type="button"
              className="nav-icon nav-burger"
              aria-expanded={open}
              aria-controls="nav-sheet"
              aria-label={open ? nav.close : nav.open}
              onClick={() => (open ? close() : openSheet())}
            >
              <span className="burger-line" />
              <span className="burger-line" />
            </button>
          </div>
          <span className="nav-progress" aria-hidden="true" />
        </div>
      </header>

      <div className="nav-dim" data-open={open} aria-hidden="true" onClick={() => close()} />
      <div
        id="nav-sheet"
        ref={sheetRef}
        className="nav-sheet theme-night"
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
      >
        <nav aria-label="Sections">
          <ul className="sheet-links">
            {nav.links.map((l, i) => (
              <li key={l.id} style={{ "--i": i } as React.CSSProperties}>
                <a href={l.href} onClick={(e) => go(e, l.id)} aria-current={active === l.id ? "location" : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="sheet-actions" style={{ "--i": nav.links.length } as React.CSSProperties}>
          <a className="btn btn-primary" href="#calculator" onClick={(e) => go(e, "calculator")}>
            {nav.cta}
          </a>
          <div className="sheet-quick">
            <a className="btn btn-ghost btn-sm" href={`tel:${site.phone.tel}`}>
              {nav.call}
            </a>
            <a className="btn btn-ghost btn-sm" href={wa}>
              <WhatsAppGlyph className="h-5 w-5" />
              {nav.chat}
            </a>
            <a className="btn btn-ghost btn-sm" href={site.address.mapsUrl} target="_blank" rel="noopener">
              {nav.directions}
            </a>
          </div>
        </div>
        <ul className="sheet-social" style={{ "--i": nav.links.length + 1 } as React.CSSProperties}>
          <li>
            <a href={site.social.instagram.url} target="_blank" rel="noopener" aria-label="ZenGcar on Instagram">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/social/instagram.svg" alt="" width={24} height={24} loading="lazy" />
            </a>
          </li>
          <li>
            <a href={site.social.facebook.url} target="_blank" rel="noopener" aria-label="ZenGcar on Facebook">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/social/facebook.svg" alt="" width={24} height={24} loading="lazy" />
            </a>
          </li>
          <li>
            <a href={site.social.threads.url} target="_blank" rel="noopener" aria-label="ZenGcar on Threads">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/social/threads-on-dark.svg" alt="" width={24} height={24} loading="lazy" />
            </a>
          </li>
        </ul>
      </div>

      <a ref={fabRef} className="wa-fab" href={wa} aria-label={nav.whatsapp} data-visible="false" data-menu={open}>
        <WhatsAppGlyph className="h-7 w-7" white />
      </a>
    </>
  );
}
