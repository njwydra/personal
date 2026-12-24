import type { ComponentChildren } from "preact";
import { createPen } from "./pen";

function Doodle({ children }: { children: ComponentChildren }) {
  return (
    <svg class="doodle" viewBox="0 0 200 140" aria-hidden="true">
      {children}
    </svg>
  );
}

export function House() {
  const pen = createPen(3, 1.1);
  return (
    <Doodle>
      <path class="accent" d={pen.lines([40, 70], [98, 24], [158, 70])} />
      <path d={pen.lines([52, 62], [52, 126], [146, 126], [146, 62])} />
      <path d={pen.lines([124, 43], [124, 24], [137, 24], [137, 53])} />
      <path d={pen.lines([88, 126], [88, 90], [110, 90], [110, 126])} />
      <path d={pen.circle(105, 109, 1.5)} />
      <path d={pen.box(62, 76, 17, 17) + pen.line(70, 76, 70, 93) + pen.line(62, 84, 79, 84)} />
      <path d={pen.box(120, 76, 17, 17) + pen.line(128, 76, 128, 93) + pen.line(120, 84, 137, 84)} />
      <path d={pen.curve([131, 18], [136, 12], [131, 7], [137, 2])} />
      <path d={pen.circle(22, 92, 12, 15) + pen.line(22, 107, 22, 126) + pen.line(12, 127, 32, 126)} />
    </Doodle>
  );
}

export function Ship() {
  const pen = createPen(8, 1);
  return (
    <Doodle>
      <path d={pen.lines([12, 84], [188, 80], [174, 114], [30, 114], [12, 84])} />
      <path class="accent" d={pen.curve([62, 82], [66, 62], [80, 56], [94, 62], [98, 82])} />
      <path class="accent" d={pen.curve([100, 82], [104, 62], [118, 56], [132, 62], [136, 82])} />
      <path class="accent" d={pen.curve([138, 81], [142, 63], [154, 58], [166, 64], [170, 81])} />
      <path d={pen.lines([24, 83], [24, 46], [52, 46], [52, 83])} />
      <path d={pen.line(20, 46, 57, 45)} />
      <path d={pen.box(29, 53, 6, 6) + pen.box(41, 53, 6, 6)} />
      <path d={pen.lines([30, 45], [30, 28], [40, 28], [40, 45])} />
      <path d={pen.curve([35, 22], [28, 16], [36, 11], [29, 5])} />
      <path d={pen.waves(4, 198, 122)} />
      <path d={pen.waves(26, 176, 133, 3)} />
    </Doodle>
  );
}

export function Hospital() {
  const pen = createPen(5, 1);
  const windows = [48, 68, 122, 142];
  return (
    <Doodle>
      <path d={pen.lines([36, 126], [36, 56], [164, 56], [164, 126], [36, 126])} />
      <path d={pen.lines([80, 56], [80, 18], [120, 18], [120, 56])} />
      <path
        class="accent"
        d={pen.lines(
          [96, 24], [104, 24], [104, 32], [112, 32], [112, 40], [104, 40], [104, 48],
          [96, 48], [96, 40], [88, 40], [88, 32], [96, 32], [96, 24],
        )}
      />
      {windows.map((x) => (
        <path key={x} d={pen.box(x, 67, 11, 13) + pen.box(x, 93, 11, 13)} />
      ))}
      <path d={pen.lines([86, 126], [86, 90], [114, 90], [114, 126]) + pen.line(100, 90, 100, 126)} />
    </Doodle>
  );
}
