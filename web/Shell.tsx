import type { ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
export function mount(page: ReactNode, projects = false) {
  const root = document.getElementById("root")!;
  createRoot(root).render(
    <>
      <header id="top">
        <a className="logo" href="/" aria-label="Bhavishya T. home">
          BT<span>.</span>
        </a>
        <nav aria-label="Main">
          <a href="/#experience">Experience</a>
          <a href="/projects/" aria-current={projects ? "page" : undefined}>
            Projects
          </a>
          <a href="/#education">Education</a>
          <a href="/#ai">AI workflow</a>
          <a href="/#skills">Skills</a>
          <a href="https://github.com/bhavishyatr">
            GitHub
            <span className="external" aria-hidden="true" />
          </a>
        </nav>
      </header>
      <main
        ref={(node) => {
          if (node && location.hash)
            document
              .getElementById(location.hash.slice(1))
              ?.scrollIntoView({ behavior: "instant" });
        }}
      >
        {page}
      </main>
      <footer>
        <a href="https://github.com/bhavishyatr">
          github.com/bhavishyatr
          <span className="external" aria-hidden="true" />
        </a>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>,
  );
}
