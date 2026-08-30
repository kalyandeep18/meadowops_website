import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Reveal";

export type CaseStudy = {
  id: string;
  client: string;
  sector: string;
  metricNumber: string;
  metricText: string;
  summary: string;
  challenge: string[];
  built: string[];
  outcome: string[];
  results: string[];
  cardChips: string[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "fyaim",
    client: "FYAIM",
    sector: "AI Tool Discovery",
    metricNumber: "80%",
    metricText: "less manual work",
    summary:
      "FYAIM was spending around 4 hours every day keeping its AI model database updated. We built an AI agent system that now handles the work end to end, leaving the founder with just 20–30 minutes of review each day.",
    challenge: [
      "New AI models don't launch on a schedule. Some week it's three releases from three different labs, some week it's nothing. Before this system existed, keeping FYAIM's database current meant sitting down, manually checking OpenRouter, HuggingFace, Twitter, and half a dozen official blogs, and hand-typing 25+ fields per model into Airtable — pricing, context window, benchmark scores, capabilities, all of it.",
      "That doesn't scale. Miss a week and the database goes stale. Miss a release and a recommendation engine is quietly working off incomplete data. And the whole point of FYAIM is to tell people which AI model to use — it can't do that well if it doesn't know what's out there.",
      "We needed something that would notice new models on its own, without anyone remembering to go look.",
    ],
    built: [
      "A six-agent pipeline that runs every six hours and does the job end to end: find candidates, verify they're real, pull the full spec sheet, check for duplicates, write clean records to Airtable, and report back what it did.",
      "The discovery step is grounded in live data, not guesswork. It pulls HuggingFace's actual model catalog, filters to recent releases from a known set of labs, and only then hands that to an LLM to structure — asking a model to recall new releases from memory turned out to just return nothing useful, so we fixed that by giving it something real to reason over instead.",
      "Every LLM call in the system runs through a three-model fallback chain on OpenRouter's free tier. If one model is rate-limited or down, it silently switches to the next one and keeps going. The whole thing runs on GitHub Actions, completely free, no server to manage.",
      "Nothing goes live automatically. Every model this system finds lands in Airtable tagged \"pending review\" — a human still has the final say before it reaches the actual recommendation engine.",
    ],
    outcome: [
      "The biggest win isn't that the system can find AI models. It's that the founder no longer has to spend 4 hours every day doing it himself.",
      "What was once a 100% manual process is now around 80% automated. The agents handle the research, verification, enrichment, duplicate checks, and Airtable updates. The founder only steps in for the final 20% — reviewing the logs, checking what was found, and closing the loop.",
      "That means 4 hours of daily work has come down to just 20–30 minutes.",
      "Instead of remembering to check six different sources, going through every model, and maintaining the database himself, he now gets a clear report of what the system found and what it did — and makes the final call from there.",
      "The system runs every six hours, costs nothing to operate, and keeps working without someone having to sit down and start the process manually.",
      "From 4 hours of execution to 20–30 minutes of review. From doing the work to simply checking the work.",
      "That's the real outcome: FYAIM gets a backend process that keeps running, while the founder gets those hours back to focus on the product instead of maintaining it.",
    ],
    results: ["80% LESS MANUAL WORK", "4 HRS → 20-30 MIN/DAY", "ZERO OPERATING COST"],
    cardChips: ["4 hrs → 20–30 min/day", "Zero operating cost"],
  },
  {
    id: "verabloom-studio",
    client: "Verabloom Studio",
    sector: "B2B Services",
    metricNumber: "3x",
    metricText: "faster onboarding",
    summary:
      "A growing services studio was losing days on client onboarding and proposal prep. We mapped where the time actually went, then built the two systems that removed most of it.",
    challenge: [
      "Client onboarding and proposal preparation required manual input from senior team members for every single pitch.",
      "Information was scattered across chat threads and docs, creating delays and inconsistent client experiences during kickoff.",
    ],
    built: [
      "An automated onboarding portal that captures client requirements, validates intake data, and auto-generates proposals.",
      "A centralized workflow that updates team members and triggers project kickoffs without manual intervention.",
    ],
    outcome: [
      "Onboarding time was cut by 3x, allowing the team to handle triple the client volume while taking the founder off the critical path.",
      "Proposals are now generated in a single pass with zero manual back-and-forth.",
    ],
    results: ["3X FASTER ONBOARDING", "PROPOSALS IN ONE PASS", "FOUNDER OFF THE CRITICAL PATH"],
    cardChips: ["Proposals in one pass", "Founder off the critical path"],
  },
];

export function BuiltByUsSection() {
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (activeStudy) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeStudy]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveStudy(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section
      id="built-by-us"
      className="relative scroll-mt-24 border-t border-border overflow-hidden py-24 sm:py-32"
    >
      {/* Background Orange Ambient Glows */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-accent/15 blur-3xl sm:h-[450px] sm:w-[450px]" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Built by Us
              </span>
              <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                We build what we sell.
              </h2>
            </div>
            <p className="max-w-md font-sans text-base leading-relaxed text-muted-foreground">
              Real systems, shipped for real operators. Here is what the diagnosis looks like once
              it turns into something running in production.
            </p>
          </div>
        </Reveal>

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CASE_STUDIES.map((study, index) => (
            <StaggerItem key={study.id}>
              <article
                onClick={() => setActiveStudy(study)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-border bg-card p-8 sm:p-10 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_20px_40px_-15px_rgba(234,88,12,0.12)] cursor-pointer"
              >
                {/* Hover Gradient Wash */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/[0.08] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Left Accent Rail */}
                <div className="absolute left-0 top-8 h-16 w-[3px] bg-accent transition-all duration-500 group-hover:h-28" />

                {/* Ghost Index Number */}
                <span className="pointer-events-none absolute right-6 top-3 font-display text-7xl font-bold tracking-normal text-foreground/[0.08] transition-colors duration-500 group-hover:text-accent/[0.18] select-none sm:right-8 sm:top-3 sm:text-8xl">
                  0{index + 1}
                </span>

                <div className="relative">
                  {/* Sector */}
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    {study.sector}
                  </span>

                  {/* Client Name */}
                  <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent sm:text-4xl">
                    {study.client}
                  </h3>

                  {/* Metric Block */}
                  <div className="mt-6 flex items-baseline gap-3 border-y border-border/70 py-5">
                    <span className="font-display text-4xl font-bold tracking-tight text-accent sm:text-5xl">
                      {study.metricNumber}
                    </span>
                    <span className="font-sans text-sm font-medium text-muted-foreground">
                      {study.metricText}
                    </span>
                  </div>

                  {/* Summary */}
                  <p className="mt-5 font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {study.summary}
                  </p>
                </div>

                {/* Card Bottom: Chips + CTA */}
                <div className="relative mt-8 flex flex-col gap-5">
                  <div className="flex flex-wrap gap-2">
                    {study.cardChips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-border bg-background/60 px-3.5 py-1 font-sans text-xs font-medium text-muted-foreground"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveStudy(study);
                      }}
                      className="group/btn inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 font-display text-xs font-semibold text-background transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground sm:text-sm"
                    >
                      Read the case study
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>

      {/* Case Study Article Modal */}
      <AnimatePresence>
        {activeStudy && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Case study for ${activeStudy.client}`}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setActiveStudy(null)}
              className="fixed inset-0 bg-foreground/50 backdrop-blur-md"
            />

            {/* Modal Panel */}
            <motion.article
              initial={{
                opacity: 0,
                y: reduce ? 0 : 24,
                scale: reduce ? 1 : 0.98,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
              }}
              exit={{
                opacity: 0,
                y: reduce ? 0 : 16,
                scale: reduce ? 1 : 0.98,
                transition: { duration: 0.25 },
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 my-auto max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-border bg-background p-6 sm:p-10 md:p-12 shadow-2xl"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveStudy(null)}
                aria-label="Close case study"
                className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Modal Content Header */}
              <div>
                <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Case Study
                </span>
                <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
                  {activeStudy.client}
                </h3>
                <p className="mt-1 font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {activeStudy.sector}
                </p>

                {/* Result Chips */}
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {activeStudy.results.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 font-display text-xs font-semibold uppercase tracking-wider text-accent"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              {/* Case Study Sections */}
              <div className="mt-10 space-y-8 border-t border-border pt-8">
                {/* 01 The Challenge */}
                <div>
                  <h4 className="flex items-center gap-2.5 font-display text-xl font-bold text-foreground">
                    <span className="font-display text-sm font-bold text-accent">01</span>
                    The Challenge
                  </h4>
                  <div className="mt-3 space-y-3 font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {activeStudy.challenge.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                {/* 02 What We Built */}
                <div>
                  <h4 className="flex items-center gap-2.5 font-display text-xl font-bold text-foreground">
                    <span className="font-display text-sm font-bold text-accent">02</span>
                    What We Built
                  </h4>
                  <div className="mt-3 space-y-3 font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {activeStudy.built.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                {/* 03 The Outcome */}
                <div>
                  <h4 className="flex items-center gap-2.5 font-display text-xl font-bold text-foreground">
                    <span className="font-display text-sm font-bold text-accent">03</span>
                    The Outcome
                  </h4>
                  <div className="mt-3 space-y-3 font-sans text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {activeStudy.outcome.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom CTA Inside Modal */}
              <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
                <p className="font-sans text-sm font-medium text-muted-foreground">
                  Want the same clarity for your operations?
                </p>
                <a
                  href="#cta"
                  onClick={() => setActiveStudy(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-display text-xs font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5 sm:text-sm"
                >
                  Book Your AI Audit
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.article>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
