"""项目 7：会用工具的智能体。

运行：python3 07-tool-agent/main.py "128 乘 46 再减 300 是多少？"
      python3 07-tool-agent/main.py "添加待办 周五交报告"
      python3 07-tool-agent/main.py "列出待办"

智能体 = 模型 + 工具 + 循环。核心就是下面的 run()：
问模型 → 它要用工具 → 我们检查并执行 → 把结果告诉它 → 再问，直到它给出最终回答。
"""
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "common"))
import llm  # noqa: E402
from tools import FUNCTIONS, NEEDS_CONFIRM, TOOLS, validate  # noqa: E402

MAX_STEPS = 8       # 步数上限，防止它原地打转、不停花钱

SYSTEM = """你是一个会使用工具的个人助手，用简体中文回答。
- 算数、日期一律用工具，不要凭感觉。
- 工具返回错误时，看懂原因再决定重试或告诉用户。
- 用户拒绝某个动作时，不要换个方式再试，直接说明没有执行。"""


def confirm(name, args):
    """会改动数据的动作，由人来决定。直接按回车等于不同意。"""
    detail = "，".join(f"{k}={v}" for k, v in args.items())
    try:
        return input(f"  ❓ 智能体想执行 {name}（{detail}），同意吗？[y/N] ").strip().lower() in ("y", "yes", "是", "同意")
    except EOFError:
        print()
        return False


def execute(call, ask_human=confirm):
    """执行一次工具调用，返回要交给模型的结果。任何错误都变成文字，不让程序崩溃。"""
    name, args = call["name"], call["input"]
    try:
        validate(name, args)
        if name in NEEDS_CONFIRM and not ask_human(name, args):
            return "用户拒绝了这个动作，没有执行。", True
        return FUNCTIONS[name](**args), False
    except ValueError as e:
        return f"错误：{e}", True


def run(task, ask_human=confirm, log=print):
    messages = [{"role": "user", "content": task}]
    for step in range(1, MAX_STEPS + 1):
        reply = llm.ask(messages, system=SYSTEM, tools=TOOLS, mock=mock)
        if reply.stop_reason == "max_tokens":       # 可能只生成了一半的工具参数，不能执行
            return "回答太长被截断了，请把任务拆小一点。"
        if reply.stop_reason != "tool_use":
            return reply.text

        messages.append({"role": "assistant", "content": reply.content})     # 原样放回历史，不删不改
        results = []
        for call in reply.tool_calls:               # 一次可能要求用好几个工具
            log(f"  第 {step} 步  🔧 {call['name']} {call['input']}")
            output, failed = execute(call, ask_human)
            log(f"           {'✗' if failed else '✓'} {output}")
            results.append({"type": "tool_result", "tool_use_id": call["id"], "content": output, "is_error": failed})
        messages.append({"role": "user", "content": results})                # 所有结果放在同一条消息里
    return f"已经走了 {MAX_STEPS} 步还没有完成，先停下来。请把任务说得更具体一些。"


# ---------- 离线模拟的“模型”：用规则决定下一步，方便你不花钱就看懂整个循环 ----------
def to_expression(text):
    """'128 乘 46 再减 300' → '(128*46)-300'"""
    text = re.sub(r"乘以|乘|×|x|X", "*", text)
    text = re.sub(r"除以|÷", "/", text)
    text = re.sub(r"加上|加", "+", text)
    text = re.sub(r"减去|减", "-", text)
    expression = ""
    for part in re.split(r"再|然后", text):
        part = "".join(re.findall(r"[\d.+\-*/()%]", part))
        expression = f"({expression}){part}" if expression and part else expression or part
    return expression


def mock(system, messages):
    task, last = messages[0]["content"], messages[-1]["content"]
    if isinstance(last, list):                      # 刚收到工具结果，用它来回答
        result = last[0]
        if result["is_error"]:
            return "没有完成。" + result["content"]
        return "结果如下：\n" + result["content"] if "\n" in result["content"] else f"完成了。{result['content']}"

    call = lambda name, **args: [{"type": "tool_use", "id": f"mock_{len(messages)}", "name": name, "input": args}]
    if m := re.search(r"(?:添加|新增|加一条|记一个)待办[：:\s]*(.+)", task):
        return call("add_todo", text=m.group(1).strip())
    if m := re.search(r"完成(?:第)?\s*(\d+)|(?:第)\s*(\d+)\s*(?:项|条).*完成", task):
        return call("complete_todo", id=int(m.group(1) or m.group(2)))
    if "待办" in task:
        return call("list_todos")
    if m := re.search(r"(\d+)\s*天[后之]", task):
        return call("get_date", days_from_today=int(m.group(1)))
    for word, days in (("后天", 2), ("明天", 1), ("昨天", -1), ("今天", 0), ("星期几", 0)):
        if word in task:
            return call("get_date", days_from_today=days)
    if re.search(r"\d", task) and re.search(r"[+\-*/%]", to_expression(task)):
        return call("calculate", expression=to_expression(task))
    return "（离线模拟）我只看得懂算术、日期和待办。例如：“3 加 5 再乘 2 是多少”“10 天后是星期几”“添加待办 买牛奶”。"


def main():
    task = " ".join(sys.argv[1:]).strip() or "128 乘 46 再减 300 是多少？"
    print(f"模式：{'离线模拟' if llm.MODE == 'mock' else llm.MODEL}\n任务：{task}\n")
    try:
        print(f"\n{run(task)}")
    except llm.LLMError as e:
        sys.exit(f"[出错] {e}")


if __name__ == "__main__":
    main()
