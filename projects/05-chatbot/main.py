"""项目 5：命令行聊天机器人。

运行：python3 05-chatbot/main.py
聊天时可以输入：/history 查看历史　/new 开始新对话　/exit 退出

要点：模型没有记忆。它之所以“记得”，是因为我们每次都把历史对话一起发过去。
"""
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "common"))
import llm  # noqa: E402

MAX_TURNS = 6       # 最多带上最近几轮（一问一答算一轮）。改成 1，看看它会忘记什么


def trim(history, max_turns=MAX_TURNS):
    """只保留最近几轮。必须从用户的消息开始，否则顺序就乱了。

    历史里只存文字，不存思考内容，所以可以放心删掉前面的部分。
    """
    kept = history[-(max_turns * 2 - 1):] if history and history[-1]["role"] == "user" else history[-max_turns * 2:]
    while kept and kept[0]["role"] != "user":
        kept = kept[1:]
    return kept


def mock(system, messages):
    """离线模拟：几条简单规则。它只能看到传给它的 messages，和真实模型一样没有其他记忆。"""
    said = [m["content"] for m in messages if m["role"] == "user"]
    last = said[-1]
    name = next((m.group(1) for s in reversed(said) if (m := re.search(r"我叫([\u4e00-\u9fa5A-Za-z]{1,8})", s)) and "什么" not in m.group(1)), None)
    if re.search(r"我(叫|的名字).*(什么|吗|？)|记得我", last):
        return f"你叫{name}，刚才你告诉过我。" if name else "你还没有告诉我，或者那句话已经超出了我能看到的历史。"
    if re.search(r"我叫", last) and name:
        return f"你好，{name}！我记下了。想从哪个 AI 概念聊起？"
    facts = {
        "token": "token 是模型读写文字的最小单位，可能是一个字，也可能是半个词。就像乐高积木，再长的文章也是一块块拼起来的。",
        "过拟合": "过拟合就是把练习题的答案背下来了，换一套题就不会做。解决办法有增加数据、简化模型、提前停止。",
        "RAG": "RAG 就是开卷考试：先查资料，再回答。资料换了，答案就跟着更新，不必重新训练。",
        "幻觉": "幻觉是模型说得很流畅，但内容是错的。它擅长写出像样的句子，并不自带事实核对。",
        "温度": "温度控制抽词的胆量。温度低，每次都差不多；温度高，更有变化，也更容易跑题。",
    }
    for word, answer in facts.items():
        if word.lower() in last.lower():
            return answer
    if re.search(r"你好|嗨|hello|hi", last, re.I):
        return "你好！我是小闯。可以问我 token、过拟合、RAG、幻觉、温度，或者告诉我你叫什么。"
    return f"（离线模拟）我收到了：“{last[:40]}”。我只会几条固定规则，接上真实模型后才能自由回答。试试问我：什么是过拟合？"


def main():
    system = Path(__file__).with_name("system.txt").read_text(encoding="utf-8").strip()
    history, total_in, total_out = [], 0, 0
    print(f"模式：{'离线模拟' if llm.MODE == 'mock' else llm.MODEL}　输入 /exit 退出\n")
    while True:
        try:
            text = input("你：").strip()
        except (EOFError, KeyboardInterrupt):
            print()
            break
        if not text:
            continue
        if text == "/exit":
            break
        if text == "/new":
            history = []
            print("（已开始新对话，之前的内容它都看不到了）\n")
            continue
        if text == "/history":
            for m in trim(history) or [{"role": "-", "content": "还没有对话"}]:
                print(f"  [{m['role']}] {m['content']}")
            print()
            continue

        history.append({"role": "user", "content": text})
        print("小闯：", end="", flush=True)
        try:
            reply = llm.ask(trim(history), system=system, mock=mock,
                            on_text=lambda piece: print(piece, end="", flush=True))
        except llm.LLMError as e:
            history.pop()       # 这一问没有得到回答，从历史里拿掉，保持一问一答
            print(f"\n[出错] {e}\n")
            continue
        except KeyboardInterrupt:
            history.pop()
            print("\n（已停止生成）\n")
            continue
        history.append({"role": "assistant", "content": reply.text or "（没有内容）"})
        total_in += reply.input_tokens
        total_out += reply.output_tokens
        cut = "　[达到长度上限，回答被截断]" if reply.stop_reason == "max_tokens" else ""
        about = "约 " if llm.MODE == "mock" else ""
        print(f"\n  ↳ 本次输入 {about}{reply.input_tokens} token，输出 {about}{reply.output_tokens} token{cut}\n")
    print(f"再见！这次一共输入 {total_in} token，输出 {total_out} token。")


if __name__ == "__main__":
    main()
