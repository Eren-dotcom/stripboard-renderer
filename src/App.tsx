import { Renderer } from "@openuidev/react-lang";
import { useState } from "react";
import { stripBoardLibrary } from "./library";
import { PRESETS } from "./presets";

export default function App() {
  const [active, setActive] = useState(PRESETS[0]);
  const [log, setLog] = useState<string[]>([]);
  const [showCode, setShowCode] = useState(true);
  return (
    <main className="sb-app">
      <header className="sb-hero">
        <p className="sb-kicker">OPENUI RENDERER TRACK</p>
        <h1>StripBoard <span>Renderer</span></h1>
        <p>Flight-ops paper strips as an OpenUI component library. A model emits OpenUI Lang; StripBoard draws the decision. Pick a brief — the layout morphs, only StripBoard components render.</p>
        <nav className="sb-presets">
          {PRESETS.map((p) => (
            <button key={p.id} aria-pressed={p.id === active.id} className={p.id === active.id ? "on" : ""} onClick={() => setActive(p)}>{p.label}</button>
          ))}
          <button className="ghost" onClick={() => setShowCode(!showCode)}>{showCode ? "Hide" : "Show"} generated code</button>
        </nav>
        <p className="sb-brief">Brief: “{active.brief}”</p>
      </header>
      <div className="sb-grid">
        <Renderer
          response={active.code}
          library={stripBoardLibrary}
          onAction={(e: { type?: string; params?: unknown }) =>
            setLog((l) => [`${new Date().toLocaleTimeString()} @ToAssistant ${JSON.stringify(e.params ?? e.type ?? "")}`, ...l].slice(0, 8))}
        />
        <aside className="sb-side">
          {showCode && <><h2>Generated OpenUI Lang</h2><pre>{active.code}</pre></>}
          <h2>@ToAssistant action log</h2>
          {log.length === 0 ? <p className="sb-empty">Drag a CutGauge lever and release — the action lands here.</p>
            : <ul className="sb-log">{log.map((x, i) => <li key={i}>{x}</li>)}</ul>}
        </aside>
      </div>
      <footer className="sb-foot">StripBoard Renderer · @openuidev/react-lang defineComponent + createLibrary + Renderer · no stock components</footer>
    </main>
  );
}
