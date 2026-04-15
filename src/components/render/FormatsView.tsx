import { Card, CardHeader, CardBody, CardTitle, CardSubtitle } from "../ui/Card";
import { Badge, Chip } from "../ui/Badge";

type Part = {
  id?: number;
  name?: string;
  time_minutes?: number;
  approx_questions?: number;
  prep_seconds?: number;
  response_seconds?: number;
  format?: string;
  description?: string;
  audio_type?: string;
  prompt_type?: string;
  scenario_examples?: string[];
  skills_tested?: string[];
  example_topic?: string;
  structure?: string[];
  tips?: string[];
};

function fmtTime(p: Part): string | null {
  const parts: string[] = [];
  if (p.time_minutes) parts.push(`${p.time_minutes} min`);
  if (p.approx_questions) parts.push(`~${p.approx_questions} questions`);
  if (p.prep_seconds) parts.push(`${p.prep_seconds}s prep`);
  if (p.response_seconds) parts.push(`${p.response_seconds}s response`);
  return parts.length ? parts.join(" · ") : null;
}

export default function FormatsView({ data, accent }: { data: unknown; accent: string }) {
  const obj = data as { parts?: Part[]; tasks?: Part[] } | null;
  const items: Part[] = obj?.parts ?? obj?.tasks ?? [];
  if (items.length === 0) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((p, i) => (
        <Card key={p.id ?? i} accent={accent}>
          <CardHeader>
            <div className="flex items-start justify-between gap-3">
              <div>
                <CardTitle>
                  <span className="mr-2 text-neutral-400">#{p.id ?? i + 1}</span>
                  {p.name}
                </CardTitle>
                {fmtTime(p) && <CardSubtitle>{fmtTime(p)}</CardSubtitle>}
              </div>
              {p.format && (
                <Badge variant="info" className="shrink-0">
                  {p.format.replaceAll("_", " ")}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardBody className="space-y-3 text-sm">
            {p.description && <p className="text-neutral-700 dark:text-neutral-300">{p.description}</p>}
            {p.audio_type && (
              <p className="text-neutral-600 dark:text-neutral-400">
                <span className="font-medium">Audio:</span> {p.audio_type}
              </p>
            )}
            {p.prompt_type && (
              <p className="text-neutral-600 dark:text-neutral-400">
                <span className="font-medium">Prompt:</span> {p.prompt_type}
              </p>
            )}
            {p.skills_tested && p.skills_tested.length > 0 && (
              <div>
                <div className="mb-1 text-xs font-medium uppercase tracking-wide text-neutral-500">Skills tested</div>
                <div className="flex flex-wrap gap-1">
                  {p.skills_tested.map((s, j) => (
                    <Chip key={j}>{s}</Chip>
                  ))}
                </div>
              </div>
            )}
            {p.scenario_examples && p.scenario_examples.length > 0 && (
              <div>
                <div className="mb-1 text-xs font-medium uppercase tracking-wide text-neutral-500">Example scenarios</div>
                <ul className="list-disc space-y-1 pl-5 text-neutral-700 dark:text-neutral-300">
                  {p.scenario_examples.map((s, j) => (
                    <li key={j}>{s}</li>
                  ))}
                </ul>
              </div>
            )}
            {p.example_topic && (
              <p className="text-neutral-600 dark:text-neutral-400">
                <span className="font-medium">Example topic:</span> {p.example_topic}
              </p>
            )}
            {p.structure && p.structure.length > 0 && (
              <div>
                <div className="mb-1 text-xs font-medium uppercase tracking-wide text-neutral-500">Suggested structure</div>
                <ol className="list-decimal space-y-1 pl-5 text-neutral-700 dark:text-neutral-300">
                  {p.structure.map((s, j) => (
                    <li key={j}>{s}</li>
                  ))}
                </ol>
              </div>
            )}
            {p.tips && p.tips.length > 0 && (
              <div>
                <div className="mb-1 text-xs font-medium uppercase tracking-wide text-neutral-500">Tips</div>
                <ul className="list-disc space-y-1 pl-5 text-neutral-700 dark:text-neutral-300">
                  {p.tips.map((s, j) => (
                    <li key={j}>{s}</li>
                  ))}
                </ul>
              </div>
            )}
          </CardBody>
        </Card>
      ))}
    </div>
  );
}
