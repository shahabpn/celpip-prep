"use client";

import type { SectionData } from "@/lib/kb";
import { THEMES } from "@/lib/theme";
import Prose from "./Prose";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import FormatsView from "./render/FormatsView";
import StrategiesView from "./render/StrategiesView";
import PhrasesView from "./render/PhrasesView";
import TemplatesView from "./render/TemplatesView";
import RubricView from "./render/RubricView";

function LessonList({ lessons }: { lessons: { slug: string; html: string }[] }) {
  return (
    <div className="space-y-4 sm:space-y-6">
      {lessons.map((l) => (
        <Card key={l.slug}>
          <CardContent>
            <Prose html={l.html} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

type Tab = { id: string; label: string; content: React.ReactNode };

export default function SectionPage({
  title,
  data,
  themeKey,
}: {
  title: string;
  data: SectionData;
  themeKey: keyof typeof THEMES;
}) {
  const theme = THEMES[themeKey];
  const borderCls = theme.accent.split(" ").filter((c) => c.startsWith("border-")).join(" ");
  const textCls = theme.accent.split(" ").find((c) => c.startsWith("text-")) ?? "";

  const tabs: Tab[] = [];
  if (data.overview) {
    tabs.push({
      id: "overview",
      label: "Overview",
      content: (
        <Card>
          <CardContent>
            <Prose html={data.overview.html} />
          </CardContent>
        </Card>
      ),
    });
  }
  if (data.formats) {
    tabs.push({
      id: "formats",
      label: themeKey === "speaking" ? "Tasks" : "Parts",
      content: <FormatsView data={data.formats} />,
    });
  }
  if (data.strategies) {
    tabs.push({ id: "strategies", label: "Strategies", content: <StrategiesView data={data.strategies} /> });
  }
  if (data.noteTaking) {
    tabs.push({
      id: "note-taking",
      label: "Notes",
      content: (
        <Card>
          <CardContent>
            <Prose html={data.noteTaking.html} />
          </CardContent>
        </Card>
      ),
    });
  }
  if (data.lessons.length > 0) {
    tabs.push({
      id: "lessons",
      label: `Lessons (${data.lessons.length})`,
      content: <LessonList lessons={data.lessons} />,
    });
  }
  if (data.phrases) {
    tabs.push({ id: "phrases", label: "Phrases", content: <PhrasesView data={data.phrases} /> });
  }
  if (data.templates) {
    tabs.push({ id: "templates", label: "Templates", content: <TemplatesView data={data.templates} /> });
  }
  if (data.rubric) {
    tabs.push({ id: "rubric", label: "Rubric", content: <RubricView data={data.rubric} /> });
  }
  if (data.examples.length > 0) {
    tabs.push({
      id: "examples",
      label: `Examples (${data.examples.length})`,
      content: <LessonList lessons={data.examples} />,
    });
  }

  const initial = tabs[0]?.id ?? "overview";

  return (
    <div className="mx-auto max-w-6xl px-3 py-5 sm:px-6 sm:py-8">
      {/* Hero */}
      <header className={`mb-5 rounded-2xl border p-4 sm:p-6 ${theme.accentBg} ${borderCls}`}>
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="text-3xl sm:text-4xl">{theme.icon}</div>
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
            <p className={`mt-0.5 text-xs sm:text-sm ${textCls}`}>{theme.blurb}</p>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <Tabs defaultValue={initial} className="gap-4">
        <ScrollArea className="-mx-3 w-auto whitespace-nowrap px-3 sm:mx-0 sm:px-0">
          <TabsList className="inline-flex">
            {tabs.map((t) => (
              <TabsTrigger key={t.id} value={t.id} className="text-xs sm:text-sm">
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <ScrollBar orientation="horizontal" className="sm:hidden" />
        </ScrollArea>

        {tabs.map((t) => (
          <TabsContent key={t.id} value={t.id} className="focus-visible:outline-none">
            {t.content}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
