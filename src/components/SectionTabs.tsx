"use client";

import { useState, type ReactNode } from "react";

export type SectionTab = { id: string; label: string; content: ReactNode };

export default function SectionTabs({ tabs, initial }: { tabs: SectionTab[]; initial?: string }) {
  const first = initial ?? tabs[0]?.id;
  const [active, setActive] = useState<string>(first);
  const current = tabs.find((t) => t.id === active) ?? tabs[0];
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-1 border-b border-black/10 dark:border-white/10">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={`-mb-px border-b-2 px-3 py-2 text-sm transition ${
              active === t.id
                ? "border-black text-black dark:border-white dark:text-white"
                : "border-transparent text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div>{current?.content}</div>
    </div>
  );
}
