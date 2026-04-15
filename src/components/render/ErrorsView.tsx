"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

type ErrorPair = { wrong?: string; right?: string; explanation?: string };
type Category = { id?: string; name?: string; description?: string; errors?: ErrorPair[] };

export default function ErrorsView({ data }: { data: unknown }) {
  const d = data as { categories?: Category[] } | null;
  const categories = d?.categories ?? [];
  const [q, setQ] = useState("");
  const [activeCat, setActiveCat] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return categories
      .filter((c) => !activeCat || c.id === activeCat)
      .map((c) => ({
        ...c,
        errors:
          (c.errors ?? []).filter((e) => {
            if (!needle) return true;
            const blob = `${e.wrong ?? ""} ${e.right ?? ""} ${e.explanation ?? ""}`.toLowerCase();
            return blob.includes(needle);
          }),
      }))
      .filter((c) => (c.errors ?? []).length > 0);
  }, [categories, q, activeCat]);

  const totalErrors = categories.reduce((n, c) => n + (c.errors?.length ?? 0), 0);
  const shownErrors = filtered.reduce((n, c) => n + (c.errors?.length ?? 0), 0);

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center gap-2">
        <Input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter errors…"
          className="flex-1"
        />
        <Badge variant="outline" className="shrink-0">
          {shownErrors}/{totalErrors}
        </Badge>
      </div>

      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-1 pb-2">
          <CatChip active={!activeCat} onClick={() => setActiveCat(null)}>
            All ({totalErrors})
          </CatChip>
          {categories.map((c) => (
            <CatChip
              key={c.id}
              active={activeCat === c.id}
              onClick={() => setActiveCat(c.id === activeCat ? null : c.id ?? null)}
            >
              {c.name} ({c.errors?.length ?? 0})
            </CatChip>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>

      <div className="space-y-6 sm:space-y-8">
        {filtered.map((c) => (
          <section key={c.id ?? c.name}>
            <div className="mb-3">
              <h3 className="text-base font-semibold">{c.name}</h3>
              {c.description && <p className="mt-0.5 text-sm text-muted-foreground">{c.description}</p>}
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {c.errors?.map((e, i) => (
                <Card key={i} size="sm">
                  <CardContent className="space-y-2 text-sm">
                    <div className="rounded-md bg-red-50 p-2 ring-1 ring-red-500/30 dark:bg-red-950/40">
                      <div className="mb-0.5 text-[10px] font-semibold uppercase tracking-wider text-red-700 dark:text-red-300">
                        Wrong
                      </div>
                      <p>{e.wrong}</p>
                    </div>
                    <div className="rounded-md bg-emerald-50 p-2 ring-1 ring-emerald-500/30 dark:bg-emerald-950/40">
                      <div className="mb-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                        Right
                      </div>
                      <p>{e.right}</p>
                    </div>
                    {e.explanation && (
                      <p className="border-l-2 border-border pl-3 text-xs text-muted-foreground">
                        {e.explanation}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-muted-foreground">No errors match your filter.</p>
        )}
      </div>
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
