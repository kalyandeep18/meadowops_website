import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import arCss from "../styles/agentrecordz.css?url";

// Project links: every GitHub / npm button on the page uses these.
const REPO_URL = "https://github.com/MeadowOps/agent-recordz";
const NPM_URL = "https://www.npmjs.com/package/agentrecordz";
const LOGOS = "/agentrecordz/logos";

const TITLE = "AgentRecordz | Loom for AI Agents — by MeadowOps";
const DESCRIPTION =
  "AgentRecordz is an open-source recorder for AI agents. Capture every click, command and decision from Claude Code, Codex, Antigravity, Playwright and browser agents, then replay and share it like a Loom.";

export const Route = createFileRoute("/agentrecordz")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/agentrecordz" },
    ],
    links: [
      { rel: "canonical", href: "/agentrecordz" },
      { rel: "icon", type: "image/svg+xml", href: "/agentrecordz/logo-mark.svg" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap",
      },
      { rel: "stylesheet", href: arCss },
    ],
  }),
  component: AgentRecordzPage,
});

/* ---------- Small icon helpers (shared SVG sprite) ---------- */
function Use({ id, style }: { id: string; style?: CSSProperties }) {
  return (
    <svg style={style} aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}

function Tick() {
  return (
    <span className="tick">
      <Use id="ar-check" />
    </span>
  );
}

function CopyCmd({ cmd, className }: { cmd: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className={`cmd${className ? ` ${className}` : ""}`}>
      <span>
        <span className="p">$</span> {cmd}
      </span>
      <button
        type="button"
        className="copy"
        aria-label="Copy command"
        onClick={() => {
          void navigator.clipboard?.writeText(cmd);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1400);
        }}
      >
        {copied ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m5 12.5 4.5 4.5L19 7.5"
            />
          </svg>
        ) : (
          <Use id="ar-copy" />
        )}
      </button>
    </div>
  );
}

function Ext({
  href,
  className,
  style,
  children,
}: {
  href: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <a href={href} className={className} style={style} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/* ---------- Page ---------- */
function AgentRecordzPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeEv, setActiveEv] = useState(2);
  const [tab, setTab] = useState<"claude" | "codex" | "ag" | "pw">("claude");
  const [stars, setStars] = useState<string | null>(null);

  // Cycle the active event in the mockup timeline
  useEffect(() => {
    const id = window.setInterval(() => setActiveEv((i) => (i + 1) % 5), 1600);
    return () => window.clearInterval(id);
  }, []);

  // Scroll reveal
  useEffect(() => {
    const els = rootRef.current?.querySelectorAll<HTMLElement>(".rv");
    if (!els) return;
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el, n) => {
      el.style.transitionDelay = `${(n % 3) * 80}ms`;
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Live star count from GitHub (silently skipped if unavailable)
  useEffect(() => {
    const m = REPO_URL.match(/github\.com\/([^/]+\/[^/]+)/);
    if (!m) return;
    fetch(`https://api.github.com/repos/${m[1]}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { stargazers_count?: number } | null) => {
        const n = d?.stargazers_count;
        if (!n) return;
        setStars(n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n));
      })
      .catch(() => {});
  }, []);

  const events: { t: string; k: string; a?: boolean; d: string }[] = [
    { t: "00:02", k: "think", d: "Plan: open checkout, test coupon" },
    { t: "00:05", k: "nav", d: "/cart → /checkout" },
    { t: "00:09", k: "type", a: true, d: "Filled coupon field" },
    { t: "00:12", k: "click", a: true, d: "“Apply” button" },
    { t: "00:14", k: "tool", d: "stop_recording ✓ saved" },
  ];

  const integrations = [
    { src: "claude-code.svg", name: "Claude Code" },
    { src: "codex.svg", name: "Codex" },
    { src: "antigravity.svg", name: "Antigravity" },
    { src: "playwright.svg", name: "Playwright (Python)" },
    { src: "langchain.svg", name: "LangChain" },
    { src: "crewai.svg", name: "CrewAI" },
    { src: "browser-use.png", name: "browser-use" },
  ];

  return (
    <div className="ar" ref={rootRef}>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="ar-logo" viewBox="0 0 48 48">
            <circle
              cx="18"
              cy="18"
              r="14"
              fill="none"
              stroke="#EE6A2C"
              strokeWidth="2.5"
              strokeOpacity=".28"
            />
            <circle cx="18" cy="18" r="9" fill="#EE6A2C" />
            <path
              d="M20 20 L41 28.5 L32.2 31.4 L37.6 40.6 L33.6 42.9 L28.2 33.6 L22 39.6 Z"
              fill="currentColor"
              stroke="var(--logo-stroke,#F3F1EA)"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
          </symbol>
          <symbol id="ar-gh" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"
            />
          </symbol>
          <symbol id="ar-star" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="m12 2.5 2.9 6.06 6.6.8-4.86 4.56 1.24 6.58L12 17.3l-5.88 3.2 1.24-6.58L2.5 9.36l6.6-.8L12 2.5Z"
            />
          </symbol>
          <symbol id="ar-arrow" viewBox="0 0 24 24">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M7 17 17 7M8 7h9v9"
            />
          </symbol>
          <symbol id="ar-check" viewBox="0 0 24 24">
            <path
              fill="none"
              stroke="#fff"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m5 12.5 4.5 4.5L19 7.5"
            />
          </symbol>
          <symbol id="ar-npm" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M2 7h20v9h-10v1.5H7V16H2V7Zm1.6 7.4h2V9.6h1.3v4.8h1.3V8.6H3.6v5.8Zm5.9-5.8v7.4h2.6v-1.6h2.6V8.6H9.5Zm2.6 1h1.3v3.8h-1.3V9.6Zm3.9-1v5.8h2V9.6h1.3v4.8h1.3V9.6h1.3v4.8h1.3V8.6H16Z"
            />
          </symbol>
          <symbol id="ar-copy" viewBox="0 0 24 24">
            <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <rect x="8" y="8" width="12" height="12" rx="3" />
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
            </g>
          </symbol>
        </defs>
      </svg>

      <header className="ar-header">
        <nav className="nav" aria-label="Main">
          <a href="#top" className="brand" aria-label="AgentRecordz home">
            <Use id="ar-logo" style={{ color: "var(--ink)" }} />
            <span>
              Agent<span className="accent">Recordz</span>
            </span>
          </a>
          <div className="nav-links">
            <a href="#how">How it works</a>
            <a href="#features">Features</a>
            <a href="#integrations">Integrations</a>
            <a href="#quickstart">Quickstart</a>
            <Ext href={NPM_URL}>npm</Ext>
          </div>
          <Ext href={REPO_URL} className="btn btn-ink">
            <Use id="ar-gh" />
            <span className="label">Star on GitHub</span>
            {stars && <span className="star-count">★ {stars}</span>}
          </Ext>
        </nav>
      </header>

      <main id="top">
        {/* ================= HERO ================= */}
        <section className="hero">
          <div className="wrap">
            <div className="badge">
              <span className="rec-dot" />
              Open source · Apache 2.0 · Alpha
            </div>
            <h1>
              Hit record on
              <br />
              your AI agents.
              <span className="l2">
                Watch what they <span className="accent">actually</span> did.
              </span>
            </h1>
            <p className="lead">
              AgentRecordz is <b>Loom for AI agents.</b> It records every step your agent takes in
              the browser, so you can replay the run like a video, see what went wrong and send it
              to anyone as one file.
            </p>
            <div className="hero-ctas">
              <Ext href={REPO_URL} className="btn btn-accent btn-lg">
                <Use id="ar-gh" />
                View on GitHub <Use id="ar-arrow" />
              </Ext>
              <CopyCmd cmd="npx agentrecordz doctor" />
            </div>
            <p className="hero-note">
              Needs Node.js 18+ and Python 3.10+ · Runs locally, nothing uploaded ·{" "}
              <Ext href={NPM_URL}>View on npm ↗</Ext>
            </p>

            {/* Product mockup */}
            <div className="player rv" aria-hidden="true">
              <div className="player-top">
                <span className="dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="url">agentrecordz view run_3f9a1c2b7d</span>
                <span className="rec-chip">
                  <span className="rec-dot" />
                  REC
                </span>
              </div>
              <div className="stage">
                <div className="screen">
                  <div className="fake-h" />
                  <div className="fake-p" style={{ width: "72%" }} />
                  <div className="fake-p" style={{ width: "58%" }} />
                  <div className="fake-grid">
                    <div className="fake-card" />
                    <div className="fake-card" />
                    <div className="fake-card" />
                  </div>
                  <div className="fake-input">
                    <span className="typed">coupon: LAUNCH20 ✓ apply</span>
                  </div>
                  <div className="fake-btn" />
                  <span className="click-ring" />
                  <svg className="cursor" viewBox="0 0 24 24">
                    <path
                      d="M3 2.5 20.5 10l-7.4 2.3L10.6 20Z"
                      fill="#0A0A0A"
                      stroke="#fff"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="log">
                  <div className="log-h">
                    <span>Agent timeline</span>
                    <span>Claude Code</span>
                  </div>
                  {events.map((e, i) => (
                    <div key={e.t} className={`ev${i === activeEv ? " on" : ""}`}>
                      <span className="t">{e.t}</span>
                      <div className="d">
                        <span className={`k${e.a ? " a" : ""}`}>{e.k}</span> {e.d}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="timeline">
                <span className="play">
                  <svg viewBox="0 0 12 12">
                    <path d="M2 1v10l9-5z" fill="#fff" />
                  </svg>
                </span>
                <div className="track">
                  <div className="fill" />
                  {[12, 30, 52, 66, 84].map((l) => (
                    <span key={l} className="mk" style={{ left: `${l}%` }} />
                  ))}
                </div>
                <span className="tc">00:14 / 00:18</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= INTEGRATIONS ================= */}
        <section className="works" id="integrations">
          <div className="wrap">
            <p>Plugs into the agents you already use</p>
            <div className="chips rv">
              {integrations.map((x) => (
                <span key={x.name} className="chip">
                  <img src={`${LOGOS}/${x.src}`} alt="" width={24} height={24} />
                  {x.name}
                </span>
              ))}
              <span className="chip more">
                <img src={`${LOGOS}/mcp.svg`} alt="" width={20} height={20} />+ other MCP clients
              </span>
            </div>
          </div>
        </section>

        {/* ================= PROBLEM (dark) ================= */}
        <section className="section ar-dark">
          <div className="wrap" style={{ position: "relative" }}>
            <div className="eyebrow">The problem</div>
            <h2>
              Your agent ran for 20 minutes.
              <br />
              <span className="g">All you got was a wall of logs.</span>
            </h2>
            <p className="lead" style={{ marginTop: 20 }}>
              Agents work out of sight. When one breaks something, or gets something right, you
              can't see how it happened or show anyone else.
            </p>
            <div className="compare">
              <div className="pane bad rv">
                <h3>Without AgentRecordz</h3>
                <div className="logwall">
                  {[
                    "[tool_use] read_file src/checkout/cart.ts",
                    "[tool_result] 2,184 tokens",
                    "[assistant] Let me check the coupon logic…",
                    "[tool_use] bash: npm test -- checkout",
                    "[tool_result] FAIL  coupon.spec.ts (3 failed)",
                    "[tool_use] edit_file src/checkout/coupon.ts",
                    "[tool_result] ok",
                    '[playwright] page.goto("/checkout")',
                    '[playwright] locator("#coupon").fill(…)',
                    "[tool_use] bash: npm test -- checkout",
                    "[tool_result] PASS  coupon.spec.ts",
                  ].map((l, i) => (
                    <div key={i}>{l}</div>
                  ))}
                </div>
              </div>
              <div className="pane good rv">
                <h3>
                  <span className="rec-dot" />
                  With AgentRecordz
                </h3>
                <div className="rows">
                  {[
                    "One video-style replay of the whole run",
                    "Every step in order, each with its screenshot",
                    "Screenshots, actions and reasoning in sync",
                    "One HTML file you can drop into a PR or Slack",
                    "Find the exact step where it went wrong",
                  ].map((t) => (
                    <div key={t} className="row">
                      <Tick />
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= HOW IT WORKS ================= */}
        <section className="section" id="how">
          <div className="wrap">
            <div className="eyebrow">How it works</div>
            <h2>
              Install it, <span className="accent">record</span> a run, replay it.
            </h2>
            <div className="steps">
              <div className="card rv">
                <span className="num">01</span>
                <div className="ico">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m4 17 6-6-6-6M12 19h8" />
                  </svg>
                </div>
                <h3>Install</h3>
                <p>
                  Run <code>npx agentrecordz doctor</code>. It sets up everything it needs and tells
                  you if anything is missing. No account, no cloud.
                </p>
              </div>
              <div className="card rv">
                <span className="num">02</span>
                <div className="ico">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="5" fill="currentColor" />
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      opacity=".5"
                    />
                  </svg>
                </div>
                <h3>Record</h3>
                <p>
                  Connect your agent with <code>agentrecordz setup claude-code</code>, then ask it
                  to use a browser. Recording starts on the first browser step.
                </p>
              </div>
              <div className="card rv">
                <span className="num">03</span>
                <div className="ico">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1" />
                  </svg>
                </div>
                <h3>Replay &amp; share</h3>
                <p>
                  <code>agentrecordz view</code> replays it step by step.{" "}
                  <code>agentrecordz export</code> saves one HTML file you can send to anyone.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FEATURES ================= */}
        <section className="section feat-section" id="features">
          <div className="wrap">
            <div className="eyebrow">Why teams use it</div>
            <h2>
              Everything you need to <span className="accent">trust</span> what your agents ship.
            </h2>
            <div className="features">
              <Feature
                title="Every step captured"
                text="A screenshot of each step, plus clicks, typing and tool calls, on one timeline."
                icon={
                  <>
                    <rect x="3" y="4" width="18" height="13" rx="3" />
                    <path d="M8 21h8" />
                  </>
                }
              />
              <Feature
                title="See its reasoning"
                text="See the agent's thinking next to each action, so you know why it did something."
                icon={<path d="M12 3a6 6 0 0 0-3.5 10.9V17h7v-3.1A6 6 0 0 0 12 3ZM9.5 21h5" />}
              />
              <Feature
                title="Step-by-step replay"
                text="Go through the run one step at a time and find where it went wrong."
                icon={<path d="M3 12h4l3-8 4 16 3-8h4" />}
              />
              <Feature
                title="Local-first"
                text="Recordings stay on your computer. Text typed into password, card and token fields is never stored."
                icon={
                  <>
                    <rect x="4" y="10" width="16" height="11" rx="3" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </>
                }
              />
              <Feature
                title="Export anywhere"
                text="Export one self-contained HTML file or a .zip. It opens in any browser."
                icon={<path d="M4 12h16M4 6h16M4 18h9" />}
              />
              <Feature
                title="Open & hackable"
                text="Apache 2.0. Works with any MCP client, or log steps from your own Python code."
                icon={
                  <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />
                }
              />
            </div>
            <div className="swap">
              {[
                ["black-box runs", "full replays"],
                ["“it worked on my agent”", "shareable proof"],
                ["hours of log-digging", "seconds to the bug"],
              ].map(([from, to]) => (
                <div key={from} className="swap-row">
                  <span className="pill">{from}</span>
                  <span className="arrow">→</span>
                  <span className="pill a">{to}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= QUICKSTART ================= */}
        <section className="section" id="quickstart">
          <div className="wrap qs">
            <div>
              <div className="eyebrow">Quickstart</div>
              <h2>
                Your first recording in <span className="accent">four steps.</span>
              </h2>
              <p className="lead" style={{ marginTop: 20 }}>
                Connect your agent once, ask it to do some browser work, then replay it.
                AgentRecordz saves every step for you.
              </p>
              <Ext href={REPO_URL} className="btn btn-ink btn-lg" style={{ marginTop: 32 }}>
                <Use id="ar-gh" />
                Read the docs on GitHub <Use id="ar-arrow" />
              </Ext>
            </div>
            <div className="code rv">
              <div className="tabs" role="tablist">
                {(
                  [
                    ["claude", "Claude Code"],
                    ["codex", "Codex"],
                    ["ag", "Antigravity"],
                    ["pw", "Playwright"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={tab === id}
                    className={`tab${tab === id ? " on" : ""}`}
                    onClick={() => setTab(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {tab === "claude" && (
                <pre>
                  <C># 1. check your install</C>
                  {"\n"}
                  <P>$</P> npx agentrecordz <S>doctor</S>
                  {"\n\n"}
                  <C># 2. connect Claude Code (run in your project)</C>
                  {"\n"}
                  <P>$</P> npx agentrecordz <S>setup claude-code</S>
                  {"\n\n"}
                  <C># 3. restart Claude Code, ask it to use a browser</C>
                  {"\n"}
                  <P>●</P> recording… run_3f9a1c2b7d
                  {"\n\n"}
                  <C># 4. replay it</C>
                  {"\n"}
                  <P>$</P> npx agentrecordz <S>view</S>
                </pre>
              )}
              {tab === "codex" && (
                <pre>
                  <C># connect Codex (add --user for all projects)</C>
                  {"\n"}
                  <P>$</P> npx agentrecordz <S>setup codex</S>
                  {"\n\n"}
                  <C># record every browser task automatically</C>
                  {"\n"}
                  <P>$</P> npx agentrecordz <S>setup codex --always</S>
                  {"\n\n"}
                  <C># replay, or save as one .html file</C>
                  {"\n"}
                  <P>$</P> npx agentrecordz <S>view</S>
                  {"\n"}
                  <P>$</P> npx agentrecordz <S>export</S>
                </pre>
              )}
              {tab === "ag" && (
                <pre>
                  <C># connect Antigravity</C>
                  {"\n"}
                  <P>$</P> npx agentrecordz <S>setup antigravity</S>
                  {"\n\n"}
                  <C># restart Antigravity, ask for browser work</C>
                  {"\n"}
                  <C># then list and replay your recordings</C>
                  {"\n"}
                  <P>$</P> npx agentrecordz <S>list</S>
                  {"\n"}
                  <P>$</P> npx agentrecordz <S>view</S>
                </pre>
              )}
              {tab === "pw" && (
                <pre>
                  <P>import</P> agentrecordz
                  {"\n"}
                  <P>from</P> playwright.sync_api <P>import</P> sync_playwright
                  {"\n\n"}
                  <P>with</P> sync_playwright() <P>as</P> p:
                  {"\n"}
                  {"    "}page = p.chromium.launch().new_page()
                  {"\n"}
                  {"    "}
                  <P>with</P> agentrecordz.record(task_name=<S>"Search"</S>, page=page) <P>as</P> s:
                  {"\n"}
                  {"        "}s.log_thought(<S>"Opening Wikipedia"</S>){"\n"}
                  {"        "}page.goto(<S>"https://wikipedia.org"</S>){"\n\n"}
                  <C># then: agentrecordz view</C>
                </pre>
              )}
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="wrap">
          <div className="cta rv">
            <h2>
              Your agents are already working.
              <br />
              <span className="accent">Start watching.</span>
            </h2>
            <p className="lead">
              Free and open source. Install it from npm in one command, star the repo or open an
              issue.
            </p>
            <div className="btns">
              <Ext href={REPO_URL} className="btn btn-accent btn-lg">
                <Use id="ar-star" />
                Star on GitHub <Use id="ar-arrow" />
              </Ext>
              <Ext href={NPM_URL} className="btn btn-lg btn-outline">
                <Use id="ar-npm" style={{ color: "#CB3837" }} />
                Install from npm
              </Ext>
            </div>
            <CopyCmd cmd="npx agentrecordz doctor" />
            <small>Record clearly. Debug faster. Ship with proof.</small>
          </div>
        </section>
      </main>

      <footer className="ar-footer">
        <div className="wrap">
          <div className="foot">
            <div>
              <a href="#top" className="brand" style={{ "--logo-stroke": "#000" } as CSSProperties}>
                <Use id="ar-logo" style={{ color: "var(--cream)" }} />
                <span>
                  Agent<span className="accent">Recordz</span>
                </span>
              </a>
              <p>
                The open-source recorder for AI agents. Record and replay browser runs from Claude
                Code, Codex, Antigravity and Playwright (Python).
              </p>
            </div>
            <div className="cols">
              <div>
                <h4>Product</h4>
                <ul>
                  <li>
                    <a href="#how">How it works</a>
                  </li>
                  <li>
                    <a href="#features">Features</a>
                  </li>
                  <li>
                    <a href="#quickstart">Quickstart</a>
                  </li>
                </ul>
              </div>
              <div>
                <h4>Open source</h4>
                <ul>
                  <li>
                    <Ext href={REPO_URL}>GitHub</Ext>
                  </li>
                  <li>
                    <Ext href={`${REPO_URL}/issues`}>Issues</Ext>
                  </li>
                  <li>
                    <Ext href={NPM_URL}>npm package</Ext>
                  </li>
                  <li>
                    <Ext href={`${REPO_URL}/blob/main/CONTRIBUTING.md`}>Contributing</Ext>
                  </li>
                </ul>
              </div>
              <div>
                <h4>Made by</h4>
                <ul>
                  <li>
                    <Link to="/">MeadowOps</Link>
                  </li>
                  <li>
                    <Link to="/products" hash="products">
                      All products
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="foot-bottom">
            <span>© 2026 AgentRecordz · Apache 2.0 License</span>
            <span>Record clearly. Debug faster. Ship with proof.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Feature({ title, text, icon }: { title: string; text: string; icon: ReactNode }) {
  return (
    <div className="feature rv">
      <div className="fi">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          {icon}
        </svg>
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

/* Code-block colour spans */
const C = ({ children }: { children: ReactNode }) => <span className="c">{children}</span>;
const P = ({ children }: { children: ReactNode }) => <span className="p">{children}</span>;
const S = ({ children }: { children: ReactNode }) => <span className="s">{children}</span>;
