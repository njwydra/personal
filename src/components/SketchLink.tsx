import type { ComponentChildren } from "preact";
import { Frame } from "../sketch/Frame";

type LinkProps = {
  href: string;
  seed: number;
  children: ComponentChildren;
};

export function ButtonLink({ href, seed, children }: LinkProps) {
  return (
    <a class="button" href={href}>
      <Frame seed={seed} />
      <span>{children}</span>
    </a>
  );
}
