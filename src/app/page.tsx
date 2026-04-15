import Link from "next/link";
import { SECTIONS } from "@/lib/kb";
import { THEMES } from "@/lib/theme";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const STUDY_PATH = [
  { step: 1, title: "Understand the test", body: "Start with each section's Overview — timing, question types, what counts.", href: "/reading" },
  { step: 2, title: "Learn the parts & tasks", body: "Drill into Parts/Tasks to see scoring focus and example scenarios.", href: "/writing" },
  { step: 3, title: "Work strategies & lessons", body: "Strategy cards are triage; lesson cards are the deep dive.", href: "/speaking" },
  { step: 4, title: "Internalize phrases & templates", body: "Phrases transfer across tasks. Templates give you plug-and-play skeletons.", href: "/writing" },
  { step: 5, title: "Study graded examples + rubric", body: "See real CLB 9+ responses, then see what raters actually grade.", href: "/writing" },
  { step: 6, title: "Hammer errors & vocabulary", body: "Drill wrong/right pairs and lift register with theme-grouped vocab.", href: "/errors" },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-3 py-6 sm:px-6 sm:py-10">
      <section className="mb-8 sm:mb-12">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">CELPIP Prep</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:mt-3 sm:text-base">
          A study companion for the CELPIP-General test. Lessons, scoring rubrics, phrase banks,
          templates, and real examples — across all 4 sections, with full-text search over 62
          tutorial transcripts from top scorers.
        </p>
      </section>

      <section className="mb-8 sm:mb-12">
        <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          The test at a glance
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SECTIONS.map((s) => {
            const t = THEMES[s.id];
            const borderCls = t.accent.split(" ").filter((c) => c.startsWith("border-")).join(" ");
            return (
              <Link key={s.id} href={`/${s.id}`}>
                <Card className={`h-full cursor-pointer transition hover:shadow-md ${borderCls} ${t.accentBg}`}>
                  <CardHeader>
                    <div className="mb-1 text-2xl">{t.icon}</div>
                    <CardTitle className="text-lg">{s.title}</CardTitle>
                    <CardDescription className="text-xs">{s.tagline}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mb-8 sm:mb-12">
        <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Recommended study path
        </h2>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {STUDY_PATH.map((s) => (
            <li key={s.step}>
              <Link href={s.href}>
                <Card size="sm" className="h-full transition hover:shadow-md">
                  <CardContent className="space-y-2">
                    <Badge variant="secondary" className="text-[10px]">
                      Step {s.step}
                    </Badge>
                    <h3 className="text-sm font-semibold">{s.title}</h3>
                    <p className="text-xs text-muted-foreground">{s.body}</p>
                  </CardContent>
                </Card>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Reference & tools
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {(["vocabulary", "errors", "search"] as const).map((k) => {
            const t = THEMES[k];
            const href = k === "vocabulary" ? "/vocabulary" : k === "errors" ? "/errors" : "/search";
            const title = k === "vocabulary" ? "Vocabulary" : k === "errors" ? "Common errors" : "Search transcripts";
            const borderCls = t.accent.split(" ").filter((c) => c.startsWith("border-")).join(" ");
            return (
              <Link key={k} href={href}>
                <Card className={`h-full cursor-pointer transition hover:shadow-md ${borderCls} ${t.accentBg}`}>
                  <CardHeader>
                    <div className="mb-1 text-2xl">{t.icon}</div>
                    <CardTitle className="text-base">{title}</CardTitle>
                    <CardDescription className="text-xs">{t.blurb}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
