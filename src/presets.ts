/* Three preset briefs, each emitted as OpenUI Lang against StripBoard only.
   Layouts morph: verdict+tasks / gauges+price / timeline+risks. */
export const PRESETS: { id: string; label: string; brief: string; code: string }[] = [
  {
    id: "hackathon",
    label: "This Hackathon",
    brief: "Ship a renderer entry before tomorrow 13:29 IST",
    code: `root = Board("STRIPBOARD // RENDERER ENTRY", [strip, g1, t1, t2, t3, t4, r1])
strip = FlightStrip("GO", "Renderer entry ships tonight", "14h to deadline, core library first")
g1 = CutGauge("Hours left", 14, 1, 24, "h")
t1 = TaskRow("Component library + schemas", 3, "ship", "the judged artifact")
t2 = TaskRow("Demo app, 3 preset briefs", 2, "ship")
t3 = TaskRow("Custom font loading", 1.5, "cut", "system stack is fine")
t4 = TaskRow("Animated transitions", 2, "cut", "polish after submit")
r1 = RiskCard("Schema drift vs lang-core", "med", "Pin @openuidev/react-lang, build in CI")`,
  },
  {
    id: "launch",
    label: "Product Launch",
    brief: "Launch a paid tier with a $2,000 budget",
    code: `root = Board("STRIPBOARD // LAUNCH BOARD", [strip, g1, g2, p1, t1, t2, t3])
strip = FlightStrip("HOLD", "Budget covers launch, not ads", "hold paid push until price floor confirms")
g1 = CutGauge("Budget", 2000, 500, 5000, "$")
g2 = CutGauge("Risk", 40, 0, 100, "%")
p1 = PriceFloorCard("Landing page + checkout", "—", "not fetched — wire a pricing source", "not fetched")
t1 = TaskRow("Checkout + receipts", 6, "ship")
t2 = TaskRow("Launch post + demo clip", 3, "ship")
t3 = TaskRow("Paid ads test", 4, "cut", "below the cut line at this budget")`,
  },
  {
    id: "trip",
    label: "Weekend Trip",
    brief: "Two days, one train, no missed connections",
    code: `root = Board("STRIPBOARD // WEEKEND RUN", [strip, rail, r1, r2, t1, t2])
strip = FlightStrip("GO", "Train plan holds with buffer", "45m connection slack")
rail = TimelineRail(["06:10|Depart home|done", "07:40|Train north|now", "11:20|Arrive + check in|next", "18:00|Old town walk|next", "21:30|Night market|next"])
r1 = RiskCard("Last bus back", "high", "Book the 22:40 return before leaving")
r2 = RiskCard("Rain Sunday", "low", "Museum swap already in plan")
t1 = TaskRow("Reserve return seats", 0.5, "ship")
t2 = TaskRow("Second museum", 2, "cut", "one deep visit beats two rushed")`,
  },
];
