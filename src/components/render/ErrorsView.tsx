"use client";

import { useMemo, useState } from "react";
import { Card, CardHeader, CardBody, CardTitle, CardSubtitle } from "../ui/Card";
import { Badge, Chip } from "../ui/Badge";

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
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter errors (word, phrase, rule)…"
          className="flex-1 min-w-[14rem] rounded-md border border-black/15 bg-white px-3 py-2 text-sm outline-none focus:border-black dark:border-white/20 dark:bg-neutral-900 dark:focus:border-white"
        />
        <p className="text-xs text-neutral-500">
          {shownErrors} of {totalErrors}
        </p>
      </div>

      <div className="flex flex-wrap gap-1">
        <button
          onClick={() => setActiveCat(null)}
          className={`rounded-full px-3 py-1 text-xs ${
            !activeCat
              ? "bg-black text-white dark:bg-white dark:text-black"
              : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
          }`}
        >
          All ({totalErrors})
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCat(c.id === activeCat ? null : c.id ?? null)}
            className={`rounded-full px-3 py-1 text-xs ${
              activeCat === c.id
                ? "bg-black text-white dark:bg-white dark:text-black"
                : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
            }`}
          >
            {c.name} ({c.errors?.length ?? 0})
          </button>
        ))}
      </div>

      <div className="space-y-8">
        {filtered.map((c) => (
          <section key={c.id ?? c.name}>
            <div className="mb-3">
              <h3 className="text-base font-semibold">{c.name}</h3>
              {c.description && <p className="mt-0.5 text-sm text-neutral-500">{c.description}</p>}
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {c.errors?.map((e, i) => (
                <Card key={i} accent="border-black/10 dark:border-white/10">
                  <CardBody className="space-y-2 text-sm">
                    <div className="rounded-md border border-red-500/30 bg-red-50 p-2 dark:bg-red-950/40">
                      <div className="mb-0.5 text-[10px] font-semibold uppercase tracking-wider text-red-700 dark:text-red-300">
                        Wrong
                      </div>
                      <p className="text-neutral-900 dark:text-neutral-100">{e.wrong}</p>
                    </div>
                    <div className="rounded-md border border-emerald-500/30 bg-emerald-50 p-2 dark:bg-emerald-950/40">
                      <div className="mb-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                        Right
                      </div>
                      <p className="text-neutral-900 dark:text-neutral-100">{e.right}</p>
                    </div>
                    {e.explanation && (
                      <p className="border-l-2 border-neutral-300 pl-3 text-xs text-neutral-600 dark:border-neutral-700 dark:text-neutral-400">
                        {e.explanation}
                      </p>
                    )}
                  </CardBody>
                </Card>
              ))}
            </div>
          </section>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-neutral-500">No errors match your filter.</p>
        )}
      </div>
    </div>
  );
}
