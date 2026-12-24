import { useState } from "react";
import { mount } from "../Shell";
const filters = ["All", "Web", "Mobile", "Build tools"] as const;
type Filter = (typeof filters)[number];
type Project = {
  repo: string;
  title: string;
  category: Exclude<Filter, "All">;
  description: string;
  stack: string;
  icon: string;
};
const projects: Project[] = [
  {
    repo: "code-challenges",
    title: "Tennis court reviews",
    category: "Mobile",
    description:
      "Find a court by name or location, browse ratings, and leave a review. Paginated results keep the list manageable on a phone.",
    stack: "React Native · Expo · TypeScript",
    icon: "M8 4H32V36H8ZM8 20H32M12 4V36M28 4V36M12 11H28M12 29H28M20 11V29",
  },
  {
    repo: "kfp",
    title: "Post explorer",
    category: "Web",
    description:
      "Explore posts, authors, and comments. Custom React hooks separate data fetching from the cards and navigation. The repository also includes an Angular starter.",
    stack: "React · JavaScript · Vite",
    icon: "M5 6H35V28H18L10 35V28H5ZM11 13H29M11 20H23",
  },
  {
    repo: "personal-fitness-native",
    title: "Workout history",
    category: "Mobile",
    description:
      "Review past activity by workout type, compare personal records, and track changes over time in a native iOS app.",
    stack: "SwiftUI · HealthKit",
    icon: "M2 21H10L15 9L22 32L27 16L30 21H38",
  },
  {
    repo: "bhavishyatr.github.io",
    title: "This portfolio",
    category: "Web",
    description:
      "A two-page React site with a request-order simulator and Playwright regression tests. Try changing the response order to see why request IDs matter.",
    stack: "React · TypeScript · Vite · Playwright",
    icon: "M13 10L3 20L13 30M27 10L37 20L27 30M24 4L16 36",
  },
  {
    repo: "personal-fitness",
    title: "Mobile build workflow",
    category: "Build tools",
    description:
      "Build configuration for the fitness project. One Expo workflow defines separate production build jobs for Android and iOS.",
    stack: "Expo Application Services · YAML",
    icon: "M5 5H15V15H5ZM10 15V30H24M24 25H35V35H24ZM24 5H35V15H24ZM15 10H24",
  },
];
function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = projects.filter(
    (p) => filter === "All" || p.category === filter,
  );
  return (
    <div className="catalog">
      <small>Public repositories</small>
      <h1>
        GitHub <em>projects</em>
      </h1>
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f}
            aria-pressed={f === filter}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
        <span role="status">
          {shown.length} {shown.length === 1 ? "repository" : "repositories"}
        </span>
      </div>
      <div className="cards">
        {shown.map((p) => (
          <article key={p.repo}>
            <svg
              aria-hidden="true"
              viewBox="0 0 40 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <path d={p.icon} />
            </svg>
            <span className="tag">{p.category}</span>
            <h2>{p.title}</h2>
            <p>{p.description}</p>
            <p className="stack">{p.stack}</p>
            <div>
              <a href={"https://github.com/bhavishyatr/" + p.repo}>
                {p.repo}
                <span className="external" aria-hidden="true" />
              </a>
              {p.repo === "bhavishyatr.github.io" && (
                <a href="/#demo">Try demo →</a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
mount(<Projects />, true);
