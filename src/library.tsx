import { createLibrary, defineComponent, useTriggerAction } from "@openuidev/react-lang";
import { z } from "zod/v4";
import { useState } from "react";

/* StripBoard Renderer — flight-ops / paper-on-steel OpenUI component library.
   Every component is a defineComponent with a zod schema + description, so a
   model can emit OpenUI Lang against this library and Renderer draws it. */

const Board = defineComponent({
  name: "Board",
  description: "Root flight-ops board. Children are strips, gauges, rows, cards and rails in reading order.",
  props: z.object({
    title: z.string().describe("Board title, short, uppercase feel"),
    children: z.array(z.any()).describe("Child components: FlightStrip, CutGauge, TaskRow, RiskCard, PriceFloorCard, TimelineRail"),
  }),
  component: ({ props, renderNode }) => (
    <section className="sb-board">
      <header className="sb-board-head"><span className="sb-dot" />{props.title}</header>
      <div className="sb-board-body">{props.children.map((c: unknown, i: number) => <div key={i}>{renderNode(c)}</div>)}</div>
    </section>
  ),
});

const FlightStrip = defineComponent({
  name: "FlightStrip",
  description: "Cream paper flight strip with a GO, HOLD or NO-GO verdict. Use once per board as the decision headline.",
  props: z.object({
    verdict: z.enum(["GO", "HOLD", "NO-GO"]).describe("The decision"),
    headline: z.string().describe("One-line reason for the verdict"),
    detail: z.string().optional().describe("Slack / margin note, e.g. '2.5h slack'"),
  }),
  component: ({ props }) => (
    <div className={`sb-strip sb-strip-${props.verdict.toLowerCase().replace("-", "")}`}>
      <span className="sb-verdict">{props.verdict}</span>
      <span className="sb-strip-text"><strong>{props.headline}</strong>{props.detail && <em>{props.detail}</em>}</span>
      <span className="sb-strip-perf" />
    </div>
  ),
});

const CutGauge = defineComponent({
  name: "CutGauge",
  description: "Interactive lever for hours, budget or risk. Dragging and releasing sends a @ToAssistant action so the board can regenerate.",
  props: z.object({
    label: z.string().describe("Lever name: Hours, Budget or Risk"),
    value: z.number().describe("Current value"),
    min: z.number().describe("Minimum"),
    max: z.number().describe("Maximum"),
    unit: z.string().describe("Unit suffix: h, $, %"),
  }),
  component: ({ props }) => {
    const trigger = useTriggerAction();
    const [v, setV] = useState(props.value);
    const pct = ((v - props.min) / (props.max - props.min)) * 100;
    return (
      <label className="sb-gauge">
        <span className="sb-gauge-top"><span>{props.label}</span><output>{v}{props.unit}</output></span>
        <input type="range" min={props.min} max={props.max} step={(props.max - props.min) / 40} value={v}
          style={{ background: `linear-gradient(90deg,#FF6A2B ${pct}%,#2a251f ${pct}%)` }}
          onChange={(e) => setV(Number(e.target.value))}
          onPointerUp={() => trigger(`@ToAssistant Replan: ${props.label} set to ${v}${props.unit}`)}
          onKeyUp={() => trigger(`@ToAssistant Replan: ${props.label} set to ${v}${props.unit}`)} />
      </label>
    );
  },
});

const TaskRow = defineComponent({
  name: "TaskRow",
  description: "One scoped task. state=cut renders it struck-through and dimmed below the cut line; state=ship keeps it live.",
  props: z.object({
    name: z.string().describe("Task name"),
    hours: z.number().describe("Estimated hours"),
    state: z.enum(["ship", "cut"]).describe("Above or below the cut line"),
    note: z.string().optional().describe("Why it ships or gets cut"),
  }),
  component: ({ props }) => (
    <div className={`sb-task sb-task-${props.state}`}>
      <span className="sb-task-tag">{props.state === "ship" ? "SHIP" : "CUT"}</span>
      <span className="sb-task-name">{props.name}{props.note && <em>{props.note}</em>}</span>
      <span className="sb-task-hours">{props.hours}h</span>
    </div>
  ),
});

const RiskCard = defineComponent({
  name: "RiskCard",
  description: "A single risk with severity. Max three per board. severity: low, med or high.",
  props: z.object({
    title: z.string().describe("Risk in five words or fewer"),
    severity: z.enum(["low", "med", "high"]).describe("Severity"),
    mitigation: z.string().describe("Concrete mitigation, one line"),
  }),
  component: ({ props }) => (
    <article className={`sb-risk sb-risk-${props.severity}`}>
      <header><span>{props.severity.toUpperCase()}</span>{props.title}</header>
      <p>{props.mitigation}</p>
    </article>
  ),
});

const PriceFloorCard = defineComponent({
  name: "PriceFloorCard",
  description: "Live-price floor card with source and timestamp. Never invent a price: if unknown, price is '—' and source says so.",
  props: z.object({
    item: z.string().describe("What is being priced"),
    price: z.string().describe("Formatted price or — when unknown"),
    source: z.string().describe("Where the price came from"),
    asOf: z.string().describe("Timestamp or 'not fetched'"),
  }),
  component: ({ props }) => (
    <article className="sb-price">
      <header>{props.item}<span>PRICE FLOOR</span></header>
      <strong>{props.price}</strong>
      <footer>{props.source} · {props.asOf}</footer>
    </article>
  ),
});

const TimelineRail = defineComponent({
  name: "TimelineRail",
  description: "Horizontal timeline of stops. Each stop is 'time|label|state' with state done, now or next.",
  props: z.object({
    stops: z.array(z.string()).describe("Stops as 'time|label|done|now|next' strings"),
  }),
  component: ({ props }) => (
    <ol className="sb-rail">
      {props.stops.map((s: string, i: number) => {
        const [time, label, state] = s.split("|");
        return <li key={i} className={`sb-stop sb-stop-${state || "next"}`}><i /><time>{time}</time><span>{label}</span></li>;
      })}
    </ol>
  ),
});

export const stripBoardLibrary = createLibrary({
  components: [Board, FlightStrip, CutGauge, TaskRow, RiskCard, PriceFloorCard, TimelineRail],
  root: "Board",
});
