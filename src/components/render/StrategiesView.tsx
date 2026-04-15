import { Card, CardHeader, CardBody, CardTitle } from "../ui/Card";

type Tip = string | { title?: string; tip?: string; strategy?: string; why?: string };

function normalize(t: Tip): { title?: string; body: string; why?: string } {
  if (typeof t === "string") return { body: t };
  return {
    title: t.title ?? t.strategy,
    body: t.tip ?? t.strategy ?? "",
    why: t.why,
  };
}

function TipCard({ t, accent }: { t: Tip; accent: string }) {
  const n = normalize(t);
  return (
    <Card accent={accent}>
      <CardBody className="text-sm">
        {n.title && <div className="mb-1 font-medium text-neutral-900 dark:text-neutral-100">{n.title}</div>}
        {n.body && <p className="text-neutral-700 dark:text-neutral-300">{n.body}</p>}
        {n.why && (
          <p className="mt-2 border-l-2 border-neutral-300 pl-3 text-xs text-neutral-500 dark:border-neutral-700">
            <span className="font-medium">Why:</span> {n.why}
          </p>
        )}
      </CardBody>
    </Card>
  );
}

function Section({
  title,
  tips,
  accent,
  cols = 2,
}: {
  title: string;
  tips: Tip[];
  accent: string;
  cols?: 1 | 2 | 3;
}) {
  if (!tips || tips.length === 0) return null;
  const gridClass = cols === 3 ? "sm:grid-cols-3" : cols === 1 ? "" : "sm:grid-cols-2";
  return (
    <section>
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">{title}</h3>
      <div className={`grid gap-3 ${gridClass}`}>
        {tips.map((t, i) => (
          <TipCard key={i} t={t} accent={accent} />
        ))}
      </div>
    </section>
  );
}

export default function StrategiesView({ data, accent }: { data: unknown; accent: string }) {
  const d = (data ?? {}) as Record<string, unknown>;

  // Known top-level groups in order of preference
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
          <Section
            key={g.key}
            title={g.label}
            tips={d[g.key] as Tip[]}
            accent={accent}
            cols={g.cols}
          />
        ) : null
      )}

      {d.question_types && typeof d.question_types === "object" ? (
        <section>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">By question type</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {Object.entries(d.question_types as Record<string, { tip?: string } | string>).map(([name, v]) => {
              const tip = typeof v === "string" ? v : v?.tip ?? "";
              return (
                <Card key={name} accent={accent}>
                  <CardHeader>
                    <CardTitle className="capitalize">{name.replaceAll("_", " ")}</CardTitle>
                  </CardHeader>
                  <CardBody className="text-sm text-neutral-700 dark:text-neutral-300">{tip}</CardBody>
                </Card>
              );
            })}
          </div>
        </section>
      ) : null}

      {d.by_part && typeof d.by_part === "object" ? (
        <section>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">By part</h3>
          <div className="space-y-4">
            {Object.entries(d.by_part as Record<string, Tip[]>).map(([name, tips]) => (
              <Card key={name} accent={accent}>
                <CardHeader>
                  <CardTitle className="capitalize">{name.replaceAll("_", " ")}</CardTitle>
                </CardHeader>
                <CardBody>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-neutral-700 dark:text-neutral-300">
                    {tips.map((t, i) => (
                      <li key={i}>{normalize(t).body}</li>
                    ))}
                  </ul>
                </CardBody>
              </Card>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
