import { getCommonErrors } from "@/lib/kb";
import { THEMES } from "@/lib/theme";
import ErrorsView from "@/components/render/ErrorsView";

export default function ErrorsPage() {
  const data = getCommonErrors();
  const t = THEMES.errors;
  const borderCls = t.accent.split(" ").filter((c) => c.startsWith("border-")).join(" ");
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <header className={`mb-6 rounded-2xl border p-6 ${t.accentBg} ${borderCls}`}>
        <div className="flex items-center gap-4">
          <div className="text-4xl">{t.icon}</div>
          <div>
            <h1 className="text-3xl font-semibold">Common errors</h1>
            <p className={`mt-1 text-sm ${t.accent.split(" ")[0]}`}>{t.blurb}</p>
          </div>
        </div>
      </header>
      <ErrorsView data={data} />
    </div>
  );
}
