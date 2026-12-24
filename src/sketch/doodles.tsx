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

export function Stopwatch() {
  const pen = createPen(12, 1.1);
  return (
    <Doodle>
      <path d={pen.circle(112, 78, 46)} />
      <path d={pen.box(105, 16, 14, 11) + pen.line(112, 27, 112, 32)} />
      <path d={pen.line(146, 42, 153, 35)} />
      <path d={pen.line(112, 40, 112, 46) + pen.line(150, 78, 144, 78) + pen.line(112, 116, 112, 110) + pen.line(74, 78, 80, 78)} />
      <path class="accent" d={pen.line(112, 78, 131, 57)} />
      <path class="accent" d={pen.circle(112, 78, 2.5)} />
      <path d={pen.line(20, 58, 54, 58) + pen.line(8, 78, 50, 78) + pen.line(24, 98, 54, 98)} />
    </Doodle>
  );
}

export function SignedNotice() {
  const pen = createPen(21, 1);
  return (
    <Doodle>
      <path d={pen.lines([48, 10], [116, 10], [136, 30], [136, 130], [48, 130], [48, 10])} />
      <path d={pen.lines([116, 10], [116, 30], [136, 30])} />
      <path d={pen.line(62, 32, 100, 32)} />
      <path d={pen.line(62, 48, 122, 48) + pen.line(62, 61, 118, 61) + pen.line(62, 74, 122, 74)} />
      <path d={pen.line(62, 114, 122, 114)} />
      <path class="accent" d={pen.curve([64, 110], [72, 92], [75, 110], [83, 97], [86, 109], [94, 101], [98, 109], [118, 104])} />
      <path d={pen.lines([121, 103], [125, 91], [166, 48], [174, 56], [132, 99], [121, 103])} />
      <path d={pen.line(158, 56, 166, 64)} />
    </Doodle>
  );
}

export function NotebookToApp() {
  const pen = createPen(31, 1);
  return (
    <Doodle>
      <path d={pen.box(12, 28, 58, 84)} />
      {[40, 56, 72, 88, 102].map((y) => (
        <path key={y} d={pen.curve([17, y], [8, y - 4], [6, y + 2], [14, y + 3])} />
      ))}
      <path d={pen.line(26, 46, 60, 46) + pen.line(26, 58, 52, 58)} />
      <path d={pen.curve([26, 98], [36, 84], [44, 92], [60, 72])} />
      <path class="accent" d={pen.curve([78, 68], [90, 60], [104, 68]) + pen.lines([96, 59], [105, 69], [94, 74])} />
      <path d={pen.box(114, 28, 78, 74)} />
      <path d={pen.line(114, 42, 192, 42)} />
      <path d={pen.circle(121, 35, 1.6) + pen.circle(129, 35, 1.6) + pen.circle(137, 35, 1.6)} />
      <path d={pen.box(122, 52, 24, 10) + pen.box(122, 70, 24, 10)} />
      <path class="accent" d={pen.curve([154, 90], [163, 72], [172, 80], [184, 54])} />
    </Doodle>
  );
}

export function GradeChart() {
  const pen = createPen(44, 1);
  return (
    <Doodle>
      <path d={pen.lines([34, 12], [34, 122], [188, 122])} />
      {["A", "B", "C", "D", "E"].map((grade, i) => (
        <g key={grade}>
          <text x="13" y={117 - i * 22}>{grade}</text>
          {i > 0 && <path class="faint" d={pen.line(38, 122 - i * 22, 186, 122 - i * 22)} />}
        </g>
      ))}
      <path class="accent" d={pen.curve([38, 34], [58, 42], [78, 38], [98, 58], [114, 62])} />
      <path class="accent" d={pen.line(121, 66, 129, 70) + pen.line(137, 74, 145, 79) + pen.line(153, 84, 161, 89)} />
      <path class="accent" d={pen.circle(172, 96, 5)} />
    </Doodle>
  );
}

export function PuzzlePieces() {
  const pen = createPen(52, 1);
  return (
    <Doodle>
      <path
        d={
          pen.lines([18, 38], [78, 38], [78, 58]) +
          pen.curve([78, 58], [88, 54], [95, 65], [88, 76], [78, 72]) +
          pen.lines([78, 72], [78, 98], [18, 98], [18, 38])
        }
      />
      <path
        class="accent"
        d={
          pen.lines([112, 30], [176, 30], [176, 90], [112, 90], [112, 68]) +
          pen.curve([112, 68], [122, 72], [129, 60], [122, 50], [112, 53]) +
          pen.line(112, 53, 112, 30)
        }
      />
      <path d={pen.line(96, 104, 108, 98) + pen.line(98, 114, 112, 112)} />
      <path d={pen.line(92, 34, 98, 24) + pen.line(102, 38, 106, 26)} />
    </Doodle>
  );
}

export function Schedule() {
  const pen = createPen(63, 1);
  return (
    <Doodle>
      <path d={pen.box(28, 24, 146, 102) + pen.line(28, 46, 174, 46)} />
      <path d={pen.line(58, 14, 58, 32) + pen.line(144, 14, 144, 32)} />
      <path class="faint" d={[57, 86, 115, 144].map((x) => pen.line(x, 46, x, 126)).join("")} />
      <path class="faint" d={pen.line(28, 73, 174, 73) + pen.line(28, 100, 174, 100)} />
      <path class="accent" d={pen.line(34, 60, 80, 60) + pen.line(92, 86, 166, 86) + pen.line(34, 113, 108, 113)} />
      <path d={pen.circle(130, 113, 10, 9)} />
    </Doodle>
  );
}
