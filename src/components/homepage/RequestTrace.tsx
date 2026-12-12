"use client";

import { Activity, Database, Monitor, Play, Server } from "lucide-react";
import { motion, useMotionTemplate, useSpring } from "motion/react";
import { useEffect, useState, type CSSProperties } from "react";

const stages = [
  { name: "Browser", tech: "Next.js · React", icon: Monitor },
  { name: "API", tech: "Node.js · Express", icon: Server },
  { name: "Database", tech: "MongoDB", icon: Database },
];

const scenarios = [
  {
    route: "GET /services",
    status: "200 OK",
    steps: [
      "The browser requests available services.",
      "The API checks the filters and builds the query.",
      "MongoDB finds the matching service listings.",
      "The API formats and returns the matching listings.",
      "The browser displays the service listings.",
    ],
  },
  {
    route: "POST /bookings",
    status: "201 Created",
    steps: [
      "The browser submits a selected service and time slot.",
      "The API validates the booking details.",
      "MongoDB saves the booking record.",
      "The API returns the new booking reference.",
      "The browser shows the booking confirmation.",
    ],
  },
  {
    route: "POST /donations",
    status: "201 Created",
    steps: [
      "The browser submits the donation amount and campaign.",
      "The API validates the donation and prepares the payment.",
      "MongoDB records the donation as pending.",
      "The API returns the payment checkout link.",
      "The browser can open checkout to complete the donation.",
    ],
  },
];

const path = [0, 1, 2, 1, 0];
const readingTime = 1500;
const signalTime = 850;
const stageTime = readingTime + signalTime;

export default function RequestTrace() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const cursorX = useSpring(0, { stiffness: 210, damping: 26 });
  const cursorY = useSpring(0, { stiffness: 210, damping: 26 });
  const spotlight = useMotionTemplate`radial-gradient(145px circle at ${cursorX}px ${cursorY}px, #70f2ce28, transparent)`;
  const scenario = scenarios[scenarioIndex];
  const selected = path[step];
  const complete = step === path.length - 1;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setStep(step + 1);
      if (step + 1 === path.length - 1) setPlaying(false);
    }, stageTime);
    return () => window.clearTimeout(timer);
  }, [playing, step]);

  function runTrace() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep((current) => (current + 1) % path.length);
      return;
    }
    setStep(0);
    setPlaying(true);
  }

  return (
    <section className="trace-panel" aria-labelledby="trace-title" style={{ "--trace-pause": `${readingTime}ms`, "--trace-travel": `${signalTime}ms` } as CSSProperties}>
      <header className="trace-header">
        <h2 id="trace-title"><Activity size={17} /> Request trace</h2>
        <span className="trace-status"><span /> Interactive demo</span>
      </header>
      <p className="trace-instructions" id="trace-instructions"><strong>Try it:</strong> Pick a request and press <strong>Run trace</strong>. Select any node to inspect it.</p>
      <div className="trace-toolbar">
        <div className="trace-scenario">
          <label htmlFor="trace-scenario">Request</label>
          <select id="trace-scenario" value={scenarioIndex} onChange={(event) => {
            setPlaying(false);
            setScenarioIndex(Number(event.target.value));
            setStep(0);
          }}>
            {scenarios.map(({ route }, index) => <option key={route} value={index}>{route}</option>)}
          </select>
        </div>
        <button type="button" className="trace-play" aria-describedby="trace-instructions" disabled={playing} onClick={runTrace}><Play size={15} />{playing ? "Tracing…" : "Run trace"}</button>
      </div>
      <div className="trace-board" data-step={step} data-playing={playing} onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const { left, top } = event.currentTarget.getBoundingClientRect();
        cursorX.set(event.clientX - left);
        cursorY.set(event.clientY - top);
      }}>
        <motion.div className="trace-spotlight" style={{ backgroundImage: spotlight }} aria-hidden="true" />
        <div className="trace-circuit" aria-hidden="true">
          <i className="circuit-top" /><i className="circuit-right" /><i className="circuit-bottom" />
          <i className="circuit-left" /><i className="circuit-upper-right" />
        </div>
        <div className="trace-wire trace-wire-first" aria-hidden="true"><i /><b /></div>
        <div className="trace-wire trace-wire-second" aria-hidden="true"><i /><b /></div>
        <div className="trace-signal trace-signal-first" aria-hidden="true"><i /></div>
        <div className="trace-signal trace-signal-second" aria-hidden="true"><i /></div>
        {stages.map(({ name, tech, icon: Icon }, index) => (
          <button className="trace-node" type="button" key={name} data-node={index} aria-pressed={selected === index} onClick={() => {
            setPlaying(false);
            setStep(index);
          }}>
            <span className="trace-node-icon"><Icon size={21} /></span>
            <span><strong>{name}</strong><small>{tech}</small></span>
          </button>
        ))}
        <span className="trace-annotation trace-request" aria-hidden="true">{step > 2 ? "RESPONSE" : "REQUEST"}</span>
        <span className="trace-annotation trace-query" aria-hidden="true">{step > 1 ? "RESULT" : "QUERY"}</span>
      </div>
      <div className="trace-progress" aria-hidden="true"><div style={{ "--trace-progress": (step + 1) / path.length } as CSSProperties} /></div>
      <div className="trace-footer">
        <p aria-live="polite" aria-atomic="true"><span className="trace-step-message" key={`${scenarioIndex}-${step}`}>{complete && <strong>{scenario.status} · </strong>}{scenario.steps[step]}</span></p>
        <span className="trace-counter" aria-hidden="true">{step + 1} / {path.length}</span>
      </div>
    </section>
  );
}
