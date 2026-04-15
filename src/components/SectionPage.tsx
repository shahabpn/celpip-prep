import type { SectionData } from "@/lib/kb";
import { THEMES } from "@/lib/theme";
import Prose from "./Prose";
import SectionTabs, { type SectionTab } from "./SectionTabs";
import FormatsView from "./render/FormatsView";
import StrategiesView from "./render/StrategiesView";
import PhrasesView from "./render/PhrasesView";
import TemplatesView from "./render/TemplatesView";
import RubricView from "./render/RubricView";
import { Card, CardBody } from "./ui/Card";

function LessonList({ lessons, accent }: { lessons: { slug: string; html: string }[]; accent: string }) {
  return (
    <div className="space-y-6">
      {lessons.map((l) => (
        <Card key={l.slug} accent={accent}>
          <CardBody>
            <Prose html={l.html} />
          </CardBody>
        </Card>
      ))}
    </div>
  );
}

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
  const accent = theme.accent.split(" ").filter((c) => c.startsWith("border-")).join(" ");

  const tabs: SectionTab[] = [];

  if (data.overview) {
    tabs.push({
      id: "overview",
      label: "Overview",
      content: (
        <Card accent={accent}>
          <CardBody>
            <Prose html={data.overview.html} />
          </CardBody>
        </Card>
      ),
    });
  }

  if (data.formats) {
    tabs.push({
      id: "formats",
      label: themeKey === "speaking" ? "Tasks" : "Parts",
      content: <FormatsView data={data.formats} accent={accent} />,
    });
  }

  if (data.strategies) {
    tabs.push({
      id: "strategies",
      label: "Strategies",
      content: <StrategiesView data={data.strategies} accent={accent} />,
    });
  }

  if (data.noteTaking) {
    tabs.push({
      id: "note-taking",
      label: "Note-taking",
      content: (
        <Card accent={accent}>
          <CardBody>
            <Prose html={data.noteTaking.html} />
          </CardBody>
        </Card>
      ),
    });
  }

  if (data.lessons.length > 0) {
    tabs.push({
      id: "lessons",
      label: `Lessons (${data.lessons.length})`,
      content: <LessonList lessons={data.lessons} accent={accent} />,
    });
  }

  if (data.phrases) {
    tabs.push({
      id: "phrases",
      label: "Phrases",
      content: <PhrasesView data={data.phrases} accent={accent} />,
    });
  }

  if (data.templates) {
    tabs.push({
      id: "templates",
      label: "Templates",
      content: <TemplatesView data={data.templates} accent={accent} />,
    });
  }

  if (data.rubric) {
    tabs.push({
      id: "rubric",
      label: "Rubric",
      content: <RubricView data={data.rubric} accent={accent} />,
    });
  }

  if (data.examples.length > 0) {
    tabs.push({
      id: "examples",
      label: `Examples (${data.examples.length})`,
      content: <LessonList lessons={data.examples} accent={accent} />,
    });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <header className={`mb-6 rounded-2xl border p-6 ${theme.accentBg} ${accent}`}>
        <div className="flex items-center gap-4">
          <div className="text-4xl">{theme.icon}</div>
          <div>
            <h1 className="text-3xl font-semibold">{title}</h1>
            <p className={`mt-1 text-sm ${theme.accent.split(" ")[0]}`}>{theme.blurb}</p>
          </div>
        </div>
      </header>
      <SectionTabs tabs={tabs} />
    </div>
  );
}
