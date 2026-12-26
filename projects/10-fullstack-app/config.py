"""所有设置都从环境变量读取，本地开发时可以写在 .env 文件里。"""
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def load_env(path):
    """读取 .env。已经存在的环境变量优先，所以服务器上的设置不会被文件覆盖。"""
    if not path.exists():
        return
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            key, value = line.split("=", 1)
            os.environ.setdefault(key.strip(), value.strip().strip("'\""))


load_env(ROOT / ".env")

HOST = os.environ.get("HOST", "127.0.0.1")              # 127.0.0.1 只有本机能访问；容器里要用 0.0.0.0
PORT = int(os.environ.get("PORT", "8000"))
DB_PATH = os.environ.get("DB_PATH", str(ROOT / "data" / "app.db"))
AI_MODE = os.environ.get("AI_MODE", "mock").lower()     # mock 免费离线；claude 调用真实模型
AI_MODEL = os.environ.get("AI_MODEL", "claude-opus-5-6")
AI_EFFORT = os.environ.get("AI_EFFORT", "medium")
MAX_MESSAGE_CHARS = int(os.environ.get("MAX_MESSAGE_CHARS", "2000"))
HISTORY_MESSAGES = int(os.environ.get("HISTORY_MESSAGES", "20"))        # 每次最多带上多少条历史
RATE_PER_MINUTE = int(os.environ.get("RATE_PER_MINUTE", "10"))          # 每个访客每分钟最多几次提问
DAILY_LIMIT = int(os.environ.get("DAILY_LIMIT", "500"))                 # 全站每天最多几次提问，防止账单失控
SECURE_COOKIE = os.environ.get("SECURE_COOKIE", "0") == "1"             # 正式上线（HTTPS）时设为 1
TRUST_PROXY = os.environ.get("TRUST_PROXY", "0") == "1"                 # 前面有反向代理时设为 1，才读得到访客的真实地址
