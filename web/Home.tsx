export function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <Education />
      <Workflow />
      <Skills />
    </>
  );
}
function Hero() {
  return (
    <div className="hero">
      <div>
        <small>Full Stack Engineer</small>
        <h1>
          Bhavishya <em>T.</em>
        </h1>
        <p>
          I build real-time dashboards with React, JavaScript, and TypeScript,
          backed by .NET APIs. I use AI to explore design choices, trace bugs,
          and test how my code handles unexpected inputs.
        </p>
        <div className="actions">
          <a href="#experience">View experience ↓</a>
          <a href="/projects/">
            Projects
            <span className="external" aria-hidden="true" />
          </a>
        </div>
      </div>
      <figure aria-hidden="true">
        <svg viewBox="0 0 520 450" fill="none">
          <defs>
            <pattern
              id="grid"
              width="26"
              height="26"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="13" cy="13" r="1" fill="#bfb09a" />
            </pattern>
            <linearGradient id="sun" x2="0" y2="1">
              <stop stop-color="#ffb367" />
              <stop offset="1" stop-color="#ee5736" />
            </linearGradient>
            <linearGradient id="ink" x2=".8" y2=".6">
              <stop stop-color="#f1693e" />
              <stop offset="1" stop-color="#611538" />
            </linearGradient>
          </defs>
          <rect x="12" y="12" width="496" height="418" fill="url(#grid)" />
          <circle cx="316" cy="166" r="135" fill="url(#sun)" />
          <circle
            cx="316"
            cy="166"
            r="151"
            stroke="#b64728"
            strokeWidth=".65"
          />
          <path d="M8 47h14m-7-7v14M487 390h14m-7-7v14" stroke="#59212b" />
          <g id="waves" stroke="url(#ink)" strokeWidth="1.4">
            {Array.from({ length: 66 }, (_, i) => {
              const t = i / 65;
              return (
                <path
                  key={i}
                  d={`M 8 ${260 + 75 * t} C 120 ${-50 + 480 * t} 147 ${480 - 350 * t} 253 ${247 + 130 * t} S 425 ${80 + 340 * t} 512 ${185 + 120 * t}`}
                />
              );
            })}
          </g>
        </svg>
      </figure>
    </div>
  );
}
function Experience() {
  return (
    <section id="experience">
      <div className="bar">
        <h2>Experience</h2>
        <span className="tag">7+ years</span>
      </div>
      <article className="row">
        <div className="role">
          <span className="tag">Sep 2026 – Present</span>
          <h3>Senior Software Developer</h3>
          <p className="employer">
            State of Arizona · Division of Developmental Disabilities
          </p>
        </div>
        <div className="project">
          <h4>Healthcare encounter processing and reporting</h4>
          <p>
            I build reusable React screens for healthcare teams to process
            encounter records. The screens call C# REST APIs, where I implement
            business rules and connect the application to SQL Server.
          </p>
          <p>
            I migrate SSIS workflows and reporting logic from SQL Server 2016 to
            2022.
          </p>
          <p className="tech">
            React · JavaScript · C# · .NET · SQL Server · SSIS · SSRS
          </p>
        </div>
      </article>
      <article className="row">
        <div className="role">
          <span className="tag">Aug 2025 – Aug 2026</span>
          <h3>Senior Software Engineer</h3>
          <p className="employer">Wells Fargo</p>
        </div>
        <div className="project">
          <h4>Real-time banking dashboard and forecast automation</h4>
          <p>
            I built a React and TypeScript dashboard that helped agents manage
            simultaneous customer chats. Custom hooks handled live updates,
            session timeouts, and sentiment indicators. I paired D3 charts with
            a searchable grid so users could explore individual records, save
            filters, and export data.
          </p>
          <p>
            I built REST endpoints for Java microservices using Spring Boot and
            integrated Apache Kafka to consume and process events.
          </p>
          <p>
            I automated the transfer of customer forecasts from the machine
            learning team to a downstream system. The workflow checked the data
            against multiple services and cleaned the records before Playwright
            submitted them. This reduced the manual work required of production
            support teams.
          </p>
          <p className="tech">
            React · TypeScript · Server-Sent Events · D3.js · AG Grid · Java ·
            Spring Boot · Apache Kafka · Playwright
          </p>
        </div>
      </article>
      <article className="row">
        <div className="role">
          <span className="tag">Jun 2023 – Sep 2023</span>
          <h3>Application Developer</h3>
          <p className="employer">IBM Private Limited</p>
        </div>
        <div className="project">
          <h4>Financial dispute review</h4>
          <p>
            I built a dispute table that let reviewers filter transactions,
            reorder columns, and sort by multiple fields. I wrote custom sorting
            logic for dates, amounts, and status codes and worked on the Node.js
            APIs that supplied the records.
          </p>
          <p>
            I migrated legacy screens to the Next.js App Router. Using Server
            Components and Suspense reduced rendering time by 40% on key
            workflows. I also split code by route so users downloaded only what
            they needed for the first screen.
          </p>
          <p className="tech">
            React · TypeScript · Next.js · Redux Toolkit · AG Grid · Node.js
          </p>
        </div>
      </article>
      <article className="row">
        <div className="role">
          <span className="tag">Jul 2021 – Jun 2023</span>
          <h3>Software Engineer</h3>
          <p className="employer">CGI</p>
        </div>
        <div className="project">
          <h4>Inventory explorer and stock alerts</h4>
          <p>
            I built an inventory dashboard that let operations teams move from a
            D3 chart to individual products across thousands of SKUs. Custom
            grid cells highlighted low stock and reorder thresholds. Server-side
            pagination kept the browser from loading the entire catalog at once.
          </p>
          <p>
            I reduced Node.js API latency by 30% through caching, SQL query
            tuning, and load balancing. I also worked with Java Spring Boot
            teams to agree on request and response formats and integrate their
            services into the React application.
          </p>
          <p className="tech">
            React · JavaScript · D3.js · AG Grid · Node.js · Express · Java
            Spring Boot integration
          </p>
        </div>
      </article>
      <article className="row">
        <div className="role">
          <span className="tag">Jan 2018 – Jul 2021</span>
          <h3>Associate Professional Programmer Analyst</h3>
          <p className="employer">DXC Technology</p>
        </div>
        <div className="project">
          <h4>Content management and web analytics</h4>
          <p>
            I built a content management system so editors could update website
            content without writing code. I created reusable React components
            and responsive layouts for mobile and desktop, and added real-time
            analytics to track how visitors used the site.
          </p>
          <p>
            I reduced page load times by 40% by deferring image downloads until
            visitors needed them. I also fixed WebSocket connection failures and
            refactored Node.js services to improve request handling.
          </p>
          <p className="tech">
            React · JavaScript · Redux · Bootstrap · Node.js · WebSockets
          </p>
        </div>
      </article>
    </section>
  );
}
function Education() {
  return (
    <section id="education" aria-labelledby="education-title">
      <h2 id="education-title">Education</h2>
      <div className="degree">
        <span className="tag">
          Class of <time dateTime="2017">2017</time>
        </span>
        <h3>
          Bachelor of Technology in <em>Computer Science</em>
        </h3>
      </div>
    </section>
  );
}

function Workflow() {
  return (
    <section id="ai">
      <h2>
        How I use <em>AI</em>
      </h2>
      <p>
        I use AI daily to question design choices, turn vague requirements into
        testable rules, and investigate bugs. I review the code and verify the
        behavior before I accept a change.
      </p>
      <div className="skills">
        <div>
          <span className="tag">01 / Planning</span>
          <h3>Grill Me</h3>
          <p>
            I ask AI to interview me about a feature, one decision at a time.
            For a dashboard export, a question like “Should this include the
            current page or every matching record?” can change the API design.
          </p>
        </div>
        <div>
          <span className="tag">02 / Documentation</span>
          <h3>Grill Me With Docs</h3>
          <p>
            I use the same questions with the project docs open. I check the
            answers against the code, then record the terms and decisions we’ve
            settled on so the next developer knows exactly what “export all”
            means.
          </p>
        </div>
        <div>
          <span className="tag">03 / Testing</span>
          <h3>Playwright regression tests</h3>
          <p>
            I use AI to turn user stories into end-to-end test cases. For an
            export, I check empty results and selections across pages. I review
            the expected outcomes, automate each flow in Playwright, and rerun
            it after changes to catch regressions.
          </p>
        </div>
      </div>
      <p className="credit">
        My daily versions of Grill Me and Grill Me With Docs are adapted from{" "}
        <a href="https://github.com/mattpocock/skills">
          Matt Pocock’s skills
          <span className="external" aria-hidden="true" />
        </a>
        .
      </p>
    </section>
  );
}
function Skills() {
  return (
    <section id="skills">
      <h2>
        Technical <em>skills</em>
      </h2>
      <div className="skills">
        <div>
          <h3>Frontend</h3>
          <p>
            I build reusable components and manage state across multiple chat
            sessions.
          </p>
          <p className="tools">
            React · JavaScript · TypeScript · Next.js · Redux Toolkit · Tailwind
            CSS
          </p>
        </div>
        <div>
          <h3>APIs &amp; services</h3>
          <p>
            I build REST APIs in .NET and Java microservices with Spring Boot. I
            use Kafka to consume and process events.
          </p>
          <p className="tools">
            C# · .NET · Java · Spring Boot · Apache Kafka · Node.js · Express
          </p>
        </div>
        <div>
          <h3>Real-time interfaces</h3>
          <p>
            I use custom hooks to manage live updates, session timeouts, and
            notifications.
          </p>
          <p className="tools">Server-Sent Events · WebSockets · Recoil</p>
        </div>
        <div>
          <h3>Data visualization</h3>
          <p>
            I connect interactive charts to searchable tables with sorting,
            grouping, and server-side pagination.
          </p>
          <p className="tools">D3.js · AG Grid · CSV and JSON exports</p>
        </div>
        <div>
          <h3>SQL &amp; reporting</h3>
          <p>
            I tune queries and compare record counts and report output during
            database migrations.
          </p>
          <p className="tools">SQL Server · T-SQL · SSIS · SSRS</p>
        </div>
        <div>
          <h3>Testing &amp; accessibility</h3>
          <p>
            I validate user journeys in Playwright, test components and hooks,
            and check for accessibility issues.
          </p>
          <p className="tools">
            Playwright · Vitest · Jest · React Testing Library · Cypress ·
            axe-core · pa11y
          </p>
        </div>
        <div>
          <h3>Cloud &amp; delivery</h3>
          <p>
            I build serverless APIs and automate code quality checks in delivery
            pipelines.
          </p>
          <p className="tools">
            AWS Lambda · API Gateway · ECS · S3 · Git · Jenkins · ESLint
          </p>
        </div>
        <div>
          <h3>Performance</h3>
          <p>
            I split code by route, defer image loading, and use caching to
            reduce API response times.
          </p>
          <p className="tools">Lazy loading · Memoization · SQL tuning</p>
        </div>
        <div>
          <h3>AI-assisted development</h3>
          <p>
            I turn requirements into small changes and review generated code
            against focused tests.
          </p>
          <p className="tools">
            Requirements analysis · Design review · Regression testing
          </p>
        </div>
      </div>
    </section>
  );
}
