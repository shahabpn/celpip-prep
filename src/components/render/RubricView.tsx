import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Criterion = {
  name?: string;
  description?: string;
  factors?: string[];
  levels?: Record<string, string>;
};

function LevelCard({ level, text }: { level: string; text: string }) {
  const tier = level.includes("9")
    ? { label: "CLB 9+", ring: "ring-emerald-500/40", bg: "bg-emerald-50 dark:bg-emerald-950/40", tone: "text-emerald-800 dark:text-emerald-200" }
    : level.includes("7")
    ? { label: "CLB 7–8", ring: "ring-sky-500/40", bg: "bg-sky-50 dark:bg-sky-950/40", tone: "text-sky-800 dark:text-sky-200" }
    : { label: "CLB 5–6", ring: "ring-amber-500/40", bg: "bg-amber-50 dark:bg-amber-950/40", tone: "text-amber-800 dark:text-amber-200" };
  return (
    <div className={`rounded-lg p-4 ring-1 ${tier.ring} ${tier.bg}`}>
      <div className={`mb-1 text-[11px] font-semibold uppercase tracking-wider ${tier.tone}`}>
        {tier.label}
      </div>
      <p className="text-sm leading-relaxed text-foreground/90">{text}</p>
    </div>
  );
}

export default function RubricView({ data }: { data: unknown }) {
  const d = data as { criteria?: Criterion[]; rater_notes?: string[] } | null;
  if (!d) return null;

  return (
    <div className="space-y-4 sm:space-y-6">
      {d.criteria?.map((c, i) => (
        <Card key={i}>
          <CardHeader>
            <CardTitle>{c.name}</CardTitle>
            {c.description && <CardDescription>{c.description}</CardDescription>}
          </CardHeader>
          <CardContent className="space-y-4">
            {c.factors && c.factors.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {c.factors.map((f, j) => (
                  <Badge key={j} variant="secondary" className="text-[11px]">
                    {f}
                  </Badge>
                ))}
              </div>
            )}
            {c.levels && (
              <div className="grid gap-3 md:grid-cols-3">
                {Object.entries(c.levels).map(([k, v]) => (
                  <LevelCard key={k} level={k} text={v} />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      ))}

      {d.rater_notes && d.rater_notes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Rater notes</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-1 pl-5 text-sm text-foreground/90">
              {d.rater_notes.map((n, i) => (
                <li key={i}>{n}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
