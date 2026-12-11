"use client";

import { Activity, Database, Monitor, Play, Server } from "lucide-react";
import { useEffect, useState } from "react";

const stages = [
  { name: "Browser", tech: "Next.js · React", icon: Monitor, detail: "The interface sends a request and renders the response." },
  { name: "API", tech: "Node.js · Express", icon: Server, detail: "The API validates the request and runs application logic." },
  { name: "Database", tech: "MongoDB", icon: Database, detail: "The database reads or writes the records the API needs." },
];

export default function RequestTrace() {
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (selected === stages.length - 1) {
        setPlaying(false);
      } else {
        setSelected(selected + 1);
      }
    }, 850);
    return () => window.clearTimeout(timer);
  }, [playing, selected]);

  function runTrace() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSelected((current) => (current + 1) % stages.length);
      return;
    }
    setSelected(0);
    setPlaying(true);
  }

  return (
    <section className="trace-panel" aria-labelledby="trace-title">
      <header className="trace-header">
        <h2 id="trace-title"><Activity size={17} /> Request trace</h2>
        <span className="trace-status"><span /> Interactive demo</span>
      </header>
      <div className="trace-board" data-stage={selected} data-playing={playing}>
        <div className="trace-circuit" aria-hidden="true">
          <i className="circuit-top" /><i className="circuit-right" /><i className="circuit-bottom" />
          <i className="circuit-left" /><i className="circuit-upper-right" />
        </div>
        <div className="trace-wire trace-wire-first" aria-hidden="true"><i /><b /><em /></div>
        <div className="trace-wire trace-wire-second" aria-hidden="true"><i /><b /><em /></div>
        {stages.map(({ name, tech, icon: Icon }, index) => (
          <button className="trace-node" type="button" key={name} data-node={index} aria-pressed={selected === index} onClick={() => { setPlaying(false); setSelected(index); }}>
            <span className="trace-node-icon"><Icon size={21} /></span>
            <span><strong>{name}</strong><small>{tech}</small></span>
          </button>
        ))}
        <span className="trace-annotation trace-request" aria-hidden="true">REQUEST</span>
        <span className="trace-annotation trace-query" aria-hidden="true">QUERY</span>
      </div>
      <div className="trace-footer">
        <p aria-live="polite">{stages[selected].detail}</p>
        <button type="button" className="trace-play" disabled={playing} onClick={runTrace}><Play size={14} />{playing ? "Tracing…" : "Run trace"}</button>
      </div>
    </section>
  );
}
