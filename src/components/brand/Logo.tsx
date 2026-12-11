import {
  MARK_BLUE,
  MARK_GREY,
  MARK_HEIGHT,
  MARK_ORIGIN,
  MARK_VIEWBOX,
  MARK_WIDTH,
} from "./mark-paths";
import {
  WORDMARK_G,
  WORDMARK_HEIGHT,
  WORDMARK_LETTERS,
  WORDMARK_VIEWBOX,
  WORDMARK_WIDTH,
} from "./wordmark-paths";

/**
 * The ZenGcar mark and wordmark as inline SVG. Colours come from CSS variables
 * (see .logo-day / .logo-night in globals.css), so a parent can switch tint with a transition.
 * Each instance needs its own `id` because SVG gradient ids are page-global.
 */

const WORD_X = 200.9 - MARK_ORIGIN.x;
const WORD_Y = 251.55 - MARK_ORIGIN.y;
const LOCKUP_W = WORD_X + WORDMARK_WIDTH;

function Stops({ vars }: { vars: string[] }) {
  return (
    <>
      {vars.map((v, i) => (
        <stop key={v} offset={vars.length === 1 ? 0 : i / (vars.length - 1)} style={{ stopColor: `var(${v})` }} />
      ))}
    </>
  );
}

function MarkDefs({ id }: { id: string }) {
  return (
    <>
      <linearGradient id={`${id}-grey`} x1="0" y1="1" x2="1" y2="0">
        <Stops vars={["--logo-grey-a", "--logo-grey-b"]} />
      </linearGradient>
      <linearGradient id={`${id}-blue`} x1=".3" y1="1" x2=".7" y2="0">
        <Stops vars={["--logo-blue-a", "--logo-blue-b", "--logo-blue-c"]} />
      </linearGradient>
    </>
  );
}

function GDefs({ id }: { id: string }) {
  return (
    <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
      <Stops vars={["--logo-g-a", "--logo-g-b"]} />
    </linearGradient>
  );
}

function MarkShapes({ id }: { id: string }) {
  return (
    <g className="zg-mark">
      <path className="zg-mark-grey" fill={`url(#${id}-grey)`} fillRule="evenodd" d={MARK_GREY} />
      <path className="zg-mark-blue" fill={`url(#${id}-blue)`} fillRule="evenodd" d={MARK_BLUE} />
    </g>
  );
}

function WordShapes({ id }: { id: string }) {
  return (
    <g className="zg-word">
      <path className="zg-word-letters" fill="var(--logo-word)" d={WORDMARK_LETTERS} />
      <path className="zg-g" fill={`url(#${id}-g)`} d={WORDMARK_G} />
    </g>
  );
}

interface LogoProps {
  id: string;
  className?: string;
  /** Accessible name. Leave out when the logo sits inside a labelled link. */
  title?: string;
}

function a11y(title?: string) {
  return title ? { role: "img" as const, "aria-label": title } : { "aria-hidden": true as const };
}

export function Lockup({ id, className, title }: LogoProps) {
  return (
    <svg
      viewBox={`0 0 ${LOCKUP_W.toFixed(2)} ${MARK_HEIGHT}`}
      className={className}
      focusable="false"
      {...a11y(title)}
    >
      <defs>
        <MarkDefs id={id} />
        <GDefs id={id} />
      </defs>
      <MarkShapes id={id} />
      <g transform={`translate(${WORD_X.toFixed(2)} ${WORD_Y.toFixed(2)})`}>
        <WordShapes id={id} />
      </g>
    </svg>
  );
}

export function Mark({ id, className, title }: LogoProps) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} focusable="false" {...a11y(title)}>
      <defs>
        <MarkDefs id={id} />
      </defs>
      <MarkShapes id={id} />
    </svg>
  );
}

export function Wordmark({ id, className, title }: LogoProps) {
  return (
    <svg viewBox={WORDMARK_VIEWBOX} className={className} focusable="false" {...a11y(title)}>
      <defs>
        <GDefs id={id} />
      </defs>
      <WordShapes id={id} />
    </svg>
  );
}

export const LOGO_RATIO = {
  lockup: LOCKUP_W / MARK_HEIGHT,
  mark: MARK_WIDTH / MARK_HEIGHT,
  wordmark: WORDMARK_WIDTH / WORDMARK_HEIGHT,
};
