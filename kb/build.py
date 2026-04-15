import sqlite3, pathlib, re

root = pathlib.Path(__file__).resolve().parent.parent
src = root / "transcripts" / "clean"
db_path = root / "kb" / "celpip.db"
db_path.parent.mkdir(exist_ok=True)
if db_path.exists(): db_path.unlink()

con = sqlite3.connect(db_path)
con.executescript("""
CREATE TABLE videos (
    id TEXT PRIMARY KEY,
    title TEXT,
    url TEXT,
    upload_date TEXT,
    path TEXT
);
CREATE VIRTUAL TABLE chunks USING fts5(
    video_id UNINDEXED,
    title,
    chunk,
    start_word UNINDEXED,
    tokenize = 'porter unicode61'
);
""")

def chunk_words(words, size=220, overlap=40):
    i = 0
    while i < len(words):
        yield i, " ".join(words[i:i+size])
        i += size - overlap

n_vids = n_chunks = 0
for f in sorted(src.glob("*.txt")):
    lines = f.read_text(encoding="utf-8").splitlines()
    title = lines[0].lstrip("# ").strip()
    url = lines[1].lstrip("# ").strip()
    date = lines[2].lstrip("# ").strip()
    vid = url.rsplit("/", 1)[-1]
    body = " ".join(ln for ln in lines[3:] if ln.strip())
    con.execute("INSERT INTO videos VALUES (?,?,?,?,?)",
                (vid, title, url, date, str(f)))
    for start, chunk in chunk_words(body.split()):
        con.execute("INSERT INTO chunks VALUES (?,?,?,?)",
                    (vid, title, chunk, start))
        n_chunks += 1
    n_vids += 1

con.commit()
con.execute("INSERT INTO chunks(chunks) VALUES('optimize')")
con.commit()
con.close()
print(f"indexed {n_vids} videos, {n_chunks} chunks -> {db_path}")
