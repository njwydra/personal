import { ButtonLink } from "../components/SketchLink";

export function NotFound() {
  return (
    <section class="not-found">
      <h1>404: Not Found</h1>
      <p>It's gone :(</p>
      <ButtonLink href="/" seed={6}>
        Back home
      </ButtonLink>
    </section>
  );
}
