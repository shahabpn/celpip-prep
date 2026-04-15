import { Card, CardHeader, CardBody, CardTitle, CardSubtitle } from "../ui/Card";
import { Chip } from "../ui/Badge";

type Criterion = {
  name?: string;
  description?: string;
  factors?: string[];
  levels?: Record<string, string>;
};

function LevelCard({ level, text }: { level: string; text: string }) {
  const tier =
    level.includes("9")
      ? { label: "CLB 9+", color: "bg-emerald-50 border-emerald-500/40 dark:bg-emerald-950/40" }
      : level.includes("7")
      ? { label: "CLB 7–8", color: "bg-sky-50 border-sky-500/40 dark:bg-sky-950/40" }
      : { label: "CLB 5–6", color: "bg-amber-50 border-amber-500/40 dark:bg-amber-950/40" };
  return (
    <div className={`rounded-lg border p-4 ${tier.color}`}>
      <div className="mb-1 text-xs font-semibold uppercase tracking-wide">{tier.label}</div>
      <p className="text-sm text-neutral-700 dark:text-neutral-200">{text}</p>
    </div>
  );
}

export default function RubricView({ data, accent }: { data: unknown; accent: string }) {
  const d = data as { criteria?: Criterion[]; rater_notes?: string[] } | null;
  if (!d) return null;

  return (
    <div className="space-y-6">
      {d.criteria?.map((c, i) => (
        <Card key={i} accent={accent}>
          <CardHeader>
            <CardTitle>{c.name}</CardTitle>
            {c.description && <CardSubtitle>{c.description}</CardSubtitle>}
          </CardHeader>
          <CardBody className="space-y-4">
            {c.factors && c.factors.length > 0 && (
              <div>
                <div className="mb-1 text-xs font-medium uppercase tracking-wide text-neutral-500">Factors</div>
                <div className="flex flex-wrap gap-1">
                  {c.factors.map((f, j) => (
                    <Chip key={j}>{f}</Chip>
                  ))}
                </div>
              </div>
            )}
            {c.levels && (
              <div className="grid gap-3 md:grid-cols-3">
                {Object.entries(c.levels).map(([k, v]) => (
                  <LevelCard key={k} level={k} text={v} />
                ))}
              </div>
            )}
          </CardBody>
        </Card>
      ))}

      {d.rater_notes && d.rater_notes.length > 0 && (
        <Card accent="border-neutral-300 dark:border-neutral-700">
          <CardHeader>
            <CardTitle>Rater notes</CardTitle>
          </CardHeader>
          <CardBody>
            <ul className="list-disc space-y-1 pl-5 text-sm text-neutral-700 dark:text-neutral-300">
              {d.rater_notes.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
