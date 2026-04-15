import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";

type Tip = string | { title?: string; tip?: string; strategy?: string; why?: string };

function normalize(t: Tip): { title?: string; body: string; why?: string } {
  if (typeof t === "string") return { body: t };
  return {
    title: t.title ?? t.strategy,
    body: t.tip ?? t.strategy ?? "",
    why: t.why,
  };
}

function TipCard({ t }: { t: Tip }) {
  const n = normalize(t);
  return (
    <Card size="sm">
      <CardContent className="text-sm">
        {n.title && <div className="mb-1 font-medium">{n.title}</div>}
        {n.body && <p className="leading-relaxed text-foreground/90">{n.body}</p>}
        {n.why && (
          <p className="mt-2 border-l-2 border-border pl-3 text-xs text-muted-foreground">
            <span className="font-medium text-foreground/70">Why:</span> {n.why}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

function Section({ title, tips, cols = 2 }: { title: string; tips: Tip[]; cols?: 1 | 2 | 3 }) {
  if (!tips || tips.length === 0) return null;
  const gridClass =
    cols === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : cols === 1 ? "" : "sm:grid-cols-2";
  return (
    <section>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</h3>
      <div className={`grid gap-3 ${gridClass}`}>
        {tips.map((t, i) => (
          <TipCard key={i} t={t} />
        ))}
      </div>
    </section>
  );
}

export default function StrategiesView({ data }: { data: unknown }) {
  const d = (data ?? {}) as Record<string, unknown>;

  const GROUPS: { key: string; label: string; cols?: 1 | 2 | 3 }[] = [
    { key: "general", label: "General" },
    { key: "before_audio", label: "Before the audio", cols: 3 },
    { key: "during_audio", label: "During the audio", cols: 3 },
    { key: "after_audio", label: "After the audio", cols: 3 },
  ];

  return (
    <div className="space-y-8">
      {GROUPS.map((g) =>
        Array.isArray(d[g.key]) ? (
          <Section key={g.key} title={g.label} tips={d[g.key] as Tip[]} cols={g.cols} />
        ) : null
      )}

      {d.question_types && typeof d.question_types === "object" ? (
        <section>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">By question type</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {Object.entries(d.question_types as Record<string, { tip?: string } | string>).map(([name, v]) => {
              const tip = typeof v === "string" ? v : v?.tip ?? "";
              return (
                <Card key={name} size="sm">
                  <CardHeader>
                    <CardTitle className="capitalize">{name.replaceAll("_", " ")}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed text-foreground/90">{tip}</CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      ) : null}

      {d.by_part && typeof d.by_part === "object" ? (
        <section>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">By part</h3>
          <div className="space-y-3">
            {Object.entries(d.by_part as Record<string, Tip[]>).map(([name, tips]) => (
              <Card key={name} size="sm">
                <CardHeader>
                  <CardTitle className="capitalize">{name.replaceAll("_", " ")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-foreground/90">
                    {tips.map((t, i) => (
                      <li key={i}>{normalize(t).body}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
