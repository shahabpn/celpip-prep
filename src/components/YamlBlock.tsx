import type { ReactNode } from "react";

function isObj(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === "object" && !Array.isArray(v);
}

function isStringLike(v: unknown): v is string | number | boolean {
  return ["string", "number", "boolean"].includes(typeof v);
}

function renderValue(v: unknown, depth = 0): ReactNode {
  if (v == null) return null;
  if (isStringLike(v)) return <span className="whitespace-pre-wrap">{String(v)}</span>;
  if (Array.isArray(v)) {
    const allScalars = v.every(isStringLike);
    if (allScalars) {
      return (
        <ul className="list-disc pl-5 space-y-1 marker:text-neutral-400">
          {v.map((item, i) => (
            <li key={i} className="whitespace-pre-wrap">{String(item)}</li>
          ))}
        </ul>
      );
    }
    return (
      <div className="space-y-3">
        {v.map((item, i) => (
          <div key={i} className="rounded border border-black/10 bg-neutral-50 p-3 dark:border-white/10 dark:bg-neutral-950">
            {renderValue(item, depth + 1)}
          </div>
        ))}
      </div>
    );
  }
  if (isObj(v)) {
    return (
      <div className="space-y-2">
        {Object.entries(v).map(([k, val]) => (
          <div key={k} className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1">
            <div className="text-xs font-medium uppercase tracking-wide text-neutral-500">{k.replaceAll("_", " ")}</div>
            <div>{renderValue(val, depth + 1)}</div>
          </div>
        ))}
      </div>
    );
  }
  return <span>{String(v)}</span>;
}

export default function YamlBlock({ data }: { data: unknown }) {
  if (data == null) return <p className="text-sm text-neutral-500">No data available.</p>;
  return <div className="text-sm">{renderValue(data)}</div>;
}
