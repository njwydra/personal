import { ButtonLink, TextLink } from "../../components/SketchLink";
import { jobs, topics } from "../../content";
import { Rule } from "../../sketch/Frame";
import { createPen } from "../../sketch/pen";
import "./style.css";

export function Home() {
  return (
    <div class="home">
      <section class="intro">
        <h1>Hi, I'm Nick.</h1>
        <p>
          I'm a full-stack software engineer. I like figuring out why something is slow, and I'm
          picky about how the front end looks. So far I've mostly worked on software for:
        </p>
      </section>

      <nav class="street" aria-label="Work by topic">
        {topics.map(({ id, title, Doodle }) => (
          <a key={id} href={`#${id}`}>
            <Doodle />
            <span>{title}</span>
          </a>
        ))}
      </nav>
      <Rule seed={1} />

      <section id="work" aria-label="Work">
        {topics.map(({ id, title, projects }) => (
          <section class="topic" id={id} key={id}>
            <h2>{title}</h2>
            {projects.map(({ title, where, text, tools, Doodle }) => (
              <article key={title}>
                <Doodle />
                <div>
                  <h3>{title}</h3>
                  <p class="quiet">{where}</p>
                  {text.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <p class="quiet">{tools}</p>
                </div>
              </article>
            ))}
          </section>
        ))}
        <p class="also">
          I've also helped a couple of small shops get set up on Shopify, including{" "}
          <TextLink href="https://frankyguitar.com" seed={14}>
            Franky Guitar
          </TextLink>
          .
        </p>
      </section>

      <Rule seed={4} />

      <section id="jobs">
        <h2>Jobs</h2>
        <ol class="jobs">
          {jobs.map(({ company, dates, role, text }, i) => (
            <li key={company}>
              <Dot seed={i + 1} />
              <h3>{company}</h3>
              <p class="quiet">{dates}</p>
              <p>{role}</p>
              {text && <p>{text}</p>}
            </li>
          ))}
        </ol>
      </section>

      <Rule seed={7} />

      <section id="contact">
        <h2>Contact</h2>
        <p>You can find me on GitHub.</p>
        <ButtonLink href="https://github.com/njwydra" seed={9}>
          github.com/njwydra
        </ButtonLink>
        <p class="quiet">P.S. The font is my actual handwriting.</p>
      </section>
    </div>
  );
}

function Dot({ seed }: { seed: number }) {
  const pen = createPen(seed + 70, 0.8);

  return (
    <svg class="dot" viewBox="0 0 24 24" aria-hidden="true">
      <path d={pen.circle(12, 12, 8)} />
      <path class="accent" d={pen.curve([8, 13], [11, 8], [12, 15], [15, 10], [15, 14])} />
    </svg>
  );
}
