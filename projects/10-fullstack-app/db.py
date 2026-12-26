"""数据库。用 SQLite，一个文件就是整个数据库，不需要另外安装服务。"""
import sqlite3
from contextlib import contextmanager
from pathlib import Path

SCHEMA = """
CREATE TABLE IF NOT EXISTS messages (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT NOT NULL,
  role       TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content    TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_messages_session ON messages (session_id, id);
"""


class Database:
    def __init__(self, path):
        self.path = str(path)
        Path(self.path).parent.mkdir(parents=True, exist_ok=True)
        with self.connect() as c:
            c.execute("PRAGMA journal_mode = WAL")      # 读和写不互相阻塞
            c.executescript(SCHEMA)

    @contextmanager
    def connect(self):
        """每次请求用自己的连接。成功就提交，出错就撤销。"""
        c = sqlite3.connect(self.path, timeout=10)
        try:
            with c:
                yield c
        finally:
            c.close()

    # 下面的 ? 是占位符。永远不要把用户输入直接拼进 SQL，否则会有注入漏洞
    def history(self, session_id, limit):
        with self.connect() as c:
            rows = c.execute("SELECT role, content FROM messages WHERE session_id = ? ORDER BY id DESC LIMIT ?",
                             (session_id, limit)).fetchall()
        return [{"role": r, "content": t} for r, t in reversed(rows)]

    def save_turn(self, session_id, question, answer):
        """一问一答一起保存，要么都成功，要么都不保存。"""
        with self.connect() as c:
            c.executemany("INSERT INTO messages (session_id, role, content) VALUES (?, ?, ?)",
                          [(session_id, "user", question), (session_id, "assistant", answer)])

    def clear(self, session_id):
        with self.connect() as c:
            c.execute("DELETE FROM messages WHERE session_id = ?", (session_id,))

    def ping(self):
        with self.connect() as c:
            c.execute("SELECT 1 FROM messages LIMIT 1")
