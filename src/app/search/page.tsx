import { searchTranscripts, getTranscriptStats } from "@/lib/search";

type SP = { q?: string };

export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<SP>;
}) {
  const { q = "" } = await searchParams;
  const stats = getTranscriptStats();
  const result = q ? searchTranscripts(q, 25) : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-6">
        <h1 className="text-3xl font-semibold">Search transcripts</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Full-text search over{" "}
          {stats ? (
            <>
              <strong>{stats.videos}</strong> CELPIP tutorial videos ({stats.chunks} chunks)
            </>
          ) : (
            "the transcript corpus"
          )}
          . BM25-ranked with stemming; AND match with OR fallback.
        </p>
      </header>

      <form method="get" className="mb-6 flex gap-2">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="e.g. task 6 listening notes"
          className="flex-1 rounded-md border border-black/15 bg-white px-3 py-2 text-sm outline-none focus:border-black dark:border-white/20 dark:bg-neutral-900 dark:focus:border-white"
          autoFocus
        />
        <button
          type="submit"
          className="rounded-md bg-black px-4 py-2 text-sm text-white dark:bg-white dark:text-black"
        >
          Search
        </button>
      </form>

      {!q && (
        <div className="rounded-lg border border-black/10 bg-white p-5 text-sm text-neutral-600 shadow-sm dark:border-white/10 dark:bg-neutral-950 dark:text-neutral-400">
          <p className="mb-2 font-medium text-neutral-900 dark:text-neutral-100">Try:</p>
          <ul className="grid gap-1 sm:grid-cols-2">
            {[
              "top 20 words writing",
              "task 6 notes",
              "nervous speaking",
              "reading part 1 speed",
              "clb 12 strategy",
              "viewpoints viewpoints",
              "tone register",
              "email checklist",
            ].map((ex) => (
              <li key={ex}>
                <a
                  href={`/search?q=${encodeURIComponent(ex)}`}
                  className="text-blue-600 hover:underline dark:text-blue-400"
                >
                  {ex}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {result && result.hits.length === 0 && (
        <div className="rounded-lg border border-black/10 bg-white p-5 text-sm text-neutral-500 shadow-sm dark:border-white/10 dark:bg-neutral-950">
          No matches for <strong>{result.query}</strong>. Try fewer or different terms.
        </div>
      )}

      {result && result.hits.length > 0 && (
        <>
          <p className="mb-3 text-xs text-neutral-500">
            {result.hits.length} result{result.hits.length === 1 ? "" : "s"} · mode: {result.mode}
          </p>
          <ol className="space-y-4">
            {result.hits.map((h, i) => {
              const youtubeDeepLink = toYouTubeTimestampLink(h.url, h.startWord);
              return (
                <li
                  key={`${h.videoId}-${h.startWord}-${i}`}
                  className="rounded-lg border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-neutral-950"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <a
                      href={youtubeDeepLink}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
                    >
                      {h.title || h.videoId}
                    </a>
                    <span className="shrink-0 text-xs text-neutral-400">
                      BM25 {h.score.toFixed(2)} · word {h.startWord}
                    </span>
                  </div>
                  <p
                    className="mt-2 text-sm leading-6 text-neutral-800 dark:text-neutral-200"
                    dangerouslySetInnerHTML={{ __html: h.snippet }}
                  />
                </li>
              );
            })}
          </ol>
          <style>{`mark{background:#fef08a;color:inherit;padding:0 .15em;border-radius:2px}
            @media (prefers-color-scheme:dark){mark{background:#854d0e;color:#fef3c7}}`}</style>
        </>
      )}
    </div>
  );
}

// Convert 220-word-window offset to an approximate seconds offset (assumes ~150 wpm spoken).
function toYouTubeTimestampLink(url: string | undefined, startWord: number): string {
  if (!url) return "#";
  const seconds = Math.max(0, Math.round((startWord / 150) * 60));
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}t=${seconds}s`;
}
