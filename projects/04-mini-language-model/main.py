"""项目 4：迷你语言模型。用 BPE 分词，用 n-gram 预测下一个 token。

运行：python3 04-mini-language-model/main.py
      python3 04-mini-language-model/main.py --start 明月 --temperature 1.2

它和大语言模型做的是同一件事：看前文，算出下一个 token 的概率，抽一个，再继续。
区别在于它只数“见过几次”，大模型用几十亿以上的参数来归纳规律。
"""
import argparse
import math
import random
from collections import Counter, defaultdict
from pathlib import Path

PUNCT = set("，。！？、；：\n")
END = "\n"


def merge(tokens, pair):
    out, i = [], 0
    while i < len(tokens):
        if i + 1 < len(tokens) and (tokens[i], tokens[i + 1]) == pair:
            out.append(tokens[i] + tokens[i + 1])
            i += 2
        else:
            out.append(tokens[i])
            i += 1
    return out


class BPE:
    """反复找出最常相邻的一对，把它们合成一个新 token。"""

    def train(self, text, merges):
        tokens, self.merges = list(text), []
        for _ in range(merges):
            pairs = Counter(p for p in zip(tokens, tokens[1:]) if not (p[0] in PUNCT or p[1] in PUNCT))
            if not pairs:
                break
            pair, count = max(pairs.items(), key=lambda kv: (kv[1], kv[0]))
            if count < 2:
                break
            tokens = merge(tokens, pair)
            self.merges.append((pair, count))
        return tokens

    def encode(self, text):
        tokens = list(text)
        for pair, _ in self.merges:
            tokens = merge(tokens, pair)
        return tokens


class NGram:
    """看最近的 0、1、2 个 token，混合三种统计。前文越长越准，但越容易没见过。"""

    WEIGHTS = (0.03, 0.42, 0.55)

    def train(self, tokens):
        self.tables = [defaultdict(Counter) for _ in self.WEIGHTS]
        for i, token in enumerate(tokens):
            for n, table in enumerate(self.tables):
                if i >= n:
                    table[tuple(tokens[i - n:i])][token] += 1
        return self

    def next_probs(self, context):
        probs, used = Counter(), 0.0
        for n, (table, weight) in enumerate(zip(self.tables, self.WEIGHTS)):
            seen = table.get(tuple(context[len(context) - n:])) if len(context) >= n else None
            if not seen:
                continue
            total = sum(seen.values())
            used += weight
            for token, c in seen.items():
                probs[token] += weight * c / total
        return {t: p / used for t, p in probs.items()}


def sample(probs, temperature, top_p, rng):
    """温度：低则保守，高则大胆。Top-p：只在累计概率达到 p 的候选里抽。"""
    if temperature <= 0:
        return max(probs, key=probs.get)
    logits = {t: math.log(p) / temperature for t, p in probs.items()}
    top = max(logits.values())
    scaled = {t: math.exp(v - top) for t, v in logits.items()}
    total = sum(scaled.values())
    kept, cumulative = [], 0.0
    for token, value in sorted(scaled.items(), key=lambda kv: -kv[1]):
        kept.append((token, value))
        cumulative += value / total
        if cumulative >= top_p:
            break
    return rng.choices([t for t, _ in kept], [v for _, v in kept])[0]


def generate(model, bpe, start, temperature, top_p, rng, sentences=2):
    tokens = [END] + bpe.encode(start)
    text, ended = start, 0
    for _ in range(80):
        token = sample(model.next_probs(tokens), temperature, top_p, rng)
        if token == END:
            if ended:
                break
            continue
        tokens.append(token)
        text += token
        ended += token == "。"
        if ended >= sentences:
            break
    return text


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--start", default="春", help="开头的字")
    parser.add_argument("--temperature", type=float, default=None, help="0 到 2，越大越大胆")
    parser.add_argument("--top-p", type=float, default=0.95)
    parser.add_argument("--merges", type=int, default=120, help="BPE 合并次数")
    parser.add_argument("--seed", type=int, default=None, help="固定随机种子，可以重现结果")
    args = parser.parse_args()
    if not args.start.strip():
        parser.error("--start 不能为空")
    if not 0 < args.top_p <= 1:
        parser.error("--top-p 要在 0 到 1 之间")

    text = Path(__file__).with_name("corpus.txt").read_text(encoding="utf-8")
    bpe = BPE()
    tokens = bpe.train(text, args.merges)
    model = NGram().train([END] + tokens)
    print(f"语料 {len(text)} 个字符，BPE 合并 {len(bpe.merges)} 次后是 {len(tokens)} 个 token。")
    print("最先合并的几对：" + "　".join(f"{a}+{b}（{c} 次）" for (a, b), c in bpe.merges[:8]))
    print("分词示例：" + " | ".join(bpe.encode("明月何时照我还，春风又绿江南岸。")))

    context = [END] + bpe.encode(args.start)
    ranked = sorted(model.next_probs(context).items(), key=lambda kv: -kv[1])[:6]
    print(f"\n看到“{args.start}”之后，下一个 token 的概率：")
    for token, p in ranked:
        print(f"  {'换行' if token == END else token:<4} {'█' * max(1, round(p * 40))} {p:.1%}")

    rng = random.Random(args.seed)
    for t in ([args.temperature] if args.temperature is not None else [0.3, 0.9, 1.6]):
        print(f"\n温度 {t}：")
        for _ in range(3):
            print("  " + generate(model, bpe, args.start, t, args.top_p, rng))
    print("\n它只会拼接见过的片段，读起来像诗，却不明白意思。规模和训练方法，才是大模型与它的差别。")


if __name__ == "__main__":
    main()
