"""调用大模型的唯一入口。换模型、换服务商，只改这个文件。"""
import re
import time
from pathlib import Path

import config

SYSTEM = (Path(__file__).resolve().parent / "prompts" / "system.txt").read_text(encoding="utf-8").strip()
# 这些模型遇到安全分类器拒绝时，可以让服务器自动换备用模型再试一次
FALLBACK_MODELS = {"claude-opus-5-6", "claude-opus-5-5", "claude-opus-5", "claude-sonnet-5-6", "claude-sonnet-5-5",
                   "claude-fable-5-2", "claude-fable-5-1"}


class LLMError(Exception):
    """消息可以直接显示给用户；detail 只写进日志。"""

    def __init__(self, message, detail=""):
        super().__init__(message)
        self.detail = detail or message


def stream(messages):
    """逐段返回回答：先是若干个 ("text", 文字)，最后一个是 ("done", 用量)。"""
    if config.AI_MODE == "claude":
        yield from _claude(messages)
    else:
        yield from _mock(messages)


def _mock(messages):
    last = messages[-1]["content"]
    if re.search(r"你好|hello|hi\b", last, re.I):
        answer = "你好！我是离线模拟的助手，整套网站已经跑通了。接上真实模型后，我就能自由回答。"
    elif "第一" in last and len(messages) > 1:
        answer = f"你的第一句话是：“{next(m['content'] for m in messages if m['role'] == 'user')}”。我能看到，是因为后端把历史一起发了过来。"
    else:
        answer = f"（离线模拟）收到：“{last[:60]}”。这段文字从后端一点点传到浏览器，并存进了数据库。刷新页面，对话还在。"
    for i in range(0, len(answer), 2):
        yield "text", answer[i:i + 2]
        time.sleep(0.01)
    yield "done", {"input_tokens": sum(len(m["content"]) for m in messages), "output_tokens": len(answer), "stop_reason": "end_turn"}


def _claude(messages):
    try:
        import anthropic
    except ImportError:
        raise LLMError("AI 服务还没有配置好。", "没有安装 anthropic，请运行 pip install -r requirements.txt") from None

    params = {"model": config.AI_MODEL, "max_tokens": 16000, "system": SYSTEM, "messages": messages}
    if config.AI_EFFORT:
        params["output_config"] = {"effort": config.AI_EFFORT}
    if config.AI_MODEL in FALLBACK_MODELS:
        params["betas"] = ["server-side-fallback-2026-07-01"]
        params["fallbacks"] = "default"
    try:
        with anthropic.Anthropic().beta.messages.stream(**params) as s:
            for piece in s.text_stream:
                yield "text", piece
            message = s.get_final_message()
    except anthropic.AuthenticationError as e:
        raise LLMError("AI 服务的身份验证失败，请联系管理员。", repr(e)) from None
    except anthropic.RateLimitError as e:
        raise LLMError("AI 服务正忙，请稍后再试。", repr(e)) from None
    except anthropic.APIStatusError as e:
        raise LLMError("AI 服务暂时出错，请稍后再试。", f"{e.status_code} {e.message}") from None
    except anthropic.APIConnectionError as e:
        raise LLMError("连不上 AI 服务，请稍后再试。", repr(e)) from None
    except (anthropic.AnthropicError, TypeError) as e:
        raise LLMError("AI 服务还没有配置好。", repr(e)) from None
    if message.stop_reason == "refusal":
        raise LLMError("这个问题我不能回答，换一个试试吧。", "refusal")
    usage = message.usage
    yield "done", {"input_tokens": usage.input_tokens + (usage.cache_read_input_tokens or 0) + (usage.cache_creation_input_tokens or 0),
                   "output_tokens": usage.output_tokens, "stop_reason": message.stop_reason}
