import { searchTranscripts, getTranscriptStats } from "@/lib/search";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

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
    <div className="mx-auto max-w-6xl px-3 py-5 sm:px-6 sm:py-8">
      <header className="mb-5">
        <h1 className="text-2xl font-semibold sm:text-3xl">Search transcripts</h1>
        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
          Full-text search over{" "}
          {stats ? (
            <>
              <strong>{stats.videos}</strong> CELPIP tutorials ({stats.chunks} chunks)
            </>
          ) : (
            "the transcript corpus"
          )}{" "}
          · BM25-ranked, Porter-stemmed, AND with OR fallback.
        </p>
      </header>

      <form method="get" className="mb-5 flex gap-2">
        <Input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="e.g. task 6 listening notes"
          className="flex-1"
          autoFocus
        />
        <Button type="submit">Search</Button>
      </form>

      {!q && (
        <Card>
          <CardContent>
            <p className="mb-2 text-sm font-medium">Try these queries:</p>
            <ul className="grid gap-1.5 sm:grid-cols-2">
              {[
                "top 20 words writing",
                "task 6 notes",
                "nervous speaking",
                "reading part 1 speed",
                "clb 12 strategy",
                "tone register",
                "email checklist",
                "test day",
              ].map((ex) => (
                <li key={ex}>
                  <a href={`/search?q=${encodeURIComponent(ex)}`} className="text-sm text-primary hover:underline">
                    {ex}
                  </a>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {result && result.hits.length === 0 && (
        <Card>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              No matches for <strong>{result.query}</strong>. Try fewer or different terms.
            </p>
          </CardContent>
        </Card>
      )}

      {result && result.hits.length > 0 && (
        <>
          <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
            <span>{result.hits.length} results</span>
            <Badge variant="outline" className="text-[10px]">
              mode: {result.mode}
            </Badge>
          </div>
          <ol className="space-y-3">
            {result.hits.map((h, i) => {
              const deepLink = toYouTubeTimestampLink(h.url, h.startWord);
              return (
                <li key={`${h.videoId}-${h.startWord}-${i}`}>
                  <Card size="sm">
                    <CardContent>
                      <div className="flex items-start justify-between gap-3">
                        <a
                          href={deepLink}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm font-medium text-primary hover:underline"
                        >
                          {h.title || h.videoId}
                        </a>
                        <Badge variant="outline" className="shrink-0 text-[10px]">
                          BM25 {h.score.toFixed(2)}
                        </Badge>
                      </div>
                      <p
                        className="mt-2 text-sm leading-6 text-foreground/90 [&_mark]:rounded [&_mark]:bg-amber-200 [&_mark]:px-0.5 [&_mark]:text-amber-950 [&_mark]:dark:bg-amber-900/50 [&_mark]:dark:text-amber-100"
                        dangerouslySetInnerHTML={{ __html: h.snippet }}
                      />
                    </CardContent>
                  </Card>
                </li>
              );
            })}
          </ol>
        </>
      )}
    </div>
  );
}

function toYouTubeTimestampLink(url: string | undefined, startWord: number): string {
  if (!url) return "#";
  const seconds = Math.max(0, Math.round((startWord / 150) * 60));
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}t=${seconds}s`;
}
