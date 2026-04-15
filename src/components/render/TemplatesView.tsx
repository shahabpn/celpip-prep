import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type EmailTemplate = { purpose?: string; register?: string; notes?: string; skeleton?: string };
type SurveyTemplate = { stance?: string; notes?: string; skeleton?: string };

function Skeleton({ text }: { text: string }) {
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
    <pre className="overflow-x-auto rounded-md border bg-muted/50 p-3 text-[11px] leading-relaxed sm:p-4 sm:text-xs">
      <code className="whitespace-pre-wrap">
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
}: {
  title: string;
  subtitle?: string;
  register?: string;
  notes?: string;
  skeleton: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="capitalize">{title.replaceAll("_", " ")}</CardTitle>
        {subtitle && <CardDescription className="capitalize">{subtitle.replaceAll("_", " ")}</CardDescription>}
        {register && (
          <div data-slot="card-action">
            <Badge variant="outline" className="capitalize">
              {register.replaceAll("_", " ")}
            </Badge>
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {notes && <p className="text-sm leading-relaxed text-foreground/90">{notes}</p>}
        <Skeleton text={skeleton} />
      </CardContent>
    </Card>
  );
}

export default function TemplatesView({ data }: { data: unknown }) {
  const d = data as { email?: EmailTemplate[]; survey_response?: SurveyTemplate[] } | null;
  if (!d) return null;

  return (
    <div className="space-y-8">
      {d.email && d.email.length > 0 && (
        <section>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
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
              />
            ))}
          </div>
        </section>
      )}

      {d.survey_response && d.survey_response.length > 0 && (
        <section>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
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
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
