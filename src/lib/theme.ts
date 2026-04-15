import type { Section } from "./kb";

export type SectionTheme = {
  accent: string;        // text-* and border-* accent
  accentBg: string;      // subtle bg tint
  accentSolid: string;   // solid button / badge bg
  accentRing: string;    // focus ring
  icon: string;          // emoji icon (simple, no deps)
  blurb: string;         // one-sentence description
};

export const THEMES: Record<Section | "vocabulary" | "errors" | "search", SectionTheme> = {
  reading: {
    accent: "text-sky-700 dark:text-sky-300 border-sky-500/40",
    accentBg: "bg-sky-50 dark:bg-sky-950/40",
    accentSolid: "bg-sky-600 text-white",
    accentRing: "ring-sky-500/30",
    icon: "📖",
    blurb: "Read, scan, infer — 4 parts, ~55 minutes, 38 questions.",
  },
  writing: {
    accent: "text-emerald-700 dark:text-emerald-300 border-emerald-500/40",
    accentBg: "bg-emerald-50 dark:bg-emerald-950/40",
    accentSolid: "bg-emerald-600 text-white",
    accentRing: "ring-emerald-500/30",
    icon: "✍️",
    blurb: "Email + survey response, 150–200 words each, ~53 minutes total.",
  },
  listening: {
    accent: "text-amber-700 dark:text-amber-300 border-amber-500/40",
    accentBg: "bg-amber-50 dark:bg-amber-950/40",
    accentSolid: "bg-amber-600 text-white",
    accentRing: "ring-amber-500/30",
    icon: "🎧",
    blurb: "6 parts, audio plays once — 47–55 minutes, 38 questions.",
  },
  speaking: {
    accent: "text-violet-700 dark:text-violet-300 border-violet-500/40",
    accentBg: "bg-violet-50 dark:bg-violet-950/40",
    accentSolid: "bg-violet-600 text-white",
    accentRing: "ring-violet-500/30",
    icon: "🗣️",
    blurb: "8 recorded tasks, 15–20 minutes total, no retakes.",
  },
  vocabulary: {
    accent: "text-rose-700 dark:text-rose-300 border-rose-500/40",
    accentBg: "bg-rose-50 dark:bg-rose-950/40",
    accentSolid: "bg-rose-600 text-white",
    accentRing: "ring-rose-500/30",
    icon: "📚",
    blurb: "Register-raising words, themes, and collocations.",
  },
  errors: {
    accent: "text-red-700 dark:text-red-300 border-red-500/40",
    accentBg: "bg-red-50 dark:bg-red-950/40",
    accentSolid: "bg-red-600 text-white",
    accentRing: "ring-red-500/30",
    icon: "⚠️",
    blurb: "Wrong-vs-right pairs across grammar, usage, and register.",
  },
  search: {
    accent: "text-neutral-700 dark:text-neutral-300 border-neutral-500/40",
    accentBg: "bg-neutral-100 dark:bg-neutral-900",
    accentSolid: "bg-neutral-800 text-white dark:bg-neutral-200 dark:text-black",
    accentRing: "ring-neutral-500/30",
    icon: "🔎",
    blurb: "BM25 full-text search across 62 tutorial transcripts.",
  },
};

// Recommended study order within a section — we use this to sort the tabs
// and to add "Next →" hints at the bottom of each.
export const STUDY_ORDER: string[] = [
  "overview",
  "formats",
  "strategies",
  "note-taking",
  "lessons",
  "phrases",
  "templates",
  "rubric",
  "examples",
];
