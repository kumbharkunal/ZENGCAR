import { sources } from "./sources";

/**
 * Business facts. Anything marked TODO(client) is unconfirmed and listed in CLIENT_CHECKLIST.md.
 * On the page, unknowns become an invitation to ask on WhatsApp, never a guess.
 */
export const site = {
  name: "ZenGcar",
  url: "https://zengcar.vercel.app",
  city: "Hisar",
  region: "Haryana",

  phone: {
    display: "+91 74044 06692",
    tel: "+917404406692",
    whatsapp: "917404406692",
    // TODO(client): confirm. Collab captions also show 98125 51555 and zengcar.com shows +91 94666 96692.
  },

  // Confirmed on Facebook (About) on 12 Dec 2026. zengcar.com shows concierge@ and support@zengcar.com.
  // TODO(client): confirm which address they read.
  email: "zengcar50@gmail.com",

  address: {
    // From the Google Maps pin ZenGcar shares; their Threads and reel end cards agree
    // ("Kaimari Road, near Detailing Mafia, Vinayak Nagar, Patel Nagar"). Justdial lists
    // "Opposite Water Works, Azad Nagar". TODO(client): confirm which address is current.
    line1: "Kaimri–Mangali Road, near Detailing Mafia",
    line2: "Patel Nagar, Hisar, Haryana 125001",
    mapsUrl: sources.mapsPin.url,
  },

  /** The Google Maps place for that pin, read on 12 Dec 2026. Used for the stylised map only. */
  geo: { lat: 29.1305754, lng: 75.7199159 },

  // TODO(client): opening hours. Google and Justdial say "Opens 9 AM" with no closing time;
  // zengcar.com says Mon–Sat 9–8. None are shown until ZenGcar confirms.
  hours: null as string | null,

  social: {
    instagram: { handle: "@zengcar", url: sources.instagramProfile.url },
    facebook: { url: sources.facebook.url },
    threads: { handle: "@zengcar", url: sources.threadsProfile.url },
  },

  /** Both read on 12 Dec 2026. Shown with their platform and a link, never as one merged figure. */
  ratings: [
    { platform: "Google", value: 4.9, count: 65, noun: "reviews", source: sources.googleReviews },
    { platform: "Justdial", value: 4.9, count: 66, noun: "ratings", source: sources.justdial },
  ],

  taglines: {
    /** Their poster line, quoted verbatim. */
    poster: "Drive More. Worry Less.",
    /** Their Instagram bio, quoted verbatim. */
    bio: "Drive today, Return tomorrow",
  },

  /** Verbatim from the banner on their lot (reel DgU6V6FzYmk). */
  hindi: {
    hero: "अब कार खरीदें नहीं, स्मार्ट तरीके से चलाएं।",
    offer: "आज चलाएं, 5 साल बाद पाएं अपनी रकम का हिस्सा वापस",
  },
} as const;

export const indicativeNote = "Indicative. Final terms from ZenGcar.";
