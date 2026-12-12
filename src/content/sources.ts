/**
 * Every fact on the page points at one of these sources.
 * Instagram codes come from ZenGcar's own profile (@zengcar), read on 12 Dec 2026.
 * zengcar.com is deliberately absent: it is not treated as a source of truth.
 */

export interface Source {
  label: string;
  url: string;
  /** ISO date we last read it. */
  seen: string;
}

const SEEN = "2026-12-12";
const ig = (code: string) => `https://www.instagram.com/reel/${code}/`;

export const sources = {
  instagramProfile: {
    label: "ZenGcar on Instagram (bio)",
    url: "https://www.instagram.com/zengcar/",
    seen: SEEN,
  },
  halfPlan: {
    label: "Instagram, 18 Nov 2026",
    url: ig("Df3t9_BTzgz"),
    seen: SEEN,
  },
  halfPlanSep: {
    label: "Instagram, 16 Sep 2026",
    url: ig("DdVnWNmzXrp"),
    seen: SEEN,
  },
  octoberOffer: {
    label: "Instagram, October 2026 offer",
    url: ig("DfEtHhWzYKU"),
    seen: SEEN,
  },
  groundPostCollab: {
    label: "GroundPost collab, 29 Oct 2026",
    url: ig("DfFEvmqn7jU"),
    seen: SEEN,
  },
  newsCollabAura: {
    label: "News collab, October 2026",
    url: ig("DfFOpE6SAvD"),
    seen: SEEN,
  },
  decemberOffer: {
    label: "Instagram, 29 Nov 2026",
    url: ig("DgU6V6FzYmk"),
    seen: SEEN,
  },
  decemberOfferRepeat: {
    label: "Instagram, 4 Dec 2026",
    url: ig("Dgg9VDCOf9o"),
    seen: SEEN,
  },
  grandVitaraReady: {
    label: "Instagram, 10 Dec 2026",
    url: ig("DgwiXuNTt25"),
    seen: SEEN,
  },
  scorpioNReady: {
    label: "Instagram, 14 Nov 2026",
    url: ig("Dft90SGzZqp"),
    seen: SEEN,
  },
  bolero: {
    label: "Instagram, 13 Nov 2026",
    url: ig("DfrmctJTmDB"),
    seen: SEEN,
  },
  scorpioClassic: {
    label: "Instagram, 20 Oct 2026",
    url: ig("DetNHWDz70W"),
    seen: SEEN,
  },
  tharRoxx: {
    label: "Instagram, 26 Oct 2026",
    url: ig("De9FIScz-H_"),
    seen: SEEN,
  },
  nexonEv: {
    label: "Instagram, 21 Sep 2026",
    url: ig("DdinGA9zVO9"),
    seen: SEEN,
  },
  mgHector: {
    label: "Instagram, 20 Sep 2026",
    url: ig("Ddgx9YhzMsF"),
    seen: SEEN,
  },
  customerReview: {
    label: "Customer review, 26 Nov 2026",
    url: ig("DgNQVHrTFGi"),
    seen: SEEN,
  },
  repeatCustomer: {
    label: "Repeat customer, Instagram",
    url: ig("DdrLyArTY5w"),
    seen: SEEN,
  },
  delivery9Dec: { label: "Instagram, 9 Dec 2026", url: ig("Dgu6QcBTzgh"), seen: SEEN },
  delivery25Nov: { label: "Instagram, 25 Nov 2026", url: ig("DgKazR8TdzP"), seen: SEEN },
  delivery16Nov: { label: "Instagram, 16 Nov 2026", url: ig("DfymBfRTwD5"), seen: SEEN },
  delivery11Nov: { label: "Instagram, 11 Nov 2026", url: ig("DfmA5-6zRjE"), seen: SEEN },
  delivery9Nov: { label: "Instagram, 9 Nov 2026", url: ig("DfhCv2sTUSG"), seen: SEEN },
  mapsPin: {
    label: "Google Maps pin",
    url: "https://maps.app.goo.gl/rtt5RuJQFyF6D9xv7",
    seen: SEEN,
  },
  /** The same Maps place: category "Leasing service", 4.9 from 65 Google reviews on 12 Dec 2026. */
  googleReviews: {
    label: "Google reviews",
    url: "https://maps.app.goo.gl/rtt5RuJQFyF6D9xv7",
    seen: SEEN,
  },
  threadsProfile: {
    label: "ZenGcar on Threads",
    url: "https://www.threads.net/@zengcar",
    seen: SEEN,
  },
  justdial: {
    label: "Justdial listing",
    url: "https://www.justdial.com/Hissar/Zengcar-Opposite-Water-Works-Azad-Nagar/9999P1662-1662-260804151758-G7I3_BZDET",
    seen: SEEN,
  },
  facebook: {
    label: "ZenGcar on Facebook",
    url: "https://www.facebook.com/profile.php?id=61586363727615",
    seen: SEEN,
  },
} satisfies Record<string, Source>;
