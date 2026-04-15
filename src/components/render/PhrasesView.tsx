import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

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
            <span className="font-medium">{text}</span>
            {hint && <span className="ml-2 text-xs text-muted-foreground">— {hint}</span>}
          </li>
        );
      })}
    </ul>
  );
}

function GroupCard({ title, items }: { title: string; items: PhraseItem[] }) {
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 capitalize">
          {title.replaceAll("_", " ")}
          <Badge variant="outline" className="text-[10px]">{items.length}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <PhraseList items={items} />
      </CardContent>
    </Card>
  );
}

export default function PhrasesView({ data }: { data: unknown }) {
  const d = (data ?? {}) as Record<string, unknown>;

  const blocks: Array<{ title: string; groups: Array<{ name: string; items: PhraseItem[] }> }> = [];

  for (const [key, val] of Object.entries(d)) {
    if (Array.isArray(val)) {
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
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {b.title}
          </h3>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {b.groups.map((g) => (
              <GroupCard key={g.name} title={g.name} items={g.items} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
