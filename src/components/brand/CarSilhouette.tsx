/**
 * Generic side-view car outlines, drawn in-house (no make or model), facing left.
 * Drawn to real proportions at 1 unit ≈ 4.65 mm: a 4 m compact SUV (1.62 m tall, 2.5 m wheelbase,
 * 16-inch wheels) and a 4 m compact sedan (1.52 m tall). Ground line at y = 388.
 * Used by the offer stage (with a fill) and by car cards that have no photo yet.
 */

export const CAR_VIEWBOX = "0 0 1000 400";
export const CAR_FRONT = 70;
export const CAR_REAR = 930;

const shapes = {
  SUV: {
    body:
      "M92 343C78 343 70 334 70 318L70 262C70 240 74 222 86 212C96 205 112 201 132 199C200 192 270 183 334 176" +
      "C384 140 432 92 478 64C486 59 496 56 508 55C610 50 740 52 826 58C846 60 860 66 872 76C896 100 914 124 924 152" +
      "C929 168 930 184 930 204L930 304C930 328 922 343 902 343L859 343A84 84 0 1 0 699 343L322 343A84 84 0 1 0 162 343Z",
    glass:
      "M376 172C412 140 450 102 488 76C494 72 502 70 512 70C610 66 730 67 812 72C828 73 840 78 850 86" +
      "C868 104 880 122 888 142C890 150 888 156 880 157C720 160 520 166 376 172Z",
    lines:
      "M606 69L600 167L598 340M804 72L796 159M348 178C342 230 340 290 342 340M794 162L792 228" +
      "M140 228C380 222 680 212 904 200M330 318C450 316 580 316 690 318M520 196L552 195M732 190L762 189" +
      "M540 50C640 46 740 47 820 53M372 176C378 164 392 160 402 162L404 180C392 182 380 182 372 176Z",
    lamps: "M80 222C98 214 124 208 150 206L154 218C128 222 102 228 84 234ZM912 150C920 164 926 180 928 196L914 196C912 182 908 168 902 156Z",
    wheels: [242, 779],
    wheelY: 317,
    wheelR: 71,
    rimR: 46,
  },
  Sedan: {
    body:
      "M94 353C79 353 70 344 70 328L70 282C70 260 76 244 90 236C100 230 116 226 136 224C210 216 280 204 340 196" +
      "C392 154 440 100 488 74C498 68 510 64 524 63C600 59 680 60 736 66C754 68 768 74 780 84C812 116 840 150 862 168" +
      "C880 170 904 172 918 176C926 178 930 186 930 198L930 318C930 340 922 353 902 353L843 353A76 76 0 1 0 703 353" +
      "L316 353A76 76 0 1 0 176 353Z",
    glass:
      "M380 190C418 154 454 112 494 86C502 81 512 78 524 78C600 75 676 76 728 80C744 81 756 86 766 94" +
      "C786 114 804 136 818 158C820 164 816 168 808 168C660 174 520 182 380 190Z",
    lines:
      "M616 77L610 179L608 350M354 198C348 250 346 300 348 350M796 170C800 200 798 226 790 244" +
      "M140 246C400 238 680 226 916 210M530 210L562 209M736 204L766 203" +
      "M376 192C382 180 396 176 406 178L408 196C396 198 384 198 376 192Z",
    lamps: "M80 246C98 238 124 232 152 230L156 242C130 246 104 252 84 258ZM914 178L930 182L930 214L916 212Z",
    wheels: [246, 773],
    wheelY: 324,
    wheelR: 64,
    rimR: 40,
  },
} as const;

export type CarShape = keyof typeof shapes;

export function carShape(shape: CarShape) {
  return shapes[shape];
}

/** Hairline outline only. Colours come from currentColor. */
export function CarOutline({ shape, className }: { shape: CarShape; className?: string }) {
  const s = shapes[shape];
  return (
    <svg viewBox={CAR_VIEWBOX} className={className} aria-hidden="true" focusable="false" fill="none">
      <g stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        <path d={s.body} vectorEffect="non-scaling-stroke" />
        <path d={s.glass} opacity=".7" vectorEffect="non-scaling-stroke" />
        <path d={s.lines} opacity=".45" vectorEffect="non-scaling-stroke" />
        <path d={s.lamps} opacity=".7" vectorEffect="non-scaling-stroke" />
        {s.wheels.map((x) => (
          <g key={x}>
            <circle cx={x} cy={s.wheelY} r={s.wheelR} vectorEffect="non-scaling-stroke" />
            <circle cx={x} cy={s.wheelY} r={s.rimR} opacity=".6" vectorEffect="non-scaling-stroke" />
          </g>
        ))}
      </g>
    </svg>
  );
}
