"use client";

import { useMemo, useState } from "react";
import { Card, CardBody } from "../ui/Card";
import { Badge, Chip } from "../ui/Badge";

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

const POS_COLOR: Record<string, string> = {
  noun: "info",
  verb: "success",
  adj: "warn",
  adjective: "warn",
  adv: "danger",
  adverb: "danger",
};

function posVariant(pos?: string): "info" | "success" | "warn" | "danger" | "neutral" {
  if (!pos) return "neutral";
  const key = pos.toLowerCase();
  return (POS_COLOR[key] as "info" | "success" | "warn" | "danger") ?? "neutral";
}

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

  const totalWords = themes.reduce((n, t) => n + (t.words?.length ?? 0), 0);
  const shown = filtered.reduce((n, t) => n + (t.words?.length ?? 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter words, meanings, examples…"
          className="flex-1 min-w-[14rem] rounded-md border border-black/15 bg-white px-3 py-2 text-sm outline-none focus:border-black dark:border-white/20 dark:bg-neutral-900 dark:focus:border-white"
        />
        <p className="text-xs text-neutral-500">
          {shown} of {totalWords}
        </p>
      </div>

      <div className="flex flex-wrap gap-1">
        <button
          onClick={() => setActiveTheme(null)}
          className={`rounded-full px-3 py-1 text-xs ${
            !activeTheme
              ? "bg-black text-white dark:bg-white dark:text-black"
              : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
          }`}
        >
          All ({totalWords})
        </button>
        {themes.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTheme(t.id === activeTheme ? null : t.id ?? null)}
            className={`rounded-full px-3 py-1 text-xs ${
              activeTheme === t.id
                ? "bg-black text-white dark:bg-white dark:text-black"
                : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
            }`}
          >
            {t.name} ({t.words?.length ?? 0})
          </button>
        ))}
      </div>

      <div className="space-y-8">
        {filtered.map((t) => (
          <section key={t.id ?? t.name}>
            <h3 className="mb-3 text-base font-semibold">{t.name}</h3>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {t.words?.map((w, i) => (
                <Card key={i}>
                  <CardBody className="space-y-2 text-sm">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-base font-semibold">{w.word}</span>
                      {w.part_of_speech && (
                        <Badge variant={posVariant(w.part_of_speech)}>{w.part_of_speech}</Badge>
                      )}
                    </div>
                    {w.meaning && <p className="text-neutral-700 dark:text-neutral-300">{w.meaning}</p>}
                    {w.example && (
                      <p className="border-l-2 border-neutral-300 pl-3 text-xs text-neutral-600 dark:border-neutral-700 dark:text-neutral-400">
                        "{w.example}"
                      </p>
                    )}
                    <div className="flex flex-wrap gap-1">
                      {w.celpip_use && <Chip>{w.celpip_use}</Chip>}
                      {w.synonyms?.map((s) => (
                        <Chip key={s}>≈ {s}</Chip>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          </section>
        ))}
        {filtered.length === 0 && <p className="text-sm text-neutral-500">No words match your filter.</p>}
      </div>

      {collocations.length > 0 && (
        <section>
          <h3 className="mb-3 text-base font-semibold">Collocations</h3>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {collocations.map((c, i) => (
              <Card key={i}>
                <CardBody className="text-sm">
                  <div className="mb-2 font-semibold">{c.head}</div>
                  <div className="flex flex-wrap gap-1">
                    {c.items?.map((item, j) => (
                      <Chip key={j}>{item}</Chip>
                    ))}
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
