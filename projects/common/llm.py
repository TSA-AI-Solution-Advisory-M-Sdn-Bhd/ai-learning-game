"""所有调用大模型的代码都集中在这里。换模型、改重试、记费用，只改这一个文件。

两种模式，用环境变量 AI_MODE 切换：
  mock   （默认）离线模拟。不联网、不花钱，回答由各项目里的简单规则生成。
  claude 调用真实的 Claude 模型。需要先安装 anthropic 库并登录，会产生费用。

其他可选的环境变量：
  AI_MODEL   模型名，默认 claude-opus-5-6
  AI_EFFORT  思考力度：low / medium / high，默认 medium。设为空字符串则不发送
"""
import os
import time
from dataclasses import dataclass, field

MODE = os.environ.get("AI_MODE", "mock").strip().lower()
MODEL = os.environ.get("AI_MODEL", "claude-opus-5-6").strip()
EFFORT = os.environ.get("AI_EFFORT", "medium").strip()
MAX_TOKENS = 16000

# 这些模型遇到安全分类器拒绝时，可以让服务器自动换备用模型再试一次
FALLBACK_MODELS = {
    "claude-opus-5-6", "claude-opus-5-5", "claude-opus-5",
    "claude-sonnet-5-6", "claude-sonnet-5-5", "claude-fable-5-2", "claude-fable-5-1",
}


class LLMError(Exception):
    """给用户看的错误：说清楚发生了什么、可以怎么办。"""


@dataclass
class Reply:
    text: str                                       # 所有文字拼在一起
    stop_reason: str = "end_turn"                   # 为什么停下
    input_tokens: int = 0
    output_tokens: int = 0
    tool_calls: list = field(default_factory=list)  # [{"id", "name", "input"}]
    content: list = field(default_factory=list)     # 原样的内容块，智能体要把它放回历史


def estimate_tokens(text):
    """离线时的粗略估算。真实用量以服务返回的 usage 为准。"""
    chinese = sum("\u4e00" <= c <= "\u9fff" for c in text)
    return max(1, round(chinese * 1.0 + (len(text) - chinese) / 4))


def ask(messages, system="", tools=None, on_text=None, mock=None):
    """发一次请求。

    messages  完整的对话历史。模型没有记忆，每次都要全部发送
    on_text   传入一个函数，就会一边生成一边收到文字（流式输出）
    mock      离线模式下，用这个函数代替模型：mock(system, messages) → 文字 或 内容块列表
    """
    if MODE == "mock":
        return _ask_mock(messages, system, on_text, mock)
    if MODE == "claude":
        return _ask_claude(messages, system, tools, on_text)
    raise LLMError(f"不认识 AI_MODE={MODE}，只能是 mock 或 claude")


def _ask_mock(messages, system, on_text, mock):
    if mock is None:
        raise LLMError("离线模式需要传入 mock 函数")
    result = mock(system, messages)
    content = [{"type": "text", "text": result}] if isinstance(result, str) else result
    text = "".join(b["text"] for b in content if b["type"] == "text")
    calls = [{k: b[k] for k in ("id", "name", "input")} for b in content if b["type"] == "tool_use"]
    if on_text:
        for char in text:               # 假装一个字一个字地生成
            on_text(char)
            time.sleep(0.008)
    return Reply(text, "tool_use" if calls else "end_turn",
                 estimate_tokens(system + str(messages)), estimate_tokens(text + (str(calls) if calls else "")),
                 calls, content)


def _ask_claude(messages, system, tools, on_text):
    try:
        import anthropic
    except ImportError:
        raise LLMError("还没有安装 anthropic 库。先进入虚拟环境，再运行：python3 -m pip install anthropic") from None

    params = {"model": MODEL, "max_tokens": MAX_TOKENS, "messages": messages}
    if system:
        params["system"] = system
    if EFFORT:
        params["output_config"] = {"effort": EFFORT}
    if tools:
        params["tools"] = [{**t, "strict": True} for t in tools]     # strict：参数必须符合说明书
    if MODEL in FALLBACK_MODELS:
        params["betas"] = ["server-side-fallback-2026-07-01"]
        params["fallbacks"] = "default"

    try:
        client = anthropic.Anthropic()      # 自动读取登录信息或 ANTHROPIC_API_KEY；遇到限流会自动重试两次
        if on_text and not tools:
            with client.beta.messages.stream(**params) as stream:
                for piece in stream.text_stream:
                    on_text(piece)
                message = stream.get_final_message()
        else:
            message = client.beta.messages.create(**params)
            if message.stop_reason == "schema_enforcement_failed":   # 参数没能符合格式，整份丢弃，重发一次
                message = client.beta.messages.create(**params)
    except anthropic.AuthenticationError:
        raise LLMError("身份验证失败（401）。请重新登录，或检查密钥是否有效。") from None
    except anthropic.RateLimitError:
        raise LLMError("请求太频繁，被限流了（429）。等一会儿再试。") from None
    except anthropic.APIStatusError as e:
        raise LLMError(f"服务返回错误 {e.status_code}：{e.message}") from None
    except anthropic.APIConnectionError:
        raise LLMError("连不上服务，请检查网络。") from None
    except (anthropic.AnthropicError, TypeError) as e:      # 例如完全没有登录信息
        raise LLMError(f"无法发出请求：{e}") from None

    # 先看停止原因，再读内容
    if message.stop_reason == "refusal":
        raise LLMError("模型拒绝了这个请求。换一种问法，或检查内容是否合适。")
    if message.stop_reason == "schema_enforcement_failed":
        raise LLMError("模型两次都没能生成符合格式的工具参数，请稍后再试。")
    text = "".join(b.text for b in message.content if b.type == "text")
    calls = [{"id": b.id, "name": b.name, "input": b.input} for b in message.content if b.type == "tool_use"]
    usage = message.usage
    total_in = usage.input_tokens + (usage.cache_read_input_tokens or 0) + (usage.cache_creation_input_tokens or 0)
    return Reply(text, message.stop_reason, total_in, usage.output_tokens, calls, message.content)
