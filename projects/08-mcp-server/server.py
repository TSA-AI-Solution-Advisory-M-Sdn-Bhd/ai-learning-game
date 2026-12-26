"""项目 8：自己写一个 MCP 服务器，一个小小的笔记本。只用标准库，方便看清协议的每一步。

它由 AI 应用来启动，双方用标准输入输出对话，一行一条 JSON。直接运行它会静静等待，这是正常的。
想看完整的对话过程，运行：python3 08-mcp-server/test_client.py

接到 Claude Code（把路径换成你电脑上的绝对路径）：
  claude mcp add my-notes -- python3 /绝对路径/08-mcp-server/server.py

同时支持两代协议：
  新版 2026-07-28 起：没有握手，每个请求都在 _meta 里自带协议版本和能力说明
  旧版 2025-11-25 及更早：先 initialize 握手，之后的请求不带版本
正式项目建议用官方 SDK，它会替你处理这些细节。
"""
import json
import os
import sys
from datetime import datetime
from pathlib import Path

SERVER_INFO = {"name": "my-notes", "version": "1.0.0"}
INSTRUCTIONS = "一个本地笔记本。可以添加、列出和搜索笔记。"
MODERN = ["2026-07-28"]
LEGACY = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"]
META_VERSION = "io.modelcontextprotocol/protocolVersion"
META_CAPS = "io.modelcontextprotocol/clientCapabilities"
NOTES_FILE = Path(os.environ.get("NOTES_FILE") or Path(__file__).with_name("notes.json"))


def log(text):
    """日志只能写到标准错误。写到标准输出（例如用 print）会混进协议消息，通信就断了。"""
    print(text, file=sys.stderr, flush=True)


# ---------- 真正干活的函数 ----------
def load_notes():
    return json.loads(NOTES_FILE.read_text(encoding="utf-8")) if NOTES_FILE.exists() else []


def show(notes):
    return "\n".join(f"{n['id']}. 《{n['title']}》{n['text']}（{n['time']}）" for n in notes)


def add_note(title, text):
    if not title.strip():
        raise ValueError("标题不能为空")
    notes = load_notes()
    note = {"id": max((n["id"] for n in notes), default=0) + 1, "title": title.strip()[:100],
            "text": text[:5000], "time": datetime.now().strftime("%Y-%m-%d %H:%M")}
    NOTES_FILE.write_text(json.dumps(notes + [note], ensure_ascii=False, indent=2), encoding="utf-8")
    return f"已保存第 {note['id']} 条笔记《{note['title']}》"


def list_notes():
    return show(load_notes()) or "还没有笔记"


def search_notes(query):
    found = [n for n in load_notes() if query.lower() in (n["title"] + n["text"]).lower()]
    return show(found) or f"没有找到包含“{query}”的笔记"


def tool(func, description, **properties):
    return {"func": func, "spec": {"name": func.__name__, "description": description, "inputSchema": {
        "type": "object", "properties": {k: {"type": "string", "description": v} for k, v in properties.items()},
        "required": list(properties), "additionalProperties": False}}}


TOOLS = {t["spec"]["name"]: t for t in (
    tool(add_note, "添加一条笔记。只在用户要求记录时使用。", title="笔记标题", text="笔记正文"),
    tool(list_notes, "列出全部笔记。"),
    tool(search_notes, "按关键词搜索笔记的标题和正文。", query="要找的关键词"),
)}


# ---------- 协议 ----------
class RpcError(Exception):
    def __init__(self, code, message, data=None):
        super().__init__(message)
        self.body = {"code": code, "message": message, **({"data": data} if data is not None else {})}


class Server:
    def __init__(self):
        self.legacy = False         # 收到过 initialize，就按旧版协议回答

    def handle(self, message):
        """处理一条消息，返回要发回去的内容。通知不需要回答，返回 None。"""
        if not isinstance(message, dict) or message.get("jsonrpc") != "2.0" or not isinstance(message.get("method"), str):
            return {"jsonrpc": "2.0", "id": None, "error": {"code": -32600, "message": "不是有效的请求"}}
        if "id" not in message:
            return None
        reply = {"jsonrpc": "2.0", "id": message["id"]}
        try:
            return {**reply, "result": self.dispatch(message["method"], message.get("params") or {})}
        except RpcError as e:
            return {**reply, "error": e.body}
        except Exception as e:
            log(f"内部错误：{e!r}")         # 细节留在日志里，不发给对方
            return {**reply, "error": {"code": -32603, "message": "服务器内部错误"}}

    def dispatch(self, method, params):
        if not isinstance(params, dict):
            raise RpcError(-32602, "params 必须是对象")
        if method == "initialize":          # 旧版握手
            self.legacy = True
            wanted = params.get("protocolVersion")
            return {"protocolVersion": wanted if wanted in LEGACY else LEGACY[0],
                    "capabilities": {"tools": {}}, "serverInfo": SERVER_INFO, "instructions": INSTRUCTIONS}

        meta = params.get("_meta") if isinstance(params.get("_meta"), dict) else {}
        modern = META_VERSION in meta
        if modern:
            if meta[META_VERSION] not in MODERN:
                raise RpcError(-32022, "不支持这个协议版本", {"supported": MODERN, "requested": meta[META_VERSION]})
            if META_CAPS not in meta:
                raise RpcError(-32602, f"_meta 里缺少 {META_CAPS}")
        elif not self.legacy:
            raise RpcError(-32602, f"_meta 里缺少 {META_VERSION}")

        complete = {"resultType": "complete"} if modern else {}
        cache = {"ttlMs": 300000, "cacheScope": "public"} if modern else {}     # 告诉对方清单可以缓存 5 分钟
        if method == "server/discover" and modern:
            return {**complete, "supportedVersions": MODERN, "capabilities": {"tools": {}}, "instructions": INSTRUCTIONS,
                    "_meta": {"io.modelcontextprotocol/serverInfo": SERVER_INFO}, **cache}
        if method == "ping" and not modern:
            return {}
        if method == "tools/list":
            return {**complete, "tools": [t["spec"] for t in TOOLS.values()], **cache}
        if method == "tools/call":
            text, failed = self.call(params.get("name"), params.get("arguments") or {})
            return {**complete, "content": [{"type": "text", "text": text}], "isError": failed}
        raise RpcError(-32601, f"没有这个方法：{method}")

    def call(self, name, args):
        if not isinstance(name, str) or name not in TOOLS:
            raise RpcError(-32602, f"没有这个工具：{name}")
        properties = TOOLS[name]["spec"]["inputSchema"]["properties"]
        # 参数不对、执行失败，都用 isError 告诉模型，让它有机会改正
        if not isinstance(args, dict) or set(args) != set(properties) or not all(isinstance(v, str) for v in args.values()):
            return f"参数不正确。需要且只需要这些文字参数：{'、'.join(properties) or '无'}", True
        try:
            return TOOLS[name]["func"](**args), False
        except (ValueError, OSError) as e:
            log(f"{name} 失败：{e!r}")
            return f"执行失败：{e if isinstance(e, ValueError) else '无法读写笔记文件'}", True


def main():
    sys.stdin.reconfigure(encoding="utf-8")
    sys.stdout.reconfigure(encoding="utf-8")
    server = Server()
    log("笔记本服务器已启动，等待消息")
    for line in sys.stdin:
        if not line.strip():
            continue
        try:
            reply = server.handle(json.loads(line))
        except json.JSONDecodeError:
            reply = {"jsonrpc": "2.0", "id": None, "error": {"code": -32700, "message": "不是合法的 JSON"}}
        if reply is not None:
            print(json.dumps(reply, ensure_ascii=False), flush=True)


if __name__ == "__main__":
    main()
