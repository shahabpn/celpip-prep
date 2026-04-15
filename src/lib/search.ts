import Database from "better-sqlite3";
import path from "node:path";

const DB_PATH = path.join(process.cwd(), "..", "kb", "celpip.db");

let db: Database.Database | null = null;
function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH, { readonly: true, fileMustExist: true });
  }
  return db;
}

export type SearchHit = {
  videoId: string;
  title: string;
  url: string;
  uploadDate: string;
  startWord: number;
  snippet: string;
  score: number;
};

// Escape FTS5 query: wrap each term as a phrase; strip characters that would
// break the parser. If no usable tokens remain, return empty.
function toFtsQuery(raw: string, mode: "AND" | "OR"): string {
  const tokens = raw
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1);
  if (tokens.length === 0) return "";
  const phrases = tokens.map((t) => `"${t}"`);
  return phrases.join(mode === "AND" ? " AND " : " OR ");
}

export type SearchResult = {
  query: string;
  mode: "AND" | "OR" | "none";
  hits: SearchHit[];
};

export function searchTranscripts(rawQuery: string, limit = 20): SearchResult {
  const q = rawQuery.trim();
  if (!q) return { query: q, mode: "none", hits: [] };

  const db = getDb();

  const run = (ftsQuery: string): SearchHit[] => {
    if (!ftsQuery) return [];
    const stmt = db.prepare(`
      SELECT
        c.video_id    AS videoId,
        v.title       AS title,
        v.url         AS url,
        v.upload_date AS uploadDate,
        c.start_word  AS startWord,
        snippet(chunks, 2, '<mark>', '</mark>', '…', 30) AS snippet,
        bm25(chunks)  AS score
      FROM chunks c
      LEFT JOIN videos v ON v.id = c.video_id
      WHERE chunks MATCH ?
      ORDER BY bm25(chunks)
      LIMIT ?
    `);
    return stmt.all(ftsQuery, limit) as SearchHit[];
  };

  // Try AND first; fall back to OR if no hits.
  const andQuery = toFtsQuery(q, "AND");
  let hits = run(andQuery);
  let mode: "AND" | "OR" | "none" = "AND";
  if (hits.length === 0) {
    hits = run(toFtsQuery(q, "OR"));
    mode = hits.length > 0 ? "OR" : "none";
  }

  return { query: q, mode, hits };
}

export function getTranscriptStats(): { videos: number; chunks: number } | null {
  try {
    const db = getDb();
    const v = db.prepare("SELECT COUNT(*) AS n FROM videos").get() as { n: number };
    const c = db.prepare("SELECT COUNT(*) AS n FROM chunks").get() as { n: number };
    return { videos: v.n, chunks: c.n };
  } catch {
    return null;
  }
}
