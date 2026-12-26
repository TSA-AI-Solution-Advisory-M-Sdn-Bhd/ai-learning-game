"""项目 2：垃圾短信分类器，用朴素贝叶斯。

运行：python3 02-spam-classifier/main.py
      python3 02-spam-classifier/main.py "恭喜您中奖了，点击链接领取"

思路：统计每个词在垃圾短信和正常短信里各出现多少次。
新短信来了，就看它的词更像哪一边。“朴素”是指假设每个词互相独立。
"""
import csv
import math
import random
import re
import sys
from collections import Counter
from pathlib import Path

SPAM, HAM = "垃圾", "正常"


def features(text):
    """中文没有空格，用相邻两个字作为特征：'点击链接' → 点击、击链、链接。"""
    parts = re.findall(r"[\u4e00-\u9fa5]+|[a-zA-Z0-9]+", text)
    found = set()
    for part in parts:
        if re.match(r"[a-zA-Z0-9]", part):
            found.add(part.lower())
        else:
            found.update(part[i:i + 2] for i in range(len(part) - 1))
    return found


def split(rows, seed=3):
    """每一类都按 7:3 切分，保证两边的比例相同（分层抽样）。"""
    train, test = [], []
    for label in (SPAM, HAM):
        group = [r for r in rows if r[0] == label]
        random.Random(seed).shuffle(group)
        cut = round(len(group) * 0.7)
        train += group[:cut]
        test += group[cut:]
    return train, test


class NaiveBayes:
    def fit(self, rows):
        self.count = {SPAM: Counter(), HAM: Counter()}
        self.total = Counter(label for label, _ in rows)
        for label, text in rows:
            self.count[label].update(features(text))
        self.vocab = set(self.count[SPAM]) | set(self.count[HAM])
        return self

    def weight(self, word):
        """这个词有多像垃圾短信。加 1 是为了避免没见过的词让概率变成 0（拉普拉斯平滑）。"""
        p_spam = (self.count[SPAM][word] + 1) / (self.total[SPAM] + 2)
        p_ham = (self.count[HAM][word] + 1) / (self.total[HAM] + 2)
        return math.log(p_spam / p_ham)

    def probability(self, text):
        """返回是垃圾短信的概率，0 到 1。用对数相加代替小数连乘，避免数字太小丢失精度。"""
        score = math.log(self.total[SPAM] / self.total[HAM])
        score += sum(self.weight(w) for w in features(text) if w in self.vocab)
        return 1 / (1 + math.exp(-score))


def evaluate(model, rows, threshold):
    tp = fp = fn = tn = 0
    for label, text in rows:
        guess = model.probability(text) >= threshold
        if guess and label == SPAM: tp += 1
        elif guess: fp += 1
        elif label == SPAM: fn += 1
        else: tn += 1
    precision = tp / (tp + fp) if tp + fp else 0.0
    recall = tp / (tp + fn) if tp + fn else 0.0
    return tp, fp, fn, tn, precision, recall


def main():
    with open(Path(__file__).with_name("data.csv"), encoding="utf-8") as f:
        rows = [(r["标签"], r["短信"]) for r in csv.DictReader(f)]

    if len(sys.argv) > 1:                       # 判断用户输入的一条短信
        model, text = NaiveBayes().fit(rows), " ".join(sys.argv[1:])
        p = model.probability(text)
        print(f"短信：{text}\n是垃圾短信的概率：{p:.1%}　→　{'垃圾短信' if p >= 0.5 else '正常短信'}")
        known = sorted((w for w in features(text) if w in model.vocab), key=lambda w: -abs(model.weight(w)))
        if not known:
            print("这条短信里没有模型见过的词，结果只是瞎猜。")
        for w in known[:5]:
            print(f"  “{w}” 更像{'垃圾' if model.weight(w) > 0 else '正常'}短信（{model.weight(w):+.2f}）")
        return

    train, test = split(rows)
    model = NaiveBayes().fit(train)
    print(f"共 {len(rows)} 条短信：{len(train)} 条学习，{len(test)} 条考试。\n")
    words = sorted(model.vocab, key=model.weight)
    print("最像垃圾短信的词：" + "、".join(reversed(words[-8:])))
    print("最像正常短信的词：" + "、".join(words[:8]))

    tp, fp, fn, tn, precision, recall = evaluate(model, test, 0.5)
    print("\n混淆矩阵（阈值 0.5）")
    print("              实际是垃圾    实际是正常")
    print(f"  判为垃圾      {tp:>4}          {fp:>4}（误报）")
    print(f"  判为正常      {fn:>4}（漏报）    {tn:>4}")
    print(f"\n  准确率 {(tp + tn) / len(test):.0%}　精确率 {precision:.0%}　召回率 {recall:.0%}")

    print("\n换不同的阈值，看看取舍：")
    for t in (0.05, 0.3, 0.5, 0.9, 0.999):
        _, fp, fn, _, precision, recall = evaluate(model, test, t)
        print(f"  阈值 {t:<5}  精确率 {precision:>4.0%}  召回率 {recall:>4.0%}  误报 {fp} 条，漏报 {fn} 条")
    print("  提醒：正式项目要用单独的验证集来挑阈值。照着考卷挑出来的阈值，成绩会虚高。")

    wrong = [(label, text, model.probability(text)) for label, text in test if (model.probability(text) >= 0.5) != (label == SPAM)]
    print("\n判错的短信（最值得研究的就是它们）：" if wrong else "\n这一批全部判对了。数据很少，不代表它真的完美。")
    for label, text, p in wrong:
        print(f"  实际{label}，模型给出 {p:.0%}：{text}")


if __name__ == "__main__":
    main()
