import { MARK_BLUE, MARK_GREY, MARK_HEIGHT, MARK_ORIGIN } from "./mark-paths";
import { WORDMARK_G, WORDMARK_LETTERS, WORDMARK_WIDTH } from "./wordmark-paths";

/**
 * The lockup as a standalone SVG string, for places that cannot use the React component
 * (the Open Graph image). Colours are fixed per tint here, since there is no CSS to read.
 */
const TINTS = {
  night: {
    grey: ["#8a9198", "#d3d8dd"],
    blue: ["#2f6dbb", "#3d8fd0", "#6cc4ea"],
    word: "#eceff3",
    g: ["#6cc4ea", "#1a9ad3"],
  },
  day: {
    grey: ["#3d4045", "#8a8f94"],
    blue: ["#1e4f92", "#2a78b4", "#1a9ad3"],
    word: "#45484d",
    g: ["#1a9ad3", "#1e4f92"],
  },
} as const;

const WORD_X = 200.9 - MARK_ORIGIN.x;
const WORD_Y = 251.55 - MARK_ORIGIN.y;
export const LOCKUP_WIDTH = WORD_X + WORDMARK_WIDTH;
export const LOCKUP_HEIGHT = MARK_HEIGHT;

const stops = (colors: readonly string[]) =>
  colors.map((c, i) => `<stop offset="${colors.length === 1 ? 0 : i / (colors.length - 1)}" stop-color="${c}"/>`).join("");

export function lockupSvg(tint: keyof typeof TINTS = "night"): string {
  const t = TINTS[tint];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LOCKUP_WIDTH.toFixed(2)} ${LOCKUP_HEIGHT}"><defs><linearGradient id="a" x1="0" y1="1" x2="1" y2="0">${stops(t.grey)}</linearGradient><linearGradient id="b" x1=".3" y1="1" x2=".7" y2="0">${stops(t.blue)}</linearGradient><linearGradient id="c" x1="0" y1="0" x2="0" y2="1">${stops(t.g)}</linearGradient></defs><path fill="url(#a)" fill-rule="evenodd" d="${MARK_GREY}"/><path fill="url(#b)" fill-rule="evenodd" d="${MARK_BLUE}"/><g transform="translate(${WORD_X.toFixed(2)} ${WORD_Y.toFixed(2)})"><path fill="${t.word}" d="${WORDMARK_LETTERS}"/><path fill="url(#c)" d="${WORDMARK_G}"/></g></svg>`;
}
