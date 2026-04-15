import { Card, CardHeader, CardBody, CardTitle } from "../ui/Card";
import { Chip } from "../ui/Badge";

type PhraseItem = string | { phrase?: string; use_when?: string; word?: string; meaning?: string; example?: string };

function getPhrase(p: PhraseItem): { text: string; hint?: string } {
  if (typeof p === "string") return { text: p };
  return { text: p.phrase ?? p.word ?? "", hint: p.use_when ?? p.meaning ?? p.example };
}

function PhraseList({ items }: { items: PhraseItem[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((p, i) => {
        const { text, hint } = getPhrase(p);
        return (
          <li key={i} className="text-sm">
            <span className="font-medium text-neutral-900 dark:text-neutral-100">{text}</span>
            {hint && <span className="ml-2 text-xs text-neutral-500">— {hint}</span>}
          </li>
        );
      })}
    </ul>
  );
}

function GroupCard({ title, items, accent }: { title: string; items: PhraseItem[]; accent: string }) {
  return (
    <Card accent={accent}>
      <CardHeader>
        <CardTitle className="capitalize">
          {title.replaceAll("_", " ")}
          <Chip className="ml-2">{items.length}</Chip>
        </CardTitle>
      </CardHeader>
      <CardBody>
        <PhraseList items={items} />
      </CardBody>
    </Card>
  );
}

export default function PhrasesView({ data, accent }: { data: unknown; accent: string }) {
  const d = (data ?? {}) as Record<string, unknown>;

  // Flat buckets (buying_time, giving_advice, ...) and nested (openings.formal_email, ...)
  const blocks: Array<{ title: string; groups: Array<{ name: string; items: PhraseItem[] }> }> = [];

  for (const [key, val] of Object.entries(d)) {
    if (Array.isArray(val)) {
      // flat bucket
      blocks.push({
        title: key.replaceAll("_", " "),
        groups: [{ name: key, items: val as PhraseItem[] }],
      });
    } else if (val && typeof val === "object") {
      const sub = val as Record<string, PhraseItem[]>;
      const groups = Object.entries(sub)
        .filter(([, v]) => Array.isArray(v))
        .map(([name, items]) => ({ name, items: items as PhraseItem[] }));
      if (groups.length > 0) {
        blocks.push({ title: key.replaceAll("_", " "), groups });
      }
    }
  }

  if (blocks.length === 0) return null;

  return (
    <div className="space-y-8">
      {blocks.map((b, i) => (
        <section key={i}>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">{b.title}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {b.groups.map((g) => (
              <GroupCard key={g.name} title={g.name} items={g.items} accent={accent} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
