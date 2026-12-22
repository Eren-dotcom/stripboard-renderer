# StripBoard Renderer

A flight-ops / paper-on-steel component library for **OpenUI Lang**, built for the
Burn The Chat **Renderer** track. A model emits OpenUI Lang; StripBoard draws the
decision as cream paper flight strips on a dark steel board — verdict first,
scope visibly cut, risks capped at three.

![StripBoard demo — This Hackathon preset, GO strip, cut gauge, generated OpenUI Lang](screenshot.png)

Built only on `@openuidev/react-lang`: every component is a `defineComponent`
with a Zod schema + description, assembled with `createLibrary`, rendered with
`Renderer`. No stock OpenUI components are used.

## Renderer API

```tsx
import { Renderer } from "@openuidev/react-lang";
import { stripBoardLibrary } from "./src/library";

<Renderer
  response={openuiLangCode}          // e.g. root = Board("...", [strip, ...])
  library={stripBoardLibrary}
  onAction={(e) => log(e)}          // @ToAssistant actions from CutGauge levers
/>
```

Generate the model system prompt from the same library so the model knows the
exact vocabulary: `stripBoardLibrary.prompt({ preamble, examples })`.

## Components

| Component | Props | Purpose |
|---|---|---|
| `Board` | `title`, `children[]` | Root board; children render in reading order |
| `FlightStrip` | `verdict` (GO/HOLD/NO-GO), `headline`, `detail?` | Cream paper verdict strip, once per board |
| `CutGauge` | `label`, `value`, `min`, `max`, `unit` | Interactive hours/budget/risk lever; release fires `@ToAssistant Replan: …` |
| `TaskRow` | `name`, `hours`, `state` (ship/cut), `note?` | Scoped task; `cut` renders struck-through below the cut line |
| `RiskCard` | `title`, `severity` (low/med/high), `mitigation` | One risk, max three per board |
| `PriceFloorCard` | `item`, `price`, `source`, `asOf` | Price floor with provenance; unknown prices render `—`, never invented |
| `TimelineRail` | `stops[]` as `time\|label\|done\|now\|next` | Horizontal timeline rail |

## Demo

Three preset briefs (This Hackathon / Product Launch / Weekend Trip) each emit a
structurally different OpenUI Lang program against StripBoard only — verdict+tasks,
gauges+price, timeline+risks. The generated-code panel shows the exact program;
dragging a `CutGauge` logs the `@ToAssistant` action.

```bash
npm install
npm run dev     # demo app
npm test        # preset smoke test: StripBoard-only components, Board root, <=3 risks
npm run build   # tsc + vite build
```

## Design tokens

Page `#0E0C0A` · panel `#181512` · paper `#F4EDE1` · ignition `#FF6A2B` ·
amber `#FFB627` · go `#5FD38D` · scrub `#FF4B3E`. Barlow Condensed display,
Instrument Sans body, JetBrains Mono labels.

## Honest limits

Preset programs are hand-authored examples of model output (no live LLM call in
the demo); `PriceFloorCard` shows `—` until a real pricing source is wired.
`stripboard-demo.mp4` is an animated explainer, not a screen recording;
`screenshot.png` is a real headless capture of the built demo (2026-12-22).
No live deployment yet — run locally with the commands above.

MIT licensed — see `LICENSE`. CI runs `npm test` + `npm run build` on push.
