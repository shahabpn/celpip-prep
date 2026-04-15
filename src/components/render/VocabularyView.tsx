"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

type Word = {
  word?: string;
  part_of_speech?: string;
  meaning?: string;
  example?: string;
  celpip_use?: string;
  synonyms?: string[];
};
type Theme = { id?: string; name?: string; words?: Word[] };
type Collocation = { head?: string; items?: string[] };

export default function VocabularyView({ data }: { data: unknown }) {
  const d = (data ?? {}) as { themes?: Theme[]; collocations?: Collocation[] };
  const themes = d.themes ?? [];
  const collocations = d.collocations ?? [];

  const [q, setQ] = useState("");
  const [activeTheme, setActiveTheme] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return themes
      .filter((t) => !activeTheme || t.id === activeTheme)
      .map((t) => ({
        ...t,
        words: (t.words ?? []).filter((w) => {
          if (!needle) return true;
          const blob = `${w.word ?? ""} ${w.meaning ?? ""} ${w.example ?? ""}`.toLowerCase();
          return blob.includes(needle);
        }),
      }))
      .filter((t) => (t.words ?? []).length > 0);
  }, [themes, q, activeTheme]);

  const total = themes.reduce((n, t) => n + (t.words?.length ?? 0), 0);
  const shown = filtered.reduce((n, t) => n + (t.words?.length ?? 0), 0);

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center gap-2">
        <Input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter words…"
          className="flex-1"
        />
        <Badge variant="outline" className="shrink-0">
          {shown}/{total}
        </Badge>
      </div>

      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-1 pb-2">
          <CatChip active={!activeTheme} onClick={() => setActiveTheme(null)}>
            All ({total})
          </CatChip>
          {themes.map((t) => (
            <CatChip
              key={t.id}
              active={activeTheme === t.id}
              onClick={() => setActiveTheme(t.id === activeTheme ? null : t.id ?? null)}
            >
              {t.name} ({t.words?.length ?? 0})
            </CatChip>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      <div className="space-y-6 sm:space-y-8">
        {filtered.map((t) => (
          <section key={t.id ?? t.name}>
            <h3 className="mb-3 text-base font-semibold">{t.name}</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {t.words?.map((w, i) => (
                <Card key={i} size="sm">
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-base font-semibold">{w.word}</span>
                      {w.part_of_speech && (
                        <Badge variant="outline" className="text-[10px]">
                          {w.part_of_speech}
                        </Badge>
                      )}
                    </div>
                    {w.meaning && <p className="text-foreground/90">{w.meaning}</p>}
                    {w.example && (
                      <p className="border-l-2 border-border pl-3 text-xs text-muted-foreground">
                        &ldquo;{w.example}&rdquo;
                      </p>
                    )}
                    <div className="flex flex-wrap gap-1">
                      {w.celpip_use && (
                        <Badge variant="secondary" className="text-[10px]">
                          {w.celpip_use}
                        </Badge>
                      )}
                      {w.synonyms?.map((s) => (
                        <Badge key={s} variant="outline" className="text-[10px]">
                          ≈ {s}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}
        {filtered.length === 0 && <p className="text-sm text-muted-foreground">No words match your filter.</p>}
      </div>

      {collocations.length > 0 && (
        <section>
          <h3 className="mb-3 text-base font-semibold">Collocations</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {collocations.map((c, i) => (
              <Card key={i} size="sm">
                <CardContent className="text-sm">
                  <div className="mb-2 font-semibold">{c.head}</div>
                  <div className="flex flex-wrap gap-1">
                    {c.items?.map((item, j) => (
                      <Badge key={j} variant="outline" className="text-[11px]">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function CatChip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 rounded-full px-3 py-1 text-xs transition ${
        active
          ? "bg-primary text-primary-foreground"
          : "bg-muted text-foreground hover:bg-muted/80"
      }`}
    >
      {children}
    </button>
  );
}
