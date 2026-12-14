import type { StaticImageData } from "next/image";
import { generated } from "./media.generated";
import { sources, type Source } from "./sources";

/**
 * Every image on the page, with its alt text and where it came from.
 * - mood: AI-generated (docs/IMAGE_PROMPTS.md). Never shows ZenGcar's cars, people or premises.
 * - client: a frame from ZenGcar's own reel, cropped so no face shows (docs/ASSET_SOURCES.md).
 *   TODO(client): confirm we may use these frames, or send originals (CLIENT_CHECKLIST.md).
 */
export type MediaKind = "mood" | "client";

interface MediaMeta {
  alt: string;
  kind: MediaKind;
  source?: Source;
}

const meta = {
  heroDesktop: { alt: "A car with its headlights on, on a misty country road at blue hour", kind: "mood" },
  heroMobile: { alt: "A car with its headlights on, on a misty country road at blue hour", kind: "mood" },
  interiorDusk: { alt: "", kind: "mood" },
  finalRoad: { alt: "A quiet country road at first light", kind: "mood" },
  finalRoadMobile: { alt: "A quiet country road at first light", kind: "mood" },

  carNexon: { alt: "White Tata Nexon on the ZenGcar lot in Hisar", kind: "client", source: sources.groundPostCollab },
  carAura: { alt: "White Hyundai on the ZenGcar lot in Hisar", kind: "client", source: sources.groundPostCollab },
  carGrandVitara: { alt: "White Maruti Suzuki Grand Vitara on the ZenGcar lot", kind: "client", source: sources.grandVitaraReady },
  carScorpioN: { alt: "Black Mahindra Scorpio-N on the ZenGcar lot", kind: "client", source: sources.scorpioNReady },
  carBolero: { alt: "White Mahindra Bolero on the ZenGcar lot", kind: "client", source: sources.bolero },
  shopfront: { alt: "The ZenGcar office on Kaimri–Mangali Road, Hisar", kind: "client", source: sources.groundPostCollab },
  lotRow: { alt: "A row of new SUVs on the ZenGcar lot", kind: "client", source: sources.decemberOffer },
  lotBanner: { alt: "New cars in front of the ZenGcar banner on their lot", kind: "client", source: sources.decemberOffer },
  lotMahindra: { alt: "Two new white SUVs in front of the ZenGcar banner", kind: "client", source: sources.decemberOffer },
} satisfies Record<string, MediaMeta>;

export type MediaKey = keyof typeof meta;

export interface Media extends MediaMeta {
  src: StaticImageData;
}

/** The image for a key, or null while its raw file is missing (the section shows its placeholder). */
export function getMedia(key: MediaKey | string | undefined): Media | null {
  if (!key || !(key in meta)) return null;
  const src = generated[key];
  return src ? { src, ...(meta[key as MediaKey] as MediaMeta) } : null;
}
