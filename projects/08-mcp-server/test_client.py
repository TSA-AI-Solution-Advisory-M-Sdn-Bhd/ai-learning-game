"""测试客户端：扮演 AI 应用，启动服务器，把每一句对话都打印出来，并检查回答是否正确。

运行：python3 08-mcp-server/test_client.py
笔记写在临时文件夹里，不会动到你真正的 notes.json。
"""
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

SERVER = Path(__file__).with_name("server.py")
META = {"io.modelcontextprotocol/protocolVersion": "2026-07-28",
        "io.modelcontextprotocol/clientCapabilities": {},
        "io.modelcontextprotocol/clientInfo": {"name": "test-client", "version": "1.0.0"}}


class Client:
    def __init__(self, notes_file):
        self.process = subprocess.Popen([sys.executable, str(SERVER)], stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                                        stderr=subprocess.DEVNULL, encoding="utf-8",
                                        env={**os.environ, "NOTES_FILE": str(notes_file)})
        self.next_id = 0

    def raw(self, line, expect_reply=True):
        self.process.stdin.write(line + "\n")
        self.process.stdin.flush()
        return json.loads(self.process.stdout.readline()) if expect_reply else None

    def request(self, method, params=None, meta=META):
        self.next_id += 1
        params = {**(params or {}), **({"_meta": meta} if meta else {})}
        message = {"jsonrpc": "2.0", "id": self.next_id, "method": method, "params": params}
        shown = {k: v for k, v in params.items() if k != "_meta"}
        print(f"  → {method} {json.dumps(shown, ensure_ascii=False)}{' + _meta' if meta else ''}")
        reply = self.raw(json.dumps(message, ensure_ascii=False))
        assert reply["id"] == self.next_id, "编号对不上"
        body = json.dumps(reply.get("result", reply.get("error")), ensure_ascii=False)
        print(f"  ← {'错误 ' if 'error' in reply else ''}{body[:170]}{'…' if len(body) > 170 else ''}")
        return reply

    def close(self):
        self.process.stdin.close()
        self.process.wait(timeout=5)
        self.process.stdout.close()


def check(name, ok):
    print(f"    {'✓' if ok else '✗'} {name}\n")
    if not ok:
        raise SystemExit("测试没有通过")


def text_of(reply):
    return reply["result"]["content"][0]["text"]


def modern(folder):
    print("【新版协议 2026-07-28】没有握手，每个请求自带版本\n")
    c = Client(folder / "modern.json")
    r = c.request("server/discover")
    check("能说明自己支持哪些版本", "2026-07-28" in r["result"]["supportedVersions"])
    r = c.request("tools/list")
    check("列出 3 个工具", [t["name"] for t in r["result"]["tools"]] == ["add_note", "list_notes", "search_notes"])
    r = c.request("tools/call", {"name": "add_note", "arguments": {"title": "学习计划", "text": "周末学完第六境"}})
    check("添加笔记成功", r["result"]["resultType"] == "complete" and not r["result"]["isError"])
    r = c.request("tools/call", {"name": "search_notes", "arguments": {"query": "第六境"}})
    check("能搜到刚才的笔记", "学习计划" in text_of(r))
    r = c.request("tools/call", {"name": "add_note", "arguments": {"title": "缺少正文"}})
    check("参数不对时，用 isError 告诉模型", r["result"]["isError"])
    r = c.request("tools/call", {"name": "format_disk", "arguments": {}})
    check("不存在的工具返回 -32602", r["error"]["code"] == -32602)
    r = c.request("tools/list", meta={**META, "io.modelcontextprotocol/protocolVersion": "1999-01-01"})
    check("版本不支持时返回 -32022，并列出支持的版本", r["error"]["code"] == -32022 and r["error"]["data"]["supported"] == ["2026-07-28"])
    r = c.request("tools/list", meta=None)
    check("没有带版本也没有握手，返回 -32602", r["error"]["code"] == -32602)
    print("  → 这不是 JSON")
    check("收到乱码也不会崩溃", c.raw("这不是 JSON")["error"]["code"] == -32700)
    c.close()


def legacy(folder):
    print("【旧版协议 2025-11-25】先握手，再工作\n")
    c = Client(folder / "legacy.json")
    r = c.request("initialize", {"protocolVersion": "2025-11-25", "capabilities": {}, "clientInfo": {"name": "old-client", "version": "0.9"}}, meta=None)
    check("握手成功，双方确认版本", r["result"]["protocolVersion"] == "2025-11-25")
    print("  → notifications/initialized（通知，没有编号，也不会有回答）\n")
    c.raw('{"jsonrpc": "2.0", "method": "notifications/initialized"}', expect_reply=False)
    r = c.request("tools/list", meta=None)
    check("握手之后不必再带版本", len(r["result"]["tools"]) == 3)
    r = c.request("tools/call", {"name": "list_notes", "arguments": {}}, meta=None)
    check("能正常使用工具", text_of(r) == "还没有笔记")
    r = c.request("no/such/method", meta=None)
    check("不认识的方法返回 -32601", r["error"]["code"] == -32601)
    c.close()


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as tmp:
        modern(Path(tmp))
        legacy(Path(tmp))
    print("全部通过。现在可以把 server.py 接到真正的 AI 应用里了，方法写在 server.py 的开头。")
