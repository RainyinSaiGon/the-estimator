"use client";

import { useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { Printer } from "lucide-react";

type ScenarioProps = {
  title: string;
  revision?: number;
  scope: { deliverables: string; exclusions: string; dependencies: string; acceptance: string };
  low: number;
  central: number;
  high: number;
  tasks: { label: string; hours: number }[];
};

export function EstimateScenario({title, revision, scope, low, central, high, tasks}: ScenarioProps) {
  const [currency, setCurrency] = useState("USD");
  const [rate, setRate] = useState("");
  const [capacity, setCapacity] = useState("");
  const [printing, setPrinting] = useState(false);
  const formatter = new Intl.NumberFormat("en-US", { style: "currency", currency, currencyDisplay: "code" });
  const money = (hours: number) => formatter.format(hours * Number(rate));
  const validRate = Number(rate) > 0 && Number(rate) <= 1e12;
  const validCapacity = Number(capacity) >= 0.1 && Number(capacity) <= 1e6;
  const days = (hours: number) => Math.ceil(hours / Number(capacity));
  const heading = revision == null ? "Proposed effort plan" : "Committed plan · Revision " + revision;
  const print = () => {
    // Render just this plan, even when several saved revisions are open.
    flushSync(() => setPrinting(true));
    window.addEventListener("afterprint", () => setPrinting(false), { once: true });
    window.print();
  };
  return (
    <section className="scenario" aria-label="Planning scenario">
      <div className="scenario-title">
        <div><h3>Budget & capacity</h3><p>Optional scenario for this view only. The saved effort stays unchanged.</p></div>
        <button type="button" disabled={!!rate && !validRate || !!capacity && !validCapacity} onClick={print}><Printer size={16} aria-hidden />Print / Save PDF</button>
      </div>
      <div className="scenario-inputs">
        <label>Currency<select value={currency} onChange={e => setCurrency(e.target.value)}>
          {["USD","VND","EUR","GBP","AUD","CAD","SGD","JPY","INR"].map(code => <option key={code}>{code}</option>)}
        </select></label>
        <label>Hourly rate<input type="number" min="0" max="1000000000000" step="any" inputMode="decimal" value={rate} placeholder="Enter rate" onChange={e => setRate(e.target.value)} /></label>
        <label>Team hours per day<input type="number" min="0.1" max="1000000" step="any" inputMode="decimal" value={capacity} placeholder="Combined hours" onChange={e => setCapacity(e.target.value)} /></label>
      </div>
      <div className="scenario-results" aria-live="polite">
        {rate && (validRate ? <p>Central cost <strong>{money(central)}</strong> · {money(low)} – {money(high)}</p> : <p>Enter a positive hourly rate up to 1 trillion.</p>)}
        {capacity && (validCapacity ? <p>Capacity needed <strong>{days(central)} working {days(central) === 1 ? "day" : "days"}</strong> · {days(low)}–{days(high)} days, excluding dependency delays.</p> : <p>Enter between 0.1 and 1 million team hours per day.</p>)}
      </div>
      {printing && createPortal(
        <article className="estimate-print">
          <p>The Estimator · {heading}</p>
          <h1>{title}</h1>
          <h2>{central} hours · Planning range {low}–{high} hours</h2>
          <p>{scope.deliverables}</p>
          <table>
            <thead><tr><th>Work package</th><th>Hours</th>{validRate && <th>Cost</th>}</tr></thead>
            <tbody>{tasks.map((t,i) => <tr key={i}><td>{t.label}</td><td>{t.hours}</td>{validRate && <td>{money(t.hours)}</td>}</tr>)}</tbody>
          </table>
          {validRate && <p>Indicative cost at {money(1)} per hour · {money(central)} ({money(low)} – {money(high)})</p>}
          {validCapacity && <p>Allow {days(central)} working {days(central) === 1 ? "day" : "days"} at {capacity} team hours per day, excluding delays.</p>}
          <h2>Acceptance criteria</h2><p>{scope.acceptance}</p>
          <h2>Prerequisites</h2><p>{scope.dependencies}</p>
          {scope.exclusions && <><h2>Excluded work</h2><p>{scope.exclusions}</p></>}
          <footer>Costs and duration are planning scenarios. Confirm availability, dependencies and commercial terms separately.</footer>
        </article>, document.body)}
    </section>
  );
}
