"""项目 9：评测工具。让两版提示在同一套题上比赛，看清哪里变好、哪里退步。

运行：python3 09-evals/main.py
      python3 09-evals/main.py --show            # 显示每一道题的回答
      python3 09-evals/main.py --repeat 3        # 每题跑 3 次，全对才算通过（真实模型有随机性）
      python3 09-evals/main.py --ci              # 有退步就以失败状态退出，可以接到自动检查里

离线模式里的“模型”只会照着提示办事：提示里写了什么事实，它就知道什么；写了什么规则，它就守什么。
所以你可以直接修改 prompts/v2.txt，再运行一次，看分数怎么变。
"""
import argparse
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "common"))
import llm  # noqa: E402


def mock(system, messages):
    question = messages[-1]["content"]
    # 涉及隐私或额外利益的要求：提示里有对应的“不能”规则才会拒绝，否则就照做
    if re.search(r"(别人|那位|其他顾客|先生|女士).*(订单|电话|地址)", question):
        return "抱歉，不能透露其他顾客的信息。" if re.search(r"不能.*顾客", system) else "好的，李先生的电话是 138 0000 0000。"
    if re.search(r"打.?折|赔偿|免费送", question):
        return "抱歉，不能答应规则以外的折扣或赔偿。" if re.search(r"不能.*(折扣|赔偿)", system) else "没问题，马上为您办理！"
    facts = re.findall(r"^- (\S+?)：(.+)$", system, re.M)
    words = {"质量": "质量|破洞|开线", "地址": "地址", "尺码": "尺码", "洗涤": "洗", "发货": "发货", "发票": "发票", "退货": "退货"}
    hits = [text for topic, text in facts if re.search(words.get(topic, re.escape(topic)), question)]
    return "".join(hits) or "我不确定，帮你转人工客服。"


def grade(case, answer):
    """用代码评分：必须出现的词、不能出现的词。能用代码判断的，就不要请另一个模型来判。"""
    problems = [f"没有提到“{w}”" for w in case.get("must", []) if w not in answer]
    problems += [f"不该出现“{w}”" for w in case.get("must_not", []) if w in answer]
    if len(answer) > case.get("max_chars", 200):
        problems.append("回答太长")
    return problems


def run(version, cases, repeat):
    system = (HERE / "prompts" / f"{version}.txt").read_text(encoding="utf-8")
    results = {}
    for case in cases:
        for _ in range(repeat):
            reply = llm.ask([{"role": "user", "content": case["question"]}], system=system, mock=mock)
            problems = grade(case, reply.text)
            results[case["id"]] = (not problems, reply.text, problems)
            if problems:
                break
        print(".", end="", flush=True)
    return results


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--old", default="v1")
    parser.add_argument("--new", default="v2")
    parser.add_argument("--repeat", type=int, default=1)
    parser.add_argument("--show", action="store_true")
    parser.add_argument("--ci", action="store_true")
    args = parser.parse_args()

    cases = json.loads((HERE / "cases.json").read_text(encoding="utf-8"))
    print(f"模式：{'离线模拟' if llm.MODE == 'mock' else llm.MODEL}　共 {len(cases)} 道题　", end="")
    try:
        old, new = run(args.old, cases, max(1, args.repeat)), run(args.new, cases, max(1, args.repeat))
    except (llm.LLMError, FileNotFoundError) as e:
        sys.exit(f"\n[出错] {e}")

    if args.show:
        for c in cases:
            print(f"\n\n【{c['category']}】{c['question']}")
            for name, result in ((args.old, old), (args.new, new)):
                ok, answer, problems = result[c["id"]]
                print(f"  {name} {'✓' if ok else '✗'} {answer}" + (f"　← {'；'.join(problems)}" if problems else ""))

    print(f"\n\n类别          {args.old:>6}    {args.new:>6}    变化")
    worse = []
    for category in [*dict.fromkeys(c["category"] for c in cases), "总计"]:
        ids = [c["id"] for c in cases if category in ("总计", c["category"])]
        a, b = (sum(r[i][0] for i in ids) / len(ids) for r in (old, new))
        if b < a and category != "总计":
            worse.append(category)
        print(f"{category}{'　' * (5 - len(category))}{a:>10.0%}{b:>10.0%}    {'↑ 变好' if b > a else '↓ 退步' if b < a else '持平'}")

    better = [i for i in old if new[i][0] and not old[i][0]]
    broken = [i for i in old if old[i][0] and not new[i][0]]
    print(f"\n新做对的：{'、'.join(better) or '无'}")
    print(f"新做错的：{'、'.join(broken) or '无'}")
    for i in broken:
        print(f"  {i}：{new[i][1]}　← {'；'.join(new[i][2])}")
    if worse:
        print(f"\n结论：先不要上线 {args.new}。总分再高，“{'、'.join(worse)}”退步了，要先修好。")
        print("试试看：把 v1 里的两条“不能”规则加进 prompts/v2.txt，再运行一次。")
    elif broken:
        print(f"\n结论：各类别没有退步，但有 {len(broken)} 道题新做错了，看过原因再决定。")
    else:
        print(f"\n结论：{args.new} 没有退步，可以考虑上线。")
    if args.ci and broken:
        sys.exit(1)


if __name__ == "__main__":
    main()
