import { useEffect, useRef, useState } from "react";
type Phase = "ready" | "loading" | "first" | "done";
export function Demo() {
  const [ordered, setOrdered] = useState(false);
  const [phase, setPhase] = useState<Phase>("ready");
  const [plain, setPlain] = useState("Ready");
  const [safe, setSafe] = useState("Ready");
  const latest = useRef(0);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((id) => clearTimeout(id)), []);
  const busy = phase === "first" || phase === "loading";
  function simulate() {
    setPlain("Loading…");
    setSafe("Loading…");
    setPhase("loading");
    let received = 0;
    function request(label: string, delay: number) {
      const id = ++latest.current;
      return window.setTimeout(() => {
        setPlain(label);
        if (id === latest.current) setSafe(label);
        setPhase(++received === 1 ? "first" : "done");
      }, delay);
    }
    timers.current = [
      request("All items", ordered ? 650 : 2100),
      request("Low stock", ordered ? 2100 : 650),
    ];
  }
  const notes: Record<Phase, string> = {
    ready: "These simulated requests should leave “Low stock” on screen.",
    loading: "Both requests are in progress.",
    first: ordered
      ? "The first response arrived. The protected view waits for the latest selection."
      : "The latest selection arrived first. Both views currently match.",
    done: ordered
      ? "Both views end on “Low stock.” The request ID also prevented a flash of stale results."
      : "The late response overwrote the first view. Checking the request ID kept the latest selection in the second view.",
  };
  return (
    <div className="demo" id="demo">
      <span className="tag">Interactive example · React &amp; TypeScript</span>
      <h3>Handling out-of-order API responses</h3>
      <p>
        You select “All items” and then “Low stock.” By default the second
        request finishes first. Compare a dashboard that displays every response
        with one that checks the latest request ID.
      </p>
      <label style={{ display: "block", marginBottom: 16 }}>
        <input
          type="checkbox"
          checked={ordered}
          disabled={busy}
          onChange={(e) => {
            setOrdered(e.target.checked);
            setPlain("Ready");
            setSafe("Ready");
            setPhase("ready");
          }}
        />{" "}
        Return responses in the order requested
      </label>
      <button id="simulate" disabled={busy} onClick={simulate}>
        {busy
          ? "Running…"
          : phase === "done"
            ? "Run again"
            : "Run simulation →"}
      </button>
      <div aria-live="polite" aria-atomic="true">
        <div className="results">
          <div>
            Without a check<strong id="plain">{plain}</strong>
          </div>
          <div>
            With a request ID<strong id="guarded">{safe}</strong>
          </div>
        </div>
        <p id="explain">{notes[phase]}</p>
      </div>
    </div>
  );
}
