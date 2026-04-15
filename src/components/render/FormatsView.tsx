import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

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

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      {children}
    </div>
  );
}

export default function FormatsView({ data }: { data: unknown }) {
  const obj = data as { parts?: Part[]; tasks?: Part[] } | null;
  const items: Part[] = obj?.parts ?? obj?.tasks ?? [];
  if (items.length === 0) return null;

  return (
    <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
      {items.map((p, i) => (
        <Card key={p.id ?? i}>
          <CardHeader className="[&_[data-slot=card-action]]:self-center">
            <CardTitle className="flex items-start gap-2">
              <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-primary px-1.5 text-xs font-semibold text-primary-foreground">
                {p.id ?? i + 1}
              </span>
              <span className="leading-snug">{p.name}</span>
            </CardTitle>
            {fmtTime(p) && <CardDescription className="text-xs">{fmtTime(p)}</CardDescription>}
            {p.format && (
              <div data-slot="card-action">
                <Badge variant="outline" className="text-[10px]">
                  {p.format.replaceAll("_", " ")}
                </Badge>
              </div>
            )}
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {p.description && <p className="leading-relaxed">{p.description}</p>}
            {p.audio_type && (
              <Section label="Audio">
                <p className="text-muted-foreground">{p.audio_type}</p>
              </Section>
            )}
            {p.prompt_type && (
              <Section label="Prompt">
                <p className="text-muted-foreground">{p.prompt_type}</p>
              </Section>
            )}
            {p.skills_tested && p.skills_tested.length > 0 && (
              <Section label="Skills tested">
                <div className="flex flex-wrap gap-1">
                  {p.skills_tested.map((s, j) => (
                    <Badge key={j} variant="secondary" className="text-[11px]">
                      {s}
                    </Badge>
                  ))}
                </div>
              </Section>
            )}
            {p.scenario_examples && p.scenario_examples.length > 0 && (
              <Section label="Example scenarios">
                <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                  {p.scenario_examples.map((s, j) => (
                    <li key={j}>{s}</li>
                  ))}
                </ul>
              </Section>
            )}
            {p.example_topic && (
              <Section label="Example topic">
                <p className="text-muted-foreground">{p.example_topic}</p>
              </Section>
            )}
            {p.structure && p.structure.length > 0 && (
              <Section label="Suggested structure">
                <ol className="list-decimal space-y-1 pl-5 text-muted-foreground">
                  {p.structure.map((s, j) => (
                    <li key={j}>{s}</li>
                  ))}
                </ol>
              </Section>
            )}
            {p.tips && p.tips.length > 0 && (
              <Section label="Tips">
                <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                  {p.tips.map((s, j) => (
                    <li key={j}>{s}</li>
                  ))}
                </ul>
              </Section>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
