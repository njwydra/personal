import { createPen, type Point } from "./pen";

/** A hand-drawn box that stretches to fit whatever it's placed in. */
export function Frame({ seed }: { seed: number }) {
  const pen = createPen(seed, [0.7, 3]);
  const again = createPen(seed + 50, [0.8, 2.6]);

  return (
    <svg class="frame" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path class="hatch" d={hatch(seed)} />
      <path d={pen.box(1, 3, 98, 94)} />
      <path class="second-stroke" d={again.box(1.4, 4, 97.6, 93)} />
    </svg>
  );
}

function hatch(seed: number) {
  const pen = createPen(seed + 100, [0.6, 2]);
  const points: Point[] = [];
  for (let x = 3; x <= 92; x += 4) {
    points.push([x, 90], [x + 6, 10]);
  }
  return pen.curve(...points);
}

export function Rule({ seed }: { seed: number }) {
  const pen = createPen(seed, [4, 2.5]);
  const points: Point[] = Array.from({ length: 13 }, (_, i) => [i * 83, 6]);

  return (
    <svg class="rule" viewBox="0 0 1000 12" preserveAspectRatio="none" aria-hidden="true">
      <path d={pen.curve(...points)} />
    </svg>
  );
}

export function Underline({ seed }: { seed: number }) {
  const pen = createPen(seed, [1, 1.5]);

  return (
    <svg class="underline" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
      <path d={pen.curve([1, 5], [25, 4], [50, 5], [75, 4], [99, 4])} />
    </svg>
  );
}
