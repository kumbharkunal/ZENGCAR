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

  // TODO(client): confirm. Facebook shows this address; zengcar.com shows a different one.
  email: "zengcar50@gmail.com",

  address: {
    // From the Google Maps pin ZenGcar shares. Justdial lists "Opposite Water Works, Azad Nagar".
    // TODO(client): confirm which address is current.
    line1: "Kaimri–Mangali Road, near Detailing Mafia",
    line2: "Patel Nagar, Hisar, Haryana 125001",
    mapsUrl: sources.mapsPin.url,
  },

  // TODO(client): opening hours. Sources disagree (09:00 / 24 hours / Mon–Sat 9–8), so none are shown.
  hours: null as string | null,

  social: {
    instagram: { handle: "@zengcar", url: sources.instagramProfile.url },
    facebook: { url: sources.facebook.url },
    threads: { handle: "@zengcar", url: "https://www.threads.net/@zengcar" },
  },

  rating: {
    // Justdial, from the brief's dossier. TODO(client): re-checked in Phase 1, see CLIENT_CHECKLIST.md.
    value: 4.9,
    count: 66,
    source: sources.justdial,
  },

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
