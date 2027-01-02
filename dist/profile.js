// GENERATED FILE — do not edit. Compiled from profile.jsx by
// scripts/build-js.mjs (npm run build:js). GitHub Pages serves what is
// committed, so this output is committed too; npm run verify:build fails if it
// drifts from its source.
//
// The IIFE is load-bearing. index.html loads this as a classic <script>, so
// every top-level binding would otherwise share ONE global lexical scope with
// repo-data.jsx and the sibling compiled file — where a duplicate name is a
// page-blanking SyntaxError, not a warning (repo-data.jsx's header documents
// the collision that was already dodged by hand). Wrapping makes the window
// assignments at the end of profile.jsx the file's entire contract.
(() => {
const { Button, IconButton, Tile, Tag, Tabs, Tooltip } = window.ConsoleDesignSystem_e08854;
const { REPOS } = window.PORTFOLIO;
const PROFILE_GH = window.PORTFOLIO.GH;
const IC = "assets/icons";
const inv = { filter: "invert(96%)" };
const TIER_TAG_COLOR = { l1: "gray", l2: "teal", l3: "green" };
const SYSTEM_META = {
  "agentic-evalkit": {
    eyebrow: "FEATURED \xB7 EVALUATION",
    order: 0,
    arch: "Runs your agent against a fixed dataset, grades objective checks before any AI judge, and lets a judge block a result only after calibration shows it agrees with human labels. Each run report records the dataset version, code and settings behind every score, so someone else can check it."
  },
  "agentic-runtime-platform": {
    tier: "l2",
    eyebrow: "PLATFORM",
    order: 1,
    arch: "Runs multi-step workflows from YAML in dependency order, refuses risky tool calls when no approver is set up, and picks a model by tier with a circuit breaker that pauses calls to a failing provider. A web dashboard shows each run as it happens, and a separate evaluation package scores the outputs."
  },
  "executionkit": {
    tier: "l1",
    eyebrow: "PYTHON LIBRARY",
    order: 2,
    arch: "Wraps LLM calls in six ready-made patterns, such as asking several times and taking the most common answer, revising a draft until it scores well enough, or letting the model call your tools in a loop. Each pattern takes hard limits on calls, tokens and loop rounds, and returns the answer with what it cost."
  },
  "financial-scenario-engine": {
    tier: "l3",
    eyebrow: "APPLIED AI",
    order: 3,
    arch: "The model turns your question into a structured request, which is checked against a schema before deterministic TypeScript runs every calculation, and it can also write a summary of the result."
  },
  "groundkit": {
    eyebrow: "RETRIEVAL",
    order: 4,
    arch: "Indexes your files on your own machine and returns the source file and exact character range with every result. You can re-read the source later to check that the cited text has not changed, and an eval harness compares each search mode against a BM25 baseline."
  }
};
const CASE_STUDIES = {
  "agentic-runtime-platform": {
    // Short, period-free summary for ProofPoint (the numbers below contain
    // decimal points, so ProofPoint never derives its headline from `result`
    // by splitting on ".").
    headline: "2.25x throughput at 3 replicas \xB7 200/200 exact under concurrent writes",
    problem: "Running several LLM agents is only dependable if a failing provider is skipped where you can see it, and if the shared state behind that decision stays correct when several server replicas write to it at once.",
    contribution: "I built the SmartModelRouter's three-state circuit breakers, the Redis compare-and-swap (CAS) store that keeps breaker counts consistent across replicas, and the local k6 and Docker Compose harness that load-tests both.",
    tradeoff: "A CAS write costs an extra round trip under contention compared with an in-memory counter. In return, every replica adds its own failures to one shared count, so no update is lost or counted twice.",
    result: "Going from 1 replica to 3 raised throughput 2.25x (250.74 to 565.37 req/s) and cut p95 latency from 120.53 ms to 95.55 ms. In a separate test, 4 concurrent workers each recorded 50 failures and Redis held exactly 200, with none lost or double-counted. The load run did not reach the model client, so the CAS test calls the same production save code directly instead of going through the HTTP path, and the report says so.",
    link: { href: "https://tafreeman.github.io/agentic-runtime-platform/load-report/", label: "ARP load report (live docs)" }
  },
  "agentic-evalkit": {
    headline: "48/48 cases graded \xB7 run-to-run noise reported with the score",
    problem: "LLM-as-judge grading is easy to overstate. Judges go uncalibrated, runs get compared without checking that they used the same data and settings, and a harness that could not run gets counted as a failed task.",
    contribution: "I built the calibration gate for the judge (true negative and true positive rate floors checked on a Wilson lower bound), the provenance record that decides whether two runs can be compared, and the UNAVAILABLE result a harness returns when it cannot run, instead of a made-up verdict.",
    tradeoff: "An uncalibrated judge can still score a run, but it cannot block a release until human labels exist to calibrate it, so default coverage is weaker in exchange for results you can defend.",
    result: "I ran a 48-case eval against ARP's own reviewer agent. All 48 cases ran, with a mean weighted score of 0.9575 (95% CI 0.9431 to 0.9719). Six runs of the same suite ranged from 0.9575 to 0.9709, and the published run had no timeouts but the lowest mean, which the report treats as judge noise rather than a change in the agent. The run shows the pipeline working against a real target, not that the judge is correct, and the report calls its scores indicative, not authoritative.",
    link: { href: "https://github.com/tafreeman/agentic-evalkit/blob/main/scripts/reports/2026-07-26-agent-workflow-eval/README.md", label: "Full eval report (GitHub)" }
  },
  "financial-scenario-engine": {
    headline: "48-case intent eval \xB7 gated nightly at an 85% accuracy floor",
    problem: "An LLM that does financial math can make arithmetic errors nobody notices, and a prompt injection can steer its output. In a budget scenario a wrong number does more harm than a wrong sentence.",
    contribution: "I split the system so the LLM only extracts a structured request, which a Zod schema checks, and every dollar calculation runs in deterministic TypeScript. I also built the intent eval and its adversarial corpus to test resistance to prompt injection.",
    tradeoff: "The prompt tells the model to fall back to a read-only burn-rate check when a question does not map clearly to an operation. That keeps adversarial input from changing anything, but it also turns some honest, ambiguous questions into a read-only answer.",
    result: "A committed 48-case corpus (18 adversarial or prompt-injection cases, 30 core cases) fails the nightly build below 85% action accuracy, and a provider timeout counts as a miss. On NVIDIA NIM, the Nemotron model failed that gate on 13 of 15 nightlies (66.7% to 85.4%), so scheduled runs moved to Ollama Cloud, where the beam:cloud model scored 91.7% on a manual run. CI enforces only the 85% floor, so this is not a stable accuracy figure, and the score moves with the model, the provider and the day.",
    link: { href: "https://github.com/tafreeman/financial-scenario-engine/blob/main/.github/workflows/real-model-eval.yml", label: "Nightly eval workflow and model history (GitHub)" }
  }
};
const SYSTEMS = REPOS.map((r) => ({
  id: r.id,
  tier: SYSTEM_META[r.id]?.tier,
  eyebrow: SYSTEM_META[r.id]?.eyebrow || r.eyebrow,
  arch: SYSTEM_META[r.id]?.arch,
  name: r.title,
  blurb: r.desc,
  lang: r.lang,
  url: r.url,
  repo: r.repo,
  status: r.status
})).sort((a, b) => (SYSTEM_META[a.id]?.order ?? 99) - (SYSTEM_META[b.id]?.order ?? 99));
const DEFAULT_TITLE = "Andy Freeman \u2014 AI Engineering";
function parseRoute(hash) {
  const raw = (hash || "").replace(/^#/, "");
  if (raw === "/approach" || raw === "/approach/") {
    return { view: "stance", systemId: null };
  }
  const match = raw.match(/^\/projects\/([^/?#]+)\/?$/);
  if (match) {
    let id = match[1];
    try {
      id = decodeURIComponent(id);
    } catch (_) {
    }
    if (SYSTEMS.some((s) => s.id === id)) {
      return { view: "detail", systemId: id };
    }
  }
  return { view: "home", systemId: null };
}
function routeToHash(view, systemId) {
  if (view === "detail" && systemId) return `#/projects/${encodeURIComponent(systemId)}`;
  if (view === "stance") return "#/approach";
  return "#/";
}
function isPlainClick(e) {
  return !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0;
}
function Wordmark({ onNav }) {
  return /* @__PURE__ */ React.createElement(
    "a",
    {
      href: "#/",
      onClick: (e) => {
        if (!isPlainClick(e)) return;
        e.preventDefault();
        if (onNav) onNav("home");
      },
      style: {
        font: "600 1rem/1 var(--font-mono)",
        color: "var(--fg-1)",
        textDecoration: "none",
        letterSpacing: "-0.3px",
        display: "inline-flex"
      }
    },
    "tafreeman",
    /* @__PURE__ */ React.createElement("span", { style: { color: "var(--accent)" } }, "\u258A")
  );
}
function Header({ view, onNav }) {
  const item = (label, target, href, active) => /* @__PURE__ */ React.createElement(
    "a",
    {
      href,
      "aria-current": active ? "page" : void 0,
      onClick: (e) => {
        if (!isPlainClick(e)) return;
        e.preventDefault();
        onNav(target);
      },
      style: {
        font: "var(--fw-regular) 0.75rem/1.33333 var(--font-mono)",
        letterSpacing: "var(--tracking-label)",
        textTransform: "uppercase",
        color: active ? "var(--fg-1)" : "var(--fg-2)",
        textDecoration: "none",
        padding: "0 var(--sp-sm)",
        height: 48,
        display: "inline-flex",
        alignItems: "center",
        boxShadow: active ? "inset 0 -2px 0 var(--accent)" : "none"
      }
    },
    label
  );
  return /* @__PURE__ */ React.createElement("header", { style: {
    position: "sticky",
    top: 0,
    zIndex: 40,
    height: 48,
    display: "flex",
    alignItems: "center",
    gap: "var(--sp-md)",
    padding: "0 var(--sp-md)",
    background: "rgba(0,0,0,0.85)",
    borderBottom: "1px solid var(--border-soft)"
  } }, /* @__PURE__ */ React.createElement(Wordmark, { onNav }), /* @__PURE__ */ React.createElement("nav", { "aria-label": "Primary", style: { display: "flex", height: 48 } }, item("Projects", "home", "#/", view === "home" || view === "detail"), item("Approach", "stance", "#/approach", view === "stance")), /* @__PURE__ */ React.createElement("div", { className: "profile-header-actions", style: { marginLeft: "auto", display: "flex", gap: 4 } }, /* @__PURE__ */ React.createElement(Tooltip, { text: "github.com/tafreeman" }, /* @__PURE__ */ React.createElement(IconButton, { label: "GitHub", onClick: () => window.open(PROFILE_GH, "_blank", "noopener") }, /* @__PURE__ */ React.createElement("img", { src: `${IC}/launch.svg`, style: inv, alt: "" })))));
}
function Hero({ onNav }) {
  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (!el) return;
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };
  return /* @__PURE__ */ React.createElement("section", { style: { position: "relative", minHeight: 520, display: "flex", alignItems: "flex-end", overflow: "hidden", background: "var(--void, #000000)" } }, /* @__PURE__ */ React.createElement("div", { style: { position: "relative", zIndex: 1, padding: "var(--sp-2xl) var(--profile-gutter, var(--sp-xl)) var(--sp-xl)", maxWidth: 900, width: "100%", boxSizing: "border-box" } }, /* @__PURE__ */ React.createElement("div", { style: {
    font: "var(--fw-regular) 0.75rem/1.33333 var(--font-mono)",
    letterSpacing: "var(--tracking-label)",
    textTransform: "uppercase",
    color: "var(--accent-hover)",
    marginBottom: "var(--sp-sm)"
  } }, "ANDY FREEMAN \xB7 @TAFREEMAN \xB7 AI ENGINEERING"), /* @__PURE__ */ React.createElement("h1", { className: "profile-hero-title", style: { font: "300 4.25rem/1.13 var(--font-display)", letterSpacing: "var(--tracking-hero)", margin: 0, color: "var(--fg-1)" } }, "Building reliable", /* @__PURE__ */ React.createElement("br", null), "AI systems."), /* @__PURE__ */ React.createElement("p", { style: { fontSize: "1rem", lineHeight: 1.5, fontFamily: "var(--font-display)", color: "var(--fg-2)", maxWidth: 560, margin: "var(--sp-md) 0 var(--sp-lg)" } }, "I build software where AI models do bounded jobs, plain code does the rest, and tests and evaluations show whether it works."), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: "var(--sp-sm)", flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement(Button, { icon: /* @__PURE__ */ React.createElement("img", { src: `${IC}/arrow--right.svg`, alt: "" }), onClick: scrollToProjects }, "View public projects"), /* @__PURE__ */ React.createElement(Button, { variant: "secondary", onClick: () => onNav("stance") }, "How I work"))));
}
function HorizonRule() {
  return /* @__PURE__ */ React.createElement("div", { style: { height: 1, background: "var(--gradient-brand)", margin: "0 var(--profile-gutter, var(--sp-xl))" } });
}
function ProofPoint() {
  const items = [
    { cs: CASE_STUDIES["agentic-runtime-platform"], name: "ARP" },
    { cs: CASE_STUDIES["agentic-evalkit"], name: "EvalKit" }
  ];
  return /* @__PURE__ */ React.createElement("section", { style: { background: "var(--bg)", borderBottom: "1px solid var(--border-soft)", padding: "var(--sp-md) var(--profile-gutter, var(--sp-xl))", display: "flex", gap: "var(--sp-xl)", flexWrap: "wrap" } }, items.map(({ cs, name }) => /* @__PURE__ */ React.createElement("a", { key: name, href: cs.link.href, target: "_blank", rel: "noopener", style: {
    display: "flex",
    alignItems: "baseline",
    gap: 8,
    textDecoration: "none",
    font: "var(--fw-regular) 0.8125rem/1.4 var(--font-mono)",
    color: "var(--fg-2)"
  } }, /* @__PURE__ */ React.createElement("span", { style: { color: "var(--accent)", fontWeight: 600 } }, name, " \u2197"), /* @__PURE__ */ React.createElement("span", null, cs.headline))));
}
function SystemTile({ s, onOpen }) {
  return /* @__PURE__ */ React.createElement(
    Tile,
    {
      tier: s.tier,
      eyebrow: s.eyebrow,
      onClick: () => onOpen(s.id),
      actionLabel: s.name,
      style: s.tier ? void 0 : { borderTop: "3px solid var(--border)" }
    },
    /* @__PURE__ */ React.createElement("h3", { style: { font: "400 1.25rem/1.4 var(--font-display)", margin: "0 0 var(--sp-xs)" } }, s.name),
    /* @__PURE__ */ React.createElement("p", { style: { margin: "0 0 var(--sp-sm)", color: "var(--fg-2)" } }, s.blurb),
    /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement(Tag, { color: TIER_TAG_COLOR[s.tier] }, s.lang.toLowerCase()), s.status && /* @__PURE__ */ React.createElement(Tag, { color: TIER_TAG_COLOR[s.tier] }, s.status.toLowerCase()))
  );
}
function SystemsIndex({ onOpen }) {
  return /* @__PURE__ */ React.createElement("section", { id: "projects", style: { background: "var(--bg)", padding: "var(--sp-3xl) var(--profile-gutter, var(--sp-xl))", scrollMarginTop: 48 } }, /* @__PURE__ */ React.createElement("div", { className: "profile-project-heading", style: { display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: "var(--sp-sm)" } }, /* @__PURE__ */ React.createElement("h2", { style: { font: "400 1.25rem/1.4 var(--font-display)", margin: 0 } }, "Selected public work"), /* @__PURE__ */ React.createElement("span", { style: { font: "var(--fw-regular) 0.875rem/1.42857 var(--font-mono)", color: "var(--fg-2)" } }, SYSTEMS.length, " public projects")), /* @__PURE__ */ React.createElement("p", { style: { margin: "0 0 var(--sp-lg)", color: "var(--fg-2)", maxWidth: "68ch" } }, "An evaluation library, a multi-agent workflow runtime, a Python library of model-call patterns, a document search tool with checkable citations, and a budget what-if app. Each one links to its source and, where it has one, its docs site."), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "var(--sp-sm)" } }, SYSTEMS.map((s) => /* @__PURE__ */ React.createElement(SystemTile, { key: s.id, s, onOpen }))));
}
const pathLinkStyle = {
  appearance: "none",
  background: "transparent",
  border: "none",
  cursor: "pointer",
  padding: 0,
  font: "var(--fw-regular) 0.8125rem/1.4 var(--font-mono)",
  color: "var(--accent)",
  textDecoration: "none"
};
function ReadingPaths({ onOpen }) {
  const REVIEWER_PATH = [
    { id: "agentic-runtime-platform", label: "ARP", note: "architecture" },
    { id: "agentic-evalkit", label: "EvalKit", note: "evaluation judgment" },
    { id: "financial-scenario-engine", label: "FSE", note: "an applied outcome" }
  ];
  const DEV_CHOOSER = [
    { need: "Building agent workflows", id: "agentic-runtime-platform", label: "ARP" },
    { need: "Model-call patterns", id: "executionkit", label: "ExecutionKit" },
    { need: "Evaluations", id: "agentic-evalkit", label: "EvalKit" },
    { need: "Document retrieval", id: "groundkit", label: "GroundKit" }
  ];
  const labelStyle = { font: "var(--fw-regular) 0.75rem/1.33333 var(--font-mono)", letterSpacing: "var(--tracking-label)", textTransform: "uppercase", color: "var(--fg-2)", marginBottom: "var(--sp-sm)" };
  return /* @__PURE__ */ React.createElement("section", { style: { background: "var(--bg-deep)", padding: "var(--sp-lg) var(--profile-gutter, var(--sp-xl))", borderTop: "1px solid var(--border-soft)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: "var(--sp-xl)" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: labelStyle }, "REVIEWING FOR A ROLE"), /* @__PURE__ */ React.createElement("p", { style: { margin: "0 0 8px", color: "var(--fg-2)", fontSize: 13 } }, "Read these three in order to see the architecture, then the evaluation work, then an applied result."), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" } }, REVIEWER_PATH.map((s, i) => /* @__PURE__ */ React.createElement(React.Fragment, { key: s.id }, i > 0 && /* @__PURE__ */ React.createElement("span", { style: { color: "var(--fg-2)" } }, "\u2192"), /* @__PURE__ */ React.createElement("button", { onClick: () => onOpen(s.id), style: pathLinkStyle }, s.label)))), /* @__PURE__ */ React.createElement("p", { style: { margin: "8px 0 0", color: "var(--fg-2)", fontSize: 12 } }, "GroundKit and ExecutionKit are smaller projects with more focused code.")), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: labelStyle }, "LOOKING FOR CODE"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } }, DEV_CHOOSER.map((d) => /* @__PURE__ */ React.createElement("div", { key: d.id, style: { display: "flex", justifyContent: "space-between", gap: 8, fontSize: 13 } }, /* @__PURE__ */ React.createElement("span", { style: { color: "var(--fg-2)" } }, d.need), /* @__PURE__ */ React.createElement("button", { onClick: () => onOpen(d.id), style: pathLinkStyle }, d.label, " \u2192"))))));
}
function Stance() {
  return /* @__PURE__ */ React.createElement("section", { className: "profile-approach", style: { background: "var(--bg-deep)", padding: "var(--sp-3xl) var(--profile-gutter, var(--sp-xl))", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--sp-xl)", alignItems: "start" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { font: "var(--fw-regular) 0.75rem/1.33333 var(--font-mono)", letterSpacing: "var(--tracking-label)", textTransform: "uppercase", color: "var(--fg-2)", marginBottom: "var(--sp-xs)" } }, "APPROACH"), /* @__PURE__ */ React.createElement("h1", { style: { font: "300 2.625rem/1.199 var(--font-display)", letterSpacing: "var(--tracking-title)", margin: "0 0 var(--sp-md)", color: "var(--fg-1)" } }, "How I work"), /* @__PURE__ */ React.createElement("p", { style: { font: "italic 300 1.5rem/1.3 var(--font-serif)", color: "var(--fg-1)", margin: 0, maxWidth: "26ch" } }, "\u201CAI should make software more useful without making it harder to understand or control.\u201D")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: "var(--sp-md)", borderBottom: "1px solid var(--border-soft)", paddingBottom: "var(--sp-md)" } }, [
    ["Useful", "Start with a real workflow, decision, or user need."],
    ["Controlled", "Make approvals, limits, costs, and failures visible."],
    ["Tested", "Keep the core logic deterministic and tested, and score AI output against evidence."]
  ].map(([t, d]) => /* @__PURE__ */ React.createElement("div", { className: "profile-approach-item", key: t, style: { display: "flex", gap: "var(--sp-sm)", borderTop: "1px solid var(--border-soft)", paddingTop: "var(--sp-md)" } }, /* @__PURE__ */ React.createElement("span", { className: "profile-approach-label", style: { font: "var(--fw-regular) 0.875rem/1.42857 var(--font-mono)", color: "var(--warning)", width: 140, flex: "none" } }, t), /* @__PURE__ */ React.createElement("span", { style: { color: "var(--fg-2)" } }, d)))));
}
function TradeoffsInPractice({ onOpen, onNav }) {
  const entries = Object.entries(CASE_STUDIES).map(([id, cs]) => {
    const sys = SYSTEMS.find((s) => s.id === id);
    return sys ? { id, name: sys.name, tradeoff: cs.tradeoff } : null;
  }).filter(Boolean);
  return /* @__PURE__ */ React.createElement("section", { style: { background: "var(--bg)", padding: "var(--sp-3xl) var(--profile-gutter, var(--sp-xl))" } }, /* @__PURE__ */ React.createElement("div", { className: "profile-project-heading", style: { display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: "var(--sp-lg)" } }, /* @__PURE__ */ React.createElement("h2", { style: { font: "400 1.25rem/1.4 var(--font-display)", margin: 0 } }, "Tradeoffs in practice"), /* @__PURE__ */ React.createElement("span", { style: { font: "var(--fw-regular) 0.875rem/1.42857 var(--font-mono)", color: "var(--fg-2)" } }, entries.length, " case studies")), /* @__PURE__ */ React.createElement("div", { style: { borderBottom: "1px solid var(--border-soft)" } }, entries.map((entry) => /* @__PURE__ */ React.createElement(
    "article",
    {
      key: entry.id,
      className: "profile-approach-item",
      style: {
        display: "flex",
        gap: "var(--sp-md)",
        alignItems: "baseline",
        borderTop: "1px solid var(--border-soft)",
        padding: "var(--sp-md) 0"
      }
    },
    /* @__PURE__ */ React.createElement(
      "span",
      {
        className: "profile-approach-label",
        style: {
          font: "var(--fw-regular) 0.875rem/1.42857 var(--font-mono)",
          color: "var(--warning)",
          width: 220,
          flex: "none"
        }
      },
      entry.name
    ),
    /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("p", { style: { margin: 0, color: "var(--fg-2)", maxWidth: "68ch" } }, entry.tradeoff)),
    /* @__PURE__ */ React.createElement(
      "a",
      {
        href: routeToHash("detail", entry.id),
        "aria-label": `Open project: ${entry.name}`,
        onClick: (e) => {
          if (!isPlainClick(e)) return;
          e.preventDefault();
          onOpen(entry.id);
        },
        style: {
          font: "var(--fw-regular) 0.8125rem/1.4 var(--font-mono)",
          color: "var(--accent)",
          textDecoration: "none",
          whiteSpace: "nowrap",
          flex: "none"
        }
      },
      "Open project \u2192"
    )
  ))), /* @__PURE__ */ React.createElement("div", { style: { marginTop: "var(--sp-lg)" } }, /* @__PURE__ */ React.createElement(Button, { icon: /* @__PURE__ */ React.createElement("img", { src: `${IC}/arrow--right.svg`, alt: "" }), onClick: () => onNav("home") }, "View public projects")));
}
function CaseStudyRows({ cs }) {
  const rows = [
    ["Problem", cs.problem],
    ["Contribution", cs.contribution],
    ["Tradeoff", cs.tradeoff],
    ["Measured result", cs.result]
  ];
  return /* @__PURE__ */ React.createElement("div", { style: { paddingTop: "var(--sp-md)", display: "flex", flexDirection: "column", gap: "var(--sp-md)", maxWidth: "68ch" } }, rows.map(([t, d]) => /* @__PURE__ */ React.createElement("div", { className: "profile-approach-item", key: t, style: { display: "flex", gap: "var(--sp-sm)", borderTop: "1px solid var(--border-soft)", paddingTop: "var(--sp-sm)" } }, /* @__PURE__ */ React.createElement("span", { className: "profile-approach-label", style: { font: "var(--fw-regular) 0.75rem/1.33333 var(--font-mono)", letterSpacing: "var(--tracking-label)", textTransform: "uppercase", color: "var(--warning)", width: 130, flex: "none" } }, t), /* @__PURE__ */ React.createElement("span", { style: { color: "var(--fg-2)" } }, d))), /* @__PURE__ */ React.createElement("a", { href: cs.link.href, target: "_blank", rel: "noopener", style: { font: "var(--fw-regular) 0.8125rem/1.4 var(--font-mono)", color: "var(--accent)", textDecoration: "none" } }, "\u2192 Reproduce: ", cs.link.label));
}
function SystemDetail({ system, onBack, onOpen }) {
  const s = system;
  const idx = SYSTEMS.findIndex((x) => x.id === s.id);
  const stats = [["language", s.lang], s.status ? ["status", s.status] : null].filter(Boolean);
  return /* @__PURE__ */ React.createElement("div", { style: { background: "var(--bg)", minHeight: "100vh" } }, /* @__PURE__ */ React.createElement("div", { style: { padding: "var(--sp-lg) var(--profile-gutter, var(--sp-xl)) 0" } }, /* @__PURE__ */ React.createElement("button", { onClick: onBack, style: {
    appearance: "none",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: 0,
    font: "var(--fw-regular) 0.75rem/1.33333 var(--font-mono)",
    color: "var(--accent)"
  } }, /* @__PURE__ */ React.createElement("img", { src: `${IC}/arrow--left.svg`, style: { width: 14, height: 14, filter: "invert(59%) sepia(75%) saturate(1500%) hue-rotate(177deg)" }, alt: "" }), "all projects"), /* @__PURE__ */ React.createElement("div", { className: "profile-detail-heading", style: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginTop: "var(--sp-md)" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { font: "var(--fw-regular) 0.75rem/1.33333 var(--font-mono)", letterSpacing: "var(--tracking-label)", textTransform: "uppercase", color: s.tier ? `var(--tier-${s.tier})` : "var(--fg-2)", marginBottom: "var(--sp-xs)" } }, s.eyebrow), /* @__PURE__ */ React.createElement("h1", { style: { font: "300 2.625rem/1.199 var(--font-display)", margin: 0 } }, s.name)), /* @__PURE__ */ React.createElement("div", { className: "profile-detail-actions", style: { display: "flex", gap: "var(--sp-sm)" } }, s.repo && /* @__PURE__ */ React.createElement(Button, { variant: "secondary", icon: /* @__PURE__ */ React.createElement("img", { src: `${IC}/launch.svg`, style: inv, alt: "" }), href: s.repo }, "View source"), s.url && s.url !== s.repo && /* @__PURE__ */ React.createElement(Button, { icon: /* @__PURE__ */ React.createElement("img", { src: `${IC}/play.svg`, alt: "" }), href: s.url }, "Open project"))), stats.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: "var(--sp-xl)", margin: "var(--sp-md) 0" } }, stats.map(([k, v]) => /* @__PURE__ */ React.createElement("div", { key: k, style: { display: "flex", flexDirection: "column", gap: 2 } }, /* @__PURE__ */ React.createElement("span", { style: { font: "400 2rem/1.25 var(--font-mono)", color: "var(--fg-1)" } }, v), /* @__PURE__ */ React.createElement("span", { style: { font: "var(--fw-regular) 0.75rem/1.33333 var(--font-mono)", color: "var(--fg-2)" } }, k))))), /* @__PURE__ */ React.createElement("div", { style: { padding: "0 var(--profile-gutter, var(--sp-xl)) var(--sp-xl)" } }, /* @__PURE__ */ React.createElement(Tabs, { key: s.id, tabs: [
    {
      label: "Overview",
      content: /* @__PURE__ */ React.createElement("div", { style: { paddingTop: "var(--sp-md)" } }, /* @__PURE__ */ React.createElement("p", { style: { fontSize: "1rem", lineHeight: 1.5, fontFamily: "var(--font-display)", color: "var(--fg-2)", margin: "0 0 var(--sp-md)", maxWidth: "58ch" } }, s.blurb))
    },
    {
      label: "Approach",
      content: /* @__PURE__ */ React.createElement("p", { style: { margin: 0, paddingTop: "var(--sp-md)", color: "var(--fg-2)", maxWidth: "64ch" } }, s.arch)
    },
    ...CASE_STUDIES[s.id] ? [{
      label: "Case study",
      content: /* @__PURE__ */ React.createElement(CaseStudyRows, { cs: CASE_STUDIES[s.id] })
    }] : []
  ] })), /* @__PURE__ */ React.createElement("div", { style: { borderTop: "1px solid var(--border-soft)", padding: "var(--sp-sm) var(--profile-gutter, var(--sp-xl))", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "var(--sp-sm)" } }, idx > 0 ? /* @__PURE__ */ React.createElement(Button, { variant: "ghost", onClick: () => onOpen(SYSTEMS[idx - 1].id) }, "\u2190 ", SYSTEMS[idx - 1].name) : /* @__PURE__ */ React.createElement("span", null), idx < SYSTEMS.length - 1 ? /* @__PURE__ */ React.createElement(Button, { variant: "ghost", onClick: () => onOpen(SYSTEMS[idx + 1].id) }, SYSTEMS[idx + 1].name, " \u2192") : /* @__PURE__ */ React.createElement("span", null)));
}
function EvidenceLinks() {
  const items = [
    {
      id: "agentic-runtime-platform",
      href: CASE_STUDIES["agentic-runtime-platform"].link.href,
      label: CASE_STUDIES["agentic-runtime-platform"].headline,
      sub: "ARP load report, built from committed k6 JSON. Rerun it with load/run_load.sh"
    },
    {
      id: "agentic-evalkit",
      href: CASE_STUDIES["agentic-evalkit"].link.href,
      label: CASE_STUDIES["agentic-evalkit"].headline,
      sub: "EvalKit's agent-workflow eval report, run against ARP's reviewer agent"
    },
    {
      id: "financial-scenario-engine",
      href: CASE_STUDIES["financial-scenario-engine"].link.href,
      label: CASE_STUDIES["financial-scenario-engine"].headline,
      sub: "FSE intent-parsing eval, gated nightly in CI. Run it with npm run eval:intent"
    },
    {
      id: "groundkit",
      href: "https://github.com/tafreeman/groundkit#choosing-a-search-mode",
      label: "Hybrid search scored above the BM25 baseline on the test set. Scores are not copied here, so they cannot go stale",
      sub: "GroundKit eval harness. Run it with uv run grk eval --dense"
    }
  ];
  return /* @__PURE__ */ React.createElement("section", { style: { background: "var(--bg-deep)", padding: "var(--sp-lg) var(--profile-gutter, var(--sp-xl))", borderTop: "1px solid var(--border-soft)" } }, /* @__PURE__ */ React.createElement("div", { style: { font: "var(--fw-regular) 0.75rem/1.33333 var(--font-mono)", letterSpacing: "var(--tracking-label)", textTransform: "uppercase", color: "var(--fg-2)", marginBottom: "var(--sp-sm)" } }, "Evidence, not a language count"), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "var(--sp-md)" } }, items.map((it) => /* @__PURE__ */ React.createElement("a", { key: it.id, href: it.href, target: "_blank", rel: "noopener", style: { display: "block", textDecoration: "none", borderTop: "1px solid var(--border-soft)", paddingTop: "var(--sp-sm)" } }, /* @__PURE__ */ React.createElement("div", { style: { color: "var(--fg-1)", fontSize: 13, lineHeight: 1.4 } }, it.label), /* @__PURE__ */ React.createElement("div", { style: { color: "var(--fg-2)", fontSize: 12, fontFamily: "var(--font-mono)", marginTop: 4 } }, it.sub, " \u2197")))));
}
function ContactBar() {
  const linkStyle = { font: "var(--fw-regular) 0.8125rem/1.4 var(--font-mono)", color: "var(--accent)", textDecoration: "none" };
  return /* @__PURE__ */ React.createElement("section", { style: { background: "var(--bg)", borderTop: "1px solid var(--border-soft)", padding: "var(--sp-md) var(--profile-gutter, var(--sp-xl))", display: "flex", gap: "var(--sp-lg)", flexWrap: "wrap", alignItems: "center" } }, /* @__PURE__ */ React.createElement("span", { style: { font: "var(--fw-regular) 0.75rem/1.33333 var(--font-mono)", letterSpacing: "var(--tracking-label)", textTransform: "uppercase", color: "var(--fg-2)" } }, "Contact"), /* @__PURE__ */ React.createElement("a", { href: "https://www.linkedin.com/in/engineer-af/", target: "_blank", rel: "noopener", style: linkStyle }, "LinkedIn \u2197"), /* @__PURE__ */ React.createElement("a", { href: PROFILE_GH, target: "_blank", rel: "noopener", style: linkStyle }, "GitHub \u2197"));
}
function Footer({ onNav }) {
  return /* @__PURE__ */ React.createElement("footer", { className: "profile-footer", style: { background: "var(--bg-deep)", borderTop: "1px solid var(--border-soft)", padding: "var(--sp-md) var(--profile-gutter, var(--sp-xl))", display: "flex", justifyContent: "space-between", alignItems: "center" } }, /* @__PURE__ */ React.createElement(Wordmark, { onNav }), /* @__PURE__ */ React.createElement("span", { style: { font: "var(--fw-regular) 0.75rem/1.33333 var(--font-mono)", color: "var(--fg-2)" } }, "\xA9 ", (/* @__PURE__ */ new Date()).getFullYear(), " Andy Freeman \xB7 public AI engineering portfolio"));
}
function ProfilePage() {
  const [route, setRoute] = React.useState(() => parseRoute(window.location.hash));
  const { view, systemId } = route;
  const navigate = (target, id) => {
    const next = target === "detail" && id && SYSTEMS.some((x) => x.id === id) ? { view: "detail", systemId: id } : target === "stance" ? { view: "stance", systemId: null } : { view: "home", systemId: null };
    const nextHash = routeToHash(next.view, next.systemId);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(next);
    window.scrollTo(0, 0);
  };
  const open = (id) => navigate("detail", id);
  const nav = (target, id) => navigate(target, id);
  const system = SYSTEMS.find((x) => x.id === systemId);
  React.useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRoute(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
  React.useEffect(() => {
    if (view === "detail" && system) {
      document.title = `${system.name} \u2014 Andy Freeman`;
    } else if (view === "stance") {
      document.title = "Approach \u2014 Andy Freeman";
    } else {
      document.title = DEFAULT_TITLE;
    }
  }, [view, system]);
  React.useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-mode", "dark");
    root.setAttribute("data-accent", "console");
  }, []);
  return /* @__PURE__ */ React.createElement("div", { "data-screen-label": view === "detail" ? `Project detail \u2014 ${system && system.name}` : view === "stance" ? "Approach" : "Home" }, /* @__PURE__ */ React.createElement(Header, { view, onNav: nav }), view === "detail" && system ? /* @__PURE__ */ React.createElement(SystemDetail, { key: system.id, system, onBack: () => nav("home"), onOpen: open }) : view === "stance" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Stance, null), /* @__PURE__ */ React.createElement(HorizonRule, null), /* @__PURE__ */ React.createElement(TradeoffsInPractice, { onOpen: open, onNav: nav })) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Hero, { onNav: nav }), /* @__PURE__ */ React.createElement(ProofPoint, null), /* @__PURE__ */ React.createElement(HorizonRule, null), /* @__PURE__ */ React.createElement(SystemsIndex, { onOpen: open }), /* @__PURE__ */ React.createElement(ReadingPaths, { onOpen: open }), /* @__PURE__ */ React.createElement(EvidenceLinks, null)), /* @__PURE__ */ React.createElement(ContactBar, null), /* @__PURE__ */ React.createElement(Footer, { onNav: nav }));
}
window.ProfilePage = ProfilePage;
})();
