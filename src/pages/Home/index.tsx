import { ButtonLink } from "../../components/SketchLink";
import { jobs, topics } from "../../content";
import { Rule } from "../../sketch/Frame";
import { createPen } from "../../sketch/pen";
import "./style.css";

export function Home() {
  return (
    <div class="home">
      <section class="intro">
        <h1>Hi, I'm Nick.</h1>
        <p>I'm a full-stack software engineer. So far I've mostly worked on software for:</p>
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
          <section class="row" id={id} key={id}>
            <h2>{title}</h2>
            <div>
              {projects.map(({ title, where, summary, details, tools }, i) => (
                <details key={title}>
                  <summary>
                    <h3>{title}</h3>
                    <p>{summary}</p>
                    <Arrow seed={i + 1} />
                  </summary>
                  <div class="more">
                    {details.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <p class="quiet">
                      {where}
                      <br />
                      {tools}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </section>

      <Rule seed={4} />

      <section class="row" id="jobs">
        <h2>Jobs</h2>
        <ol>
          {jobs.map(({ company, role, dates }) => (
            <li key={company}>
              <h3>{company}</h3>
              <p>{role}</p>
              <p class="quiet">{dates}</p>
            </li>
          ))}
        </ol>
      </section>

      <Rule seed={7} />

      <section class="row" id="contact">
        <h2>Contact</h2>
        <div>
          <ButtonLink href="https://github.com/njwydra" seed={9}>
            GitHub
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}

function Arrow({ seed }: { seed: number }) {
  const pen = createPen(seed + 70, 0.8);

  return (
    <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d={pen.lines([4, 8], [12, 17], [20, 8])} />
    </svg>
  );
}
