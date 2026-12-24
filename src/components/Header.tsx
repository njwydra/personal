import { useLocation } from "preact-iso";
import { Name, NameLayout } from "../assets/name";
import { Frame, Underline } from "../sketch/Frame";

const links = [
  { hash: "#work", label: "Work" },
  { hash: "#jobs", label: "Jobs" },
  { hash: "#contact", label: "Contact" },
];

export function Header() {
  const { path } = useLocation();
  const onHome = path === "/";

  return (
    <header>
      <a class="logo" href="/" aria-label="Nick Wydra, home">
        <Name
          componentProps={{
            strokeWidth: 5,
            width: 100,
            height: 30,
          }}
          layout={NameLayout.INLINE}
        />
      </a>
      <nav aria-label="Main">
        <Frame seed={2} />
        {links.map(({ hash, label }, i) => (
          <a
            key={hash}
            href={onHome ? hash : `/${hash}`}
            // Off the home page, let the browser load it so it scrolls to the section.
            onClick={onHome ? undefined : (event) => event.stopPropagation()}
          >
            {label}
            <Underline seed={i + 5} />
          </a>
        ))}
      </nav>
    </header>
  );
}
