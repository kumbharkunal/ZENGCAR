import { WA_PHONE, WA_RING, WA_VIEWBOX } from "./whatsapp-paths";

/** The official WhatsApp glyph (theSVG). Green everywhere; white only on the green FAB. */
export function WhatsAppGlyph({ className, white = false }: { className?: string; white?: boolean }) {
  const fill = white ? "#ffffff" : "#25d366";
  return (
    <svg viewBox={WA_VIEWBOX} className={className} aria-hidden="true" focusable="false">
      <path fill={fill} d={WA_RING} />
      <path fill={fill} d={WA_PHONE} />
    </svg>
  );
}
