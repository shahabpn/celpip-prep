import { Card, CardHeader, CardBody, CardTitle } from "../ui/Card";
import { Badge } from "../ui/Badge";

type EmailTemplate = { purpose?: string; register?: string; notes?: string; skeleton?: string };
type SurveyTemplate = { stance?: string; notes?: string; skeleton?: string };

function Skeleton({ text }: { text: string }) {
  // Visual treatment: monospace block, but style <placeholders> in color to teach the substitution concept.
  const parts: Array<{ kind: "text" | "slot"; value: string }> = [];
  let i = 0;
  const re = /<[^>\n]+>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > i) parts.push({ kind: "text", value: text.slice(i, m.index) });
    parts.push({ kind: "slot", value: m[0] });
    i = m.index + m[0].length;
  }
  if (i < text.length) parts.push({ kind: "text", value: text.slice(i) });

  return (
    <pre className="overflow-x-auto rounded-lg border border-black/10 bg-neutral-50 p-4 text-xs leading-relaxed text-neutral-800 dark:border-white/10 dark:bg-neutral-900 dark:text-neutral-200">
      <code>
        {parts.map((p, idx) =>
          p.kind === "slot" ? (
            <span
              key={idx}
              className="rounded bg-amber-100 px-1 font-medium text-amber-900 dark:bg-amber-900/40 dark:text-amber-200"
            >
              {p.value}
            </span>
          ) : (
            <span key={idx}>{p.value}</span>
          )
        )}
      </code>
    </pre>
  );
}

function TemplateCard({
  title,
  subtitle,
  register,
  notes,
  skeleton,
  accent,
}: {
  title: string;
  subtitle?: string;
  register?: string;
  notes?: string;
  skeleton: string;
  accent: string;
}) {
  const registerVariant =
    register?.startsWith("formal") ? "info" : register?.startsWith("informal") ? "warn" : "neutral";
  return (
    <Card accent={accent}>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="capitalize">{title.replaceAll("_", " ")}</CardTitle>
            {subtitle && <p className="mt-0.5 text-xs text-neutral-500 capitalize">{subtitle.replaceAll("_", " ")}</p>}
          </div>
          {register && <Badge variant={registerVariant}>{register.replaceAll("_", " ")}</Badge>}
        </div>
      </CardHeader>
      <CardBody className="space-y-3">
        {notes && <p className="text-sm text-neutral-700 dark:text-neutral-300">{notes}</p>}
        <Skeleton text={skeleton} />
      </CardBody>
    </Card>
  );
}

export default function TemplatesView({ data, accent }: { data: unknown; accent: string }) {
  const d = data as { email?: EmailTemplate[]; survey_response?: SurveyTemplate[] } | null;
  if (!d) return null;

  return (
    <div className="space-y-8">
      {d.email && d.email.length > 0 && (
        <section>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Email templates
          </h3>
          <div className="grid gap-4 lg:grid-cols-2">
            {d.email.map((t, i) => (
              <TemplateCard
                key={i}
                title={t.purpose ?? `Template ${i + 1}`}
                register={t.register}
                notes={t.notes}
                skeleton={t.skeleton ?? ""}
                accent={accent}
              />
            ))}
          </div>
        </section>
      )}

      {d.survey_response && d.survey_response.length > 0 && (
        <section>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">
            Survey response templates
          </h3>
          <div className="grid gap-4 lg:grid-cols-2">
            {d.survey_response.map((t, i) => (
              <TemplateCard
                key={i}
                title={t.stance ?? `Template ${i + 1}`}
                subtitle="stance"
                notes={t.notes}
                skeleton={t.skeleton ?? ""}
                accent={accent}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
