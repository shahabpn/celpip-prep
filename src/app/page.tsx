import Link from "next/link";
import { SECTIONS } from "@/lib/kb";
import { THEMES } from "@/lib/theme";

const STUDY_PATH = [
  {
    step: 1,
    title: "Understand the test",
    body: "Start with each section's Overview — timing, question types, what counts.",
    cta: "Read the overviews",
    href: "/reading",
  },
  {
    step: 2,
    title: "Learn the parts/tasks",
    body: "Drill into the Parts / Tasks tab of each section to see scoring focus and example scenarios.",
    cta: "See formats",
    href: "/writing",
  },
  {
    step: 3,
    title: "Work the strategies & lessons",
    body: "Strategy cards are triage — the Lessons tab is the deep dive for each part.",
    cta: "Open lessons",
    href: "/speaking",
  },
  {
    step: 4,
    title: "Internalize phrases & templates",
    body: "Phrases transfer across tasks. Writing/Speaking templates give you plug-and-play skeletons.",
    cta: "Grab templates",
    href: "/writing",
  },
  {
    step: 5,
    title: "Study graded examples & the rubric",
    body: "See real CLB 9+ responses, then read the rubric to know what raters actually look for.",
    cta: "See rubric",
    href: "/writing",
  },
  {
    step: 6,
    title: "Hammer errors & vocabulary",
    body: "Cross-section: drill the wrong/right pairs and lift register with theme-grouped vocab.",
    cta: "Fix common errors",
    href: "/errors",
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <section className="mb-10">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">CELPIP Prep</h1>
        <p className="mt-3 max-w-2xl text-neutral-600 dark:text-neutral-400">
          A study companion for the CELPIP-General test. Lessons, scoring rubrics, phrase banks,
          templates, and real-scale example responses — all four sections, plus full-text search over
          62 tutorial transcripts from top scorers.
        </p>
      </section>

      {/* Test at a glance */}
      <section className="mb-12">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">
          The test at a glance
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SECTIONS.map((s) => {
            const t = THEMES[s.id];
            const borderCls = t.accent.split(" ").filter((c) => c.startsWith("border-")).join(" ");
            return (
              <Link
                key={s.id}
                href={`/${s.id}`}
                className={`group flex flex-col justify-between rounded-xl border p-5 shadow-sm transition hover:shadow-md ${t.accentBg} ${borderCls}`}
              >
                <div>
                  <div className="mb-2 text-2xl">{t.icon}</div>
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1 text-xs text-neutral-500">{s.tagline}</p>
                </div>
                <p className={`mt-4 text-xs ${t.accent.split(" ")[0]} group-hover:underline`}>
                  Open section →
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Study path */}
      <section className="mb-12">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">
          Recommended study path
        </h2>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STUDY_PATH.map((s) => (
            <li
              key={s.step}
              className="rounded-xl border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-neutral-950"
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-xs font-semibold text-white dark:bg-white dark:text-black">
                  {s.step}
                </span>
                <h3 className="font-semibold">{s.title}</h3>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">{s.body}</p>
              <Link
                href={s.href}
                className="mt-3 inline-block text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                {s.cta} →
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Reference tools */}
      <section>
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-neutral-500">
          Reference & tools
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {(["vocabulary", "errors", "search"] as const).map((k) => {
            const t = THEMES[k];
            const href = k === "vocabulary" ? "/vocabulary" : k === "errors" ? "/errors" : "/search";
            const title =
              k === "vocabulary" ? "Vocabulary" : k === "errors" ? "Common errors" : "Search transcripts";
            const borderCls = t.accent.split(" ").filter((c) => c.startsWith("border-")).join(" ");
            return (
              <Link
                key={k}
                href={href}
                className={`group rounded-xl border p-5 shadow-sm transition hover:shadow-md ${t.accentBg} ${borderCls}`}
              >
                <div className="mb-2 text-2xl">{t.icon}</div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-xs text-neutral-500">{t.blurb}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
