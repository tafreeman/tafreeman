/* Console portfolio profile — Andy Freeman (tafreeman)
   Adopts the Console design language (console-ds/) using the same
   Header / Hero / HorizonRule / SystemsIndex / Stance / SystemDetail /
   Footer structure as ui_kits/console/screens.jsx, composed from the
   vendored design-system primitives in console-ds/_ds_bundle.js.

   REAL DATA ONLY. Every public project below is mapped 1:1 to a repo-data.jsx
   PORTFOLIO.REPOS entry (single source of truth, verified against the
   live GitHub account). Stats shown are only real values already present
   in repo-data.jsx (language, status); the kit's illustrative numbers
   (tests 312, p95 340ms, decks 14, …) are never shipped. */

const { Button, IconButton, Tile, Tag, Tabs, Tooltip } =
  window.ConsoleDesignSystem_e08854;

// Repo + language data is the single source of truth in repo-data.jsx, which
// MUST be loaded (as <script src="repo-data.jsx">) BEFORE this file.
const { REPOS } = window.PORTFOLIO;
const PROFILE_GH = window.PORTFOLIO.GH;

const IC = 'assets/icons';
const inv = { filter: 'invert(96%)' };

// Tier-colored tags remain available for the three established project types.
const TIER_TAG_COLOR = { l1: 'gray', l2: 'teal', l3: 'green' };

/* ---------------------------------------------------------------------
   PROJECTS — selected public work, ordered for a profile visitor.
   Name, URL, description, language, and status come from repo-data.jsx.
   --------------------------------------------------------------------- */
const SYSTEM_META = {
  'agentic-evalkit': {
    eyebrow: 'FEATURED · EVALUATION', order: 0,
    arch: 'Runs your agent against a fixed dataset, grades objective checks before any AI judge, and lets a judge block a result only after calibration shows it agrees with human labels. Each run report records the dataset version, code and settings behind every score, so someone else can check it.',
  },
  'agentic-runtime-platform': {
    tier: 'l2', eyebrow: 'PLATFORM', order: 1,
    arch: 'Runs multi-step workflows from YAML in dependency order, refuses risky tool calls when no approver is set up, and picks a model by tier with a circuit breaker that pauses calls to a failing provider. A web dashboard shows each run as it happens, and a separate evaluation package scores the outputs.',
  },
  'executionkit': {
    tier: 'l1', eyebrow: 'PYTHON LIBRARY', order: 2,
    arch: 'Wraps LLM calls in six ready-made patterns, such as asking several times and taking the most common answer, revising a draft until it scores well enough, or letting the model call your tools in a loop. Each pattern takes hard limits on calls, tokens and loop rounds, and returns the answer with what it cost.',
  },
  'financial-scenario-engine': {
    tier: 'l3', eyebrow: 'APPLIED AI', order: 3,
    arch: 'The model turns your question into a structured request, which is checked against a schema before deterministic TypeScript runs every calculation, and it can also write a summary of the result.',
  },
  'groundkit': {
    eyebrow: 'RETRIEVAL', order: 4,
    arch: 'Indexes your files on your own machine and returns the source file and exact character range with every result. You can re-read the source later to check that the cited text has not changed, and an eval harness compares each search mode against a BM25 baseline.',
  },
};

// ---------------------------------------------------------------------
// CASE STUDIES — problem / contribution / tradeoff / measured result /
// reproducible link, for the three projects deep enough to support one.
// Every number below is sourced from a committed, reproducible artifact in
// the named repo (see the link) — none is invented, and each result states
// what it proves and what it does not. Rendered as a third SystemDetail tab
// only for the ids present here (see SystemDetail below).
// ---------------------------------------------------------------------
const CASE_STUDIES = {
  'agentic-runtime-platform': {
    // Short, period-free summary for ProofPoint (the numbers below contain
    // decimal points, so ProofPoint never derives its headline from `result`
    // by splitting on ".").
    headline: '2.25x throughput at 3 replicas · 200/200 exact under concurrent writes',
    problem: 'Running several LLM agents is only dependable if a failing provider is skipped where you can see it, and if the shared state behind that decision stays correct when several server replicas write to it at once.',
    contribution: "I built the SmartModelRouter's three-state circuit breakers, the Redis compare-and-swap (CAS) store that keeps breaker counts consistent across replicas, and the local k6 and Docker Compose harness that load-tests both.",
    tradeoff: 'A CAS write costs an extra round trip under contention compared with an in-memory counter. In return, every replica adds its own failures to one shared count, so no update is lost or counted twice.',
    result: 'Going from 1 replica to 3 raised throughput 2.25x (250.74 to 565.37 req/s) and cut p95 latency from 120.53 ms to 95.55 ms. In a separate test, 4 concurrent workers each recorded 50 failures and Redis held exactly 200, with none lost or double-counted. The load run did not reach the model client, so the CAS test calls the same production save code directly instead of going through the HTTP path, and the report says so.',
    link: { href: 'https://tafreeman.github.io/agentic-runtime-platform/load-report/', label: 'ARP load report (live docs)' },
  },
  'agentic-evalkit': {
    headline: '48/48 cases graded · run-to-run noise reported with the score',
    problem: "LLM-as-judge grading is easy to overstate. Judges go uncalibrated, runs get compared without checking that they used the same data and settings, and a harness that could not run gets counted as a failed task.",
    contribution: 'I built the calibration gate for the judge (true negative and true positive rate floors checked on a Wilson lower bound), the provenance record that decides whether two runs can be compared, and the UNAVAILABLE result a harness returns when it cannot run, instead of a made-up verdict.',
    tradeoff: 'An uncalibrated judge can still score a run, but it cannot block a release until human labels exist to calibrate it, so default coverage is weaker in exchange for results you can defend.',
    result: "I ran a 48-case eval against ARP's own reviewer agent. All 48 cases ran, with a mean weighted score of 0.9575 (95% CI 0.9431 to 0.9719). Six runs of the same suite ranged from 0.9575 to 0.9709, and the published run had no timeouts but the lowest mean, which the report treats as judge noise rather than a change in the agent. The run shows the pipeline working against a real target, not that the judge is correct, and the report calls its scores indicative, not authoritative.",
    link: { href: 'https://github.com/tafreeman/agentic-evalkit/blob/main/scripts/reports/2026-07-26-agent-workflow-eval/README.md', label: 'Full eval report (GitHub)' },
  },
  'financial-scenario-engine': {
    headline: '48-case intent eval · gated nightly at an 85% accuracy floor',
    problem: 'An LLM that does financial math can make arithmetic errors nobody notices, and a prompt injection can steer its output. In a budget scenario a wrong number does more harm than a wrong sentence.',
    contribution: 'I split the system so the LLM only extracts a structured request, which a Zod schema checks, and every dollar calculation runs in deterministic TypeScript. I also built the intent eval and its adversarial corpus to test resistance to prompt injection.',
    tradeoff: 'The prompt tells the model to fall back to a read-only burn-rate check when a question does not map clearly to an operation. That keeps adversarial input from changing anything, but it also turns some honest, ambiguous questions into a read-only answer.',
    result: 'A committed 48-case corpus (18 adversarial or prompt-injection cases, 30 core cases) fails the nightly build below 85% action accuracy, and a provider timeout counts as a miss. On NVIDIA NIM, the Nemotron model failed that gate on 13 of 15 nightlies (66.7% to 85.4%), so scheduled runs moved to Ollama Cloud, where the beam:cloud model scored 91.7% on a manual run. CI enforces only the 85% floor, so this is not a stable accuracy figure, and the score moves with the model, the provider and the day.',
    link: { href: 'https://github.com/tafreeman/financial-scenario-engine/blob/main/.github/workflows/real-model-eval.yml', label: 'Nightly eval workflow and model history (GitHub)' },
  },
};

const SYSTEMS = REPOS
  .map((r) => ({
    id: r.id,
    tier: SYSTEM_META[r.id]?.tier,
    eyebrow: SYSTEM_META[r.id]?.eyebrow || r.eyebrow,
    arch: SYSTEM_META[r.id]?.arch,
    name: r.title,
    blurb: r.desc,
    lang: r.lang,
    url: r.url,
    repo: r.repo,
    status: r.status,
  }))
  .sort((a, b) => (SYSTEM_META[a.id]?.order ?? 99) - (SYSTEM_META[b.id]?.order ?? 99));

// ===================================================================
// ROUTING — static-safe hash URLs (#/, #/projects/<id>, #/approach)
// ===================================================================
const DEFAULT_TITLE = 'Andy Freeman — AI Engineering';

function parseRoute(hash) {
  const raw = (hash || '').replace(/^#/, '');
  if (raw === '/approach' || raw === '/approach/') {
    return { view: 'stance', systemId: null };
  }
  const match = raw.match(/^\/projects\/([^/?#]+)\/?$/);
  if (match) {
    let id = match[1];
    try { id = decodeURIComponent(id); } catch (_) { /* keep raw segment */ }
    if (SYSTEMS.some((s) => s.id === id)) {
      return { view: 'detail', systemId: id };
    }
  }
  return { view: 'home', systemId: null };
}

function routeToHash(view, systemId) {
  if (view === 'detail' && systemId) return `#/projects/${encodeURIComponent(systemId)}`;
  if (view === 'stance') return '#/approach';
  return '#/';
}

function isPlainClick(e) {
  return !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0;
}

// ===================================================================
// CHROME — wordmark + header
// ===================================================================
function Wordmark({ onNav }) {
  return (
    <a
      href="#/"
      onClick={(e) => {
        if (!isPlainClick(e)) return;
        e.preventDefault();
        if (onNav) onNav('home');
      }}
      style={{
        font: '600 1rem/1 var(--font-mono)', color: 'var(--fg-1)',
        textDecoration: 'none', letterSpacing: '-0.3px', display: 'inline-flex',
      }}
    >
      tafreeman<span style={{ color: 'var(--accent)' }}>▊</span>
    </a>
  );
}

function Header({ view, onNav }) {
  const item = (label, target, href, active) => (
    <a
      href={href}
      aria-current={active ? 'page' : undefined}
      onClick={(e) => {
        if (!isPlainClick(e)) return;
        e.preventDefault();
        onNav(target);
      }}
      style={{
        font: 'var(--fw-regular) 0.75rem/1.33333 var(--font-mono)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase',
        color: active ? 'var(--fg-1)' : 'var(--fg-2)', textDecoration: 'none',
        padding: '0 var(--sp-sm)', height: 48, display: 'inline-flex', alignItems: 'center',
        boxShadow: active ? 'inset 0 -2px 0 var(--accent)' : 'none',
      }}
    >{label}</a>
  );
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 40, height: 48,
      display: 'flex', alignItems: 'center', gap: 'var(--sp-md)',
      padding: '0 var(--sp-md)', background: 'rgba(0,0,0,0.85)',
      borderBottom: '1px solid var(--border-soft)',
    }}>
      <Wordmark onNav={onNav} />
      <nav aria-label="Primary" style={{ display: 'flex', height: 48 }}>
        {item('Projects', 'home', '#/', view === 'home' || view === 'detail')}
        {item('Approach', 'stance', '#/approach', view === 'stance')}
      </nav>
      <div className="profile-header-actions" style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
        <Tooltip text="github.com/tafreeman">
          <IconButton label="GitHub" onClick={() => window.open(PROFILE_GH, '_blank', 'noopener')}>
            <img src={`${IC}/launch.svg`} style={inv} alt="" />
          </IconButton>
        </Tooltip>
      </div>
    </header>
  );
}

// ===================================================================
// HOME — cinematic hero, horizon rule, systems index, stance
// ===================================================================
function Hero({ onNav }) {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (!el) return;
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };
  return (
    <section style={{ position: 'relative', minHeight: 520, display: 'flex', alignItems: 'flex-end', overflow: 'hidden', background: 'var(--void, #000000)' }}>
      <div style={{ position: 'relative', zIndex: 1, padding: 'var(--sp-2xl) var(--profile-gutter, var(--sp-xl)) var(--sp-xl)', maxWidth: 900, width: '100%', boxSizing: 'border-box' }}>
        <div style={{
          font: 'var(--fw-regular) 0.75rem/1.33333 var(--font-mono)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase',
          color: 'var(--accent-hover)', marginBottom: 'var(--sp-sm)',
        }}>ANDY FREEMAN · @TAFREEMAN · AI ENGINEERING</div>
        <h1 className="profile-hero-title" style={{ font: '300 4.25rem/1.13 var(--font-display)', letterSpacing: 'var(--tracking-hero)', margin: 0, color: 'var(--fg-1)' }}>
          Building reliable<br />AI systems.
        </h1>
        <p style={{ fontSize: '1rem', lineHeight: 1.5, fontFamily: 'var(--font-display)', color: 'var(--fg-2)', maxWidth: 560, margin: 'var(--sp-md) 0 var(--sp-lg)' }}>
          I build software where AI models do bounded jobs, plain code
          does the rest, and tests and evaluations show whether it works.
        </p>
        <div style={{ display: 'flex', gap: 'var(--sp-sm)', flexWrap: 'wrap' }}>
          <Button icon={<img src={`${IC}/arrow--right.svg`} alt="" />} onClick={scrollToProjects}>
            View public projects
          </Button>
          <Button variant="secondary" onClick={() => onNav('stance')}>How I work</Button>
        </div>
      </div>
    </section>
  );
}

function HorizonRule() {
  return <div style={{ height: 1, background: 'var(--gradient-brand)', margin: '0 var(--profile-gutter, var(--sp-xl))' }}></div>;
}

// A concrete result, right after the hero and before anything else —
// the review finding this answers: "the large atmospheric hero delays
// concrete project evidence." Both figures are sourced in CASE_STUDIES
// above and link straight to the reproducible report they came from.
function ProofPoint() {
  const items = [
    { cs: CASE_STUDIES['agentic-runtime-platform'], name: 'ARP' },
    { cs: CASE_STUDIES['agentic-evalkit'], name: 'EvalKit' },
  ];
  return (
    <section style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border-soft)', padding: 'var(--sp-md) var(--profile-gutter, var(--sp-xl))', display: 'flex', gap: 'var(--sp-xl)', flexWrap: 'wrap' }}>
      {items.map(({ cs, name }) => (
        <a key={name} href={cs.link.href} target="_blank" rel="noopener" style={{
          display: 'flex', alignItems: 'baseline', gap: 8, textDecoration: 'none',
          font: 'var(--fw-regular) 0.8125rem/1.4 var(--font-mono)', color: 'var(--fg-2)',
        }}>
          <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{name} ↗</span>
          <span>{cs.headline}</span>
        </a>
      ))}
    </section>
  );
}

function SystemTile({ s, onOpen }) {
  return (
    <Tile tier={s.tier} eyebrow={s.eyebrow} onClick={() => onOpen(s.id)} actionLabel={s.name}
          style={s.tier ? undefined : { borderTop: '3px solid var(--border)' }}>
      <h3 style={{ font: '400 1.25rem/1.4 var(--font-display)', margin: '0 0 var(--sp-xs)' }}>{s.name}</h3>
      <p style={{ margin: '0 0 var(--sp-sm)', color: 'var(--fg-2)' }}>{s.blurb}</p>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <Tag color={TIER_TAG_COLOR[s.tier]}>{s.lang.toLowerCase()}</Tag>
        {s.status && <Tag color={TIER_TAG_COLOR[s.tier]}>{s.status.toLowerCase()}</Tag>}
      </div>
    </Tile>
  );
}

function SystemsIndex({ onOpen }) {
  return (
    <section id="projects" style={{ background: 'var(--bg)', padding: 'var(--sp-3xl) var(--profile-gutter, var(--sp-xl))', scrollMarginTop: 48 }}>
      <div className="profile-project-heading" style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 'var(--sp-sm)' }}>
        <h2 style={{ font: '400 1.25rem/1.4 var(--font-display)', margin: 0 }}>Selected public work</h2>
        <span style={{ font: 'var(--fw-regular) 0.875rem/1.42857 var(--font-mono)', color: 'var(--fg-2)' }}>{SYSTEMS.length} public projects</span>
      </div>
      <p style={{ margin: '0 0 var(--sp-lg)', color: 'var(--fg-2)', maxWidth: '68ch' }}>
        An evaluation library, a multi-agent workflow runtime, a Python library of model-call
        patterns, a document search tool with checkable citations, and a budget what-if app.
        Each one links to its source and, where it has one, its docs site.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 'var(--sp-sm)' }}>
        {SYSTEMS.map((s) => <SystemTile key={s.id} s={s} onOpen={onOpen} />)}
      </div>
    </section>
  );
}

// Shared link-button look for the reading-path entries below — matches the
// "all projects" back-link style already used in SystemDetail.
const pathLinkStyle = {
  appearance: 'none', background: 'transparent', border: 'none', cursor: 'pointer', padding: 0,
  font: 'var(--fw-regular) 0.8125rem/1.4 var(--font-mono)', color: 'var(--accent)', textDecoration: 'none',
};

// Reviewer reading path + developer chooser — compact navigation aids so a
// visitor with a specific reason to be here (hiring review vs. "I need code
// for X") doesn't have to read every project to find the right one.
function ReadingPaths({ onOpen }) {
  const REVIEWER_PATH = [
    { id: 'agentic-runtime-platform', label: 'ARP', note: 'architecture' },
    { id: 'agentic-evalkit', label: 'EvalKit', note: 'evaluation judgment' },
    { id: 'financial-scenario-engine', label: 'FSE', note: 'an applied outcome' },
  ];
  const DEV_CHOOSER = [
    { need: 'Building agent workflows', id: 'agentic-runtime-platform', label: 'ARP' },
    { need: 'Model-call patterns', id: 'executionkit', label: 'ExecutionKit' },
    { need: 'Evaluations', id: 'agentic-evalkit', label: 'EvalKit' },
    { need: 'Document retrieval', id: 'groundkit', label: 'GroundKit' },
  ];
  const labelStyle = { font: 'var(--fw-regular) 0.75rem/1.33333 var(--font-mono)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--fg-2)', marginBottom: 'var(--sp-sm)' };
  return (
    <section style={{ background: 'var(--bg-deep)', padding: 'var(--sp-lg) var(--profile-gutter, var(--sp-xl))', borderTop: '1px solid var(--border-soft)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 'var(--sp-xl)' }}>
      <div>
        <div style={labelStyle}>REVIEWING FOR A ROLE</div>
        <p style={{ margin: '0 0 8px', color: 'var(--fg-2)', fontSize: 13 }}>
          Read these three in order to see the architecture, then the evaluation work, then an applied result.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          {REVIEWER_PATH.map((s, i) => (
            <React.Fragment key={s.id}>
              {i > 0 && <span style={{ color: 'var(--fg-2)' }}>→</span>}
              <button onClick={() => onOpen(s.id)} style={pathLinkStyle}>{s.label}</button>
            </React.Fragment>
          ))}
        </div>
        <p style={{ margin: '8px 0 0', color: 'var(--fg-2)', fontSize: 12 }}>
          GroundKit and ExecutionKit are smaller projects with more focused code.
        </p>
      </div>
      <div>
        <div style={labelStyle}>LOOKING FOR CODE</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {DEV_CHOOSER.map((d) => (
            <div key={d.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 13 }}>
              <span style={{ color: 'var(--fg-2)' }}>{d.need}</span>
              <button onClick={() => onOpen(d.id)} style={pathLinkStyle}>{d.label} →</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stance() {
  return (
    <section className="profile-approach" style={{ background: 'var(--bg-deep)', padding: 'var(--sp-3xl) var(--profile-gutter, var(--sp-xl))', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--sp-xl)', alignItems: 'start' }}>
      <div>
        <div style={{ font: 'var(--fw-regular) 0.75rem/1.33333 var(--font-mono)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--fg-2)', marginBottom: 'var(--sp-xs)' }}>APPROACH</div>
        <h1 style={{ font: '300 2.625rem/1.199 var(--font-display)', letterSpacing: 'var(--tracking-title)', margin: '0 0 var(--sp-md)', color: 'var(--fg-1)' }}>How I work</h1>
        <p style={{ font: 'italic 300 1.5rem/1.3 var(--font-serif)', color: 'var(--fg-1)', margin: 0, maxWidth: '26ch' }}>
          &ldquo;AI should make software more useful without making it harder to understand or control.&rdquo;
        </p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-md)', borderBottom: '1px solid var(--border-soft)', paddingBottom: 'var(--sp-md)' }}>
        {[['Useful', 'Start with a real workflow, decision, or user need.'],
          ['Controlled', 'Make approvals, limits, costs, and failures visible.'],
          ['Tested', 'Keep the core logic deterministic and tested, and score AI output against evidence.']].map(([t, d]) => (
          <div className="profile-approach-item" key={t} style={{ display: 'flex', gap: 'var(--sp-sm)', borderTop: '1px solid var(--border-soft)', paddingTop: 'var(--sp-md)' }}>
            <span className="profile-approach-label" style={{ font: 'var(--fw-regular) 0.875rem/1.42857 var(--font-mono)', color: 'var(--warning)', width: 140, flex: 'none' }}>{t}</span>
            <span style={{ color: 'var(--fg-2)' }}>{d}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

// Concrete engineering tradeoffs from CASE_STUDIES, paired with their
// SYSTEMS metadata so #/approach stays focused on principles and real
// tradeoffs instead of repeating the Home project index.
function TradeoffsInPractice({ onOpen, onNav }) {
  const entries = Object.entries(CASE_STUDIES)
    .map(([id, cs]) => {
      const sys = SYSTEMS.find((s) => s.id === id);
      return sys ? { id, name: sys.name, tradeoff: cs.tradeoff } : null;
    })
    .filter(Boolean);

  return (
    <section style={{ background: 'var(--bg)', padding: 'var(--sp-3xl) var(--profile-gutter, var(--sp-xl))' }}>
      <div className="profile-project-heading" style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 'var(--sp-lg)' }}>
        <h2 style={{ font: '400 1.25rem/1.4 var(--font-display)', margin: 0 }}>Tradeoffs in practice</h2>
        <span style={{ font: 'var(--fw-regular) 0.875rem/1.42857 var(--font-mono)', color: 'var(--fg-2)' }}>{entries.length} case studies</span>
      </div>
      <div style={{ borderBottom: '1px solid var(--border-soft)' }}>
        {entries.map((entry) => (
          <article
            key={entry.id}
            className="profile-approach-item"
            style={{
              display: 'flex',
              gap: 'var(--sp-md)',
              alignItems: 'baseline',
              borderTop: '1px solid var(--border-soft)',
              padding: 'var(--sp-md) 0',
            }}
          >
            <span
              className="profile-approach-label"
              style={{
                font: 'var(--fw-regular) 0.875rem/1.42857 var(--font-mono)',
                color: 'var(--warning)',
                width: 220,
                flex: 'none',
              }}
            >
              {entry.name}
            </span>
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, color: 'var(--fg-2)', maxWidth: '68ch' }}>{entry.tradeoff}</p>
            </div>
            <a
              href={routeToHash('detail', entry.id)}
              aria-label={`Open project: ${entry.name}`}
              onClick={(e) => {
                if (!isPlainClick(e)) return;
                e.preventDefault();
                onOpen(entry.id);
              }}
              style={{
                font: 'var(--fw-regular) 0.8125rem/1.4 var(--font-mono)',
                color: 'var(--accent)',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                flex: 'none',
              }}
            >
              Open project →
            </a>
          </article>
        ))}
      </div>
      <div style={{ marginTop: 'var(--sp-lg)' }}>
        <Button icon={<img src={`${IC}/arrow--right.svg`} alt="" />} onClick={() => onNav('home')}>
          View public projects
        </Button>
      </div>
    </section>
  );
}

// Five labeled rows (problem, contribution, tradeoff, measured result,
// reproducible link) for the CASE_STUDIES entry of one system. Mirrors the
// label/description row pattern Stance already uses below, so a case study
// reads as part of the same design language rather than a bolted-on block.
function CaseStudyRows({ cs }) {
  const rows = [
    ['Problem', cs.problem],
    ['Contribution', cs.contribution],
    ['Tradeoff', cs.tradeoff],
    ['Measured result', cs.result],
  ];
  return (
    <div style={{ paddingTop: 'var(--sp-md)', display: 'flex', flexDirection: 'column', gap: 'var(--sp-md)', maxWidth: '68ch' }}>
      {rows.map(([t, d]) => (
        <div className="profile-approach-item" key={t} style={{ display: 'flex', gap: 'var(--sp-sm)', borderTop: '1px solid var(--border-soft)', paddingTop: 'var(--sp-sm)' }}>
          <span className="profile-approach-label" style={{ font: 'var(--fw-regular) 0.75rem/1.33333 var(--font-mono)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--warning)', width: 130, flex: 'none' }}>{t}</span>
          <span style={{ color: 'var(--fg-2)' }}>{d}</span>
        </div>
      ))}
      <a href={cs.link.href} target="_blank" rel="noopener" style={{ font: 'var(--fw-regular) 0.8125rem/1.4 var(--font-mono)', color: 'var(--accent)', textDecoration: 'none' }}>
        → Reproduce: {cs.link.label}
      </a>
    </div>
  );
}

// ===================================================================
// SYSTEM DETAIL — stats + Overview/Approach/Case study tabs + prev/next
// ===================================================================
function SystemDetail({ system, onBack, onOpen }) {
  const s = system;
  const idx = SYSTEMS.findIndex((x) => x.id === s.id);
  // Stats are real values already in repo-data.jsx (language, status) — no
  // fabricated test counts, latencies, or build times. Absent stats are
  // omitted rather than filled with the kit's placeholder numbers.
  const stats = [['language', s.lang], s.status ? ['status', s.status] : null].filter(Boolean);
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <div style={{ padding: 'var(--sp-lg) var(--profile-gutter, var(--sp-xl)) 0' }}>
        <button onClick={onBack} style={{
          appearance: 'none', background: 'transparent', border: 'none', cursor: 'pointer',
          display: 'inline-flex', alignItems: 'center', gap: 8, padding: 0,
          font: 'var(--fw-regular) 0.75rem/1.33333 var(--font-mono)', color: 'var(--accent)',
        }}>
          <img src={`${IC}/arrow--left.svg`} style={{ width: 14, height: 14, filter: 'invert(59%) sepia(75%) saturate(1500%) hue-rotate(177deg)' }} alt="" />
          all projects
        </button>
        <div className="profile-detail-heading" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginTop: 'var(--sp-md)' }}>
          <div>
            <div style={{ font: 'var(--fw-regular) 0.75rem/1.33333 var(--font-mono)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: s.tier ? `var(--tier-${s.tier})` : 'var(--fg-2)', marginBottom: 'var(--sp-xs)' }}>{s.eyebrow}</div>
            <h1 style={{ font: '300 2.625rem/1.199 var(--font-display)', margin: 0 }}>{s.name}</h1>
          </div>
          <div className="profile-detail-actions" style={{ display: 'flex', gap: 'var(--sp-sm)' }}>
            {s.repo && (
              <Button variant="secondary" icon={<img src={`${IC}/launch.svg`} style={inv} alt="" />} href={s.repo}>
                View source
              </Button>
            )}
            {s.url && s.url !== s.repo && (
              <Button icon={<img src={`${IC}/play.svg`} alt="" />} href={s.url}>Open project</Button>
            )}
          </div>
        </div>
        {stats.length > 0 && (
          <div style={{ display: 'flex', gap: 'var(--sp-xl)', margin: 'var(--sp-md) 0' }}>
            {stats.map(([k, v]) => (
              <div key={k} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ font: '400 2rem/1.25 var(--font-mono)', color: 'var(--fg-1)' }}>{v}</span>
                <span style={{ font: 'var(--fw-regular) 0.75rem/1.33333 var(--font-mono)', color: 'var(--fg-2)' }}>{k}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <div style={{ padding: '0 var(--profile-gutter, var(--sp-xl)) var(--sp-xl)' }}>
        <Tabs key={s.id} tabs={[
          {
            label: 'Overview',
            content: (
              <div style={{ paddingTop: 'var(--sp-md)' }}>
                <p style={{ fontSize: '1rem', lineHeight: 1.5, fontFamily: 'var(--font-display)', color: 'var(--fg-2)', margin: '0 0 var(--sp-md)', maxWidth: '58ch' }}>{s.blurb}</p>
              </div>
            ),
          },
          {
            label: 'Approach',
            content: (
              <p style={{ margin: 0, paddingTop: 'var(--sp-md)', color: 'var(--fg-2)', maxWidth: '64ch' }}>
                {s.arch}
              </p>
            ),
          },
          ...(CASE_STUDIES[s.id] ? [{
            label: 'Case study',
            content: <CaseStudyRows cs={CASE_STUDIES[s.id]} />,
          }] : []),
        ]} />
      </div>
      <div style={{ borderTop: '1px solid var(--border-soft)', padding: 'var(--sp-sm) var(--profile-gutter, var(--sp-xl))', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--sp-sm)' }}>
        {idx > 0 ? (
          <Button variant="ghost" onClick={() => onOpen(SYSTEMS[idx - 1].id)}>← {SYSTEMS[idx - 1].name}</Button>
        ) : <span></span>}
        {idx < SYSTEMS.length - 1 ? (
          <Button variant="ghost" onClick={() => onOpen(SYSTEMS[idx + 1].id)}>{SYSTEMS[idx + 1].name} →</Button>
        ) : <span></span>}
      </div>
    </div>
  );
}

// ===================================================================
// EVIDENCE LINKS — replaces the old language-count bar. A repo-count ratio
// of Python vs. TypeScript told a visitor nothing about whether the work
// holds up; these four link straight to a committed, reproducible artifact
// instead (three overlap with CASE_STUDIES above; GroundKit's entry is
// honest about carrying no number, matching its README's own policy of
// never hardcoding a metric that could go stale).
// ===================================================================
function EvidenceLinks() {
  const items = [
    {
      id: 'agentic-runtime-platform',
      href: CASE_STUDIES['agentic-runtime-platform'].link.href,
      label: CASE_STUDIES['agentic-runtime-platform'].headline,
      sub: 'ARP load report, built from committed k6 JSON. Rerun it with load/run_load.sh',
    },
    {
      id: 'agentic-evalkit',
      href: CASE_STUDIES['agentic-evalkit'].link.href,
      label: CASE_STUDIES['agentic-evalkit'].headline,
      sub: "EvalKit's agent-workflow eval report, run against ARP's reviewer agent",
    },
    {
      id: 'financial-scenario-engine',
      href: CASE_STUDIES['financial-scenario-engine'].link.href,
      label: CASE_STUDIES['financial-scenario-engine'].headline,
      sub: 'FSE intent-parsing eval, gated nightly in CI. Run it with npm run eval:intent',
    },
    {
      id: 'groundkit',
      href: 'https://github.com/tafreeman/groundkit#choosing-a-search-mode',
      label: 'Hybrid search scored above the BM25 baseline on the test set. Scores are not copied here, so they cannot go stale',
      sub: 'GroundKit eval harness. Run it with uv run grk eval --dense',
    },
  ];
  return (
    <section style={{ background: 'var(--bg-deep)', padding: 'var(--sp-lg) var(--profile-gutter, var(--sp-xl))', borderTop: '1px solid var(--border-soft)' }}>
      <div style={{ font: 'var(--fw-regular) 0.75rem/1.33333 var(--font-mono)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--fg-2)', marginBottom: 'var(--sp-sm)' }}>
        Evidence, not a language count
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 'var(--sp-md)' }}>
        {items.map((it) => (
          <a key={it.id} href={it.href} target="_blank" rel="noopener" style={{ display: 'block', textDecoration: 'none', borderTop: '1px solid var(--border-soft)', paddingTop: 'var(--sp-sm)' }}>
            <div style={{ color: 'var(--fg-1)', fontSize: 13, lineHeight: 1.4 }}>{it.label}</div>
            <div style={{ color: 'var(--fg-2)', fontSize: 12, fontFamily: 'var(--font-mono)', marginTop: 4 }}>{it.sub} ↗</div>
          </a>
        ))}
      </div>
    </section>
  );
}

// Visible contact route — both links are already published on this same
// site (README.md, and the Header's GitHub button), never sourced from
// anywhere private.
function ContactBar() {
  const linkStyle = { font: 'var(--fw-regular) 0.8125rem/1.4 var(--font-mono)', color: 'var(--accent)', textDecoration: 'none' };
  return (
    <section style={{ background: 'var(--bg)', borderTop: '1px solid var(--border-soft)', padding: 'var(--sp-md) var(--profile-gutter, var(--sp-xl))', display: 'flex', gap: 'var(--sp-lg)', flexWrap: 'wrap', alignItems: 'center' }}>
      <span style={{ font: 'var(--fw-regular) 0.75rem/1.33333 var(--font-mono)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--fg-2)' }}>Contact</span>
      <a href="https://www.linkedin.com/in/engineer-af/" target="_blank" rel="noopener" style={linkStyle}>LinkedIn ↗</a>
      <a href={PROFILE_GH} target="_blank" rel="noopener" style={linkStyle}>GitHub ↗</a>
    </section>
  );
}

function Footer({ onNav }) {
  return (
    <footer className="profile-footer" style={{ background: 'var(--bg-deep)', borderTop: '1px solid var(--border-soft)', padding: 'var(--sp-md) var(--profile-gutter, var(--sp-xl))', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Wordmark onNav={onNav} />
      <span style={{ font: 'var(--fw-regular) 0.75rem/1.33333 var(--font-mono)', color: 'var(--fg-2)' }}>© {new Date().getFullYear()} Andy Freeman · public AI engineering portfolio</span>
    </footer>
  );
}

// ===================================================================
// PAGE
// ===================================================================
function ProfilePage() {
  const [route, setRoute] = React.useState(() => parseRoute(window.location.hash));
  const { view, systemId } = route;

  const navigate = (target, id) => {
    const next = target === 'detail' && id && SYSTEMS.some((x) => x.id === id)
      ? { view: 'detail', systemId: id }
      : target === 'stance'
        ? { view: 'stance', systemId: null }
        : { view: 'home', systemId: null };
    const nextHash = routeToHash(next.view, next.systemId);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(next);
    window.scrollTo(0, 0);
  };

  const open = (id) => navigate('detail', id);
  const nav = (target, id) => navigate(target, id);
  const system = SYSTEMS.find((x) => x.id === systemId);

  React.useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRoute(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  React.useEffect(() => {
    if (view === 'detail' && system) {
      document.title = `${system.name} — Andy Freeman`;
    } else if (view === 'stance') {
      document.title = 'Approach — Andy Freeman';
    } else {
      document.title = DEFAULT_TITLE;
    }
  }, [view, system]);

  React.useEffect(() => {
    // Console is a single fixed dark palette — no mode/accent switching. Keep
    // the two attributes pinned on <html> so tokens always resolve consistently.
    const root = document.documentElement;
    root.setAttribute('data-mode', 'dark');
    root.setAttribute('data-accent', 'console');
  }, []);

  return (
    <div data-screen-label={view === 'detail' ? `Project detail — ${system && system.name}` : view === 'stance' ? 'Approach' : 'Home'}>
      <Header view={view} onNav={nav} />
      {view === 'detail' && system ? (
        <SystemDetail key={system.id} system={system} onBack={() => nav('home')} onOpen={open} />
      ) : view === 'stance' ? (
        <React.Fragment><Stance /><HorizonRule /><TradeoffsInPractice onOpen={open} onNav={nav} /></React.Fragment>
      ) : (
        <React.Fragment><Hero onNav={nav} /><ProofPoint /><HorizonRule /><SystemsIndex onOpen={open} /><ReadingPaths onOpen={open} /><EvidenceLinks /></React.Fragment>
      )}
      <ContactBar />
      <Footer onNav={nav} />
    </div>
  );
}

window.ProfilePage = ProfilePage;
