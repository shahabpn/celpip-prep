#!/usr/bin/env python3
"""Search the CELPIP transcript knowledge base.

Usage:
  python3 search.py "speaking task 2 tips"
  python3 search.py -n 10 "writing task 1 email structure"
"""
import sqlite3, sys, argparse, pathlib, textwrap

db = pathlib.Path(__file__).with_name("celpip.db")

ap = argparse.ArgumentParser()
ap.add_argument("query", nargs="+")
ap.add_argument("-n", type=int, default=5, help="number of results")
ap.add_argument("--full", action="store_true", help="print full chunk")
args = ap.parse_args()

raw = " ".join(args.query)
# Quote bare terms so digits/punct don't break FTS5 syntax; join with AND first.
terms = [f'"{t}"' for t in raw.split() if t]
con = sqlite3.connect(db)
con.row_factory = sqlite3.Row

def run(q):
    return con.execute("""
SELECT video_id, title, start_word,
           snippet(chunks, 2, '«', '»', ' … ', 18) AS snip,
           chunk,
           bm25(chunks) AS score
    FROM chunks
    WHERE chunks MATCH ?
    ORDER BY score
    LIMIT ?
    """, (q, args.n)).fetchall()

rows = run(" AND ".join(terms))
if not rows:
    rows = run(" OR ".join(terms))
    if rows: print("(no AND match — showing OR results)")

if not rows:
    print("no matches"); sys.exit(0)

for r in rows:
    url = f"https://youtu.be/{r['video_id']}"
    print(f"\n── {r['title']}")
    print(f"   {url}  (score {r['score']:.2f}, word #{r['start_word']})")
    body = r['chunk'] if args.full else r['snip']
    print(textwrap.fill(body, width=92, initial_indent="   ", subsequent_indent="   "))
