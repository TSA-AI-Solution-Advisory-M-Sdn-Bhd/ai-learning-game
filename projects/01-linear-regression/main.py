"""项目 1：线性回归，用梯度下降从 60 套房子里学出价格公式。

运行：python3 01-linear-regression/main.py
      python3 01-linear-regression/main.py --lr 1.1     # 看看学习率太大会怎样
"""
import argparse
import csv
import random
from pathlib import Path

LEARNING_RATE = 0.1     # 试试改成 0.001 或 1.1
EPOCHS = 200            # 把训练数据完整看多少遍
FEATURES = ["面积", "房间数", "房龄"]


def load(path):
    with open(path, encoding="utf-8") as f:
        rows = list(csv.DictReader(f))
    X = [[float(r[name]) for name in FEATURES] for r in rows]
    y = [float(r["价格"]) for r in rows]
    return X, y


def split(X, y, test_ratio=0.2, seed=1):
    """留出一部分房子做期末考试，训练时绝对不看。"""
    index = list(range(len(X)))
    random.Random(seed).shuffle(index)
    cut = int(len(index) * (1 - test_ratio))
    train, test = index[:cut], index[cut:]
    pick = lambda data, ids: [data[i] for i in ids]
    return pick(X, train), pick(y, train), pick(X, test), pick(y, test)


def fit_scaler(X):
    """算出每一列的平均值和标准差。只能用训练集来算，否则就是数据泄漏。"""
    means, stds = [], []
    for column in zip(*X):
        mean = sum(column) / len(column)
        std = (sum((v - mean) ** 2 for v in column) / len(column)) ** 0.5
        means.append(mean)
        stds.append(std or 1.0)
    return means, stds


def scale(X, means, stds):
    """标准化：让面积（几十到一百多）和房间数（1 到 5）处在同一个尺度。"""
    return [[(v - m) / s for v, m, s in zip(row, means, stds)] for row in X]


def predict(row, weights, bias):
    return sum(w * v for w, v in zip(weights, row)) + bias


def mse(X, y, weights, bias):
    """均方误差：每套房子的误差平方，再取平均。"""
    return sum((predict(row, weights, bias) - t) ** 2 for row, t in zip(X, y)) / len(y)


def train(X, y, lr, epochs):
    weights, bias = [0.0] * len(X[0]), 0.0
    first = mse(X, y, weights, bias)
    for epoch in range(epochs + 1):
        loss = mse(X, y, weights, bias)
        if epoch in (0, 1, 2, 5, 10, 20, 50, 100, 200) or epoch == epochs:
            bar = "█" * min(40, max(1, round(40 * loss / first)))
            print(f"  第 {epoch:>3} 轮  损失 {loss:>14,.1f}  {bar}")
        if loss > first * 1e6:
            print("\n  发散了！步子太大，每走一步都离谷底更远。把学习率调小再试。")
            return None

        # 梯度：每个参数增加一点点，损失会往哪边变、变多少
        n = len(y)
        errors = [predict(row, weights, bias) - t for row, t in zip(X, y)]
        grad_w = [2 / n * sum(e * row[j] for e, row in zip(errors, X)) for j in range(len(weights))]
        grad_b = 2 / n * sum(errors)

        # 往梯度的反方向走一小步
        weights = [w - lr * g for w, g in zip(weights, grad_w)]
        bias -= lr * grad_b
    return weights, bias


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--lr", type=float, default=LEARNING_RATE, help="学习率")
    parser.add_argument("--epochs", type=int, default=EPOCHS, help="训练轮数")
    args = parser.parse_args()

    X, y = load(Path(__file__).with_name("data.csv"))
    X_train, y_train, X_test, y_test = split(X, y)
    means, stds = fit_scaler(X_train)
    X_train_s, X_test_s = scale(X_train, means, stds), scale(X_test, means, stds)
    print(f"共 {len(X)} 套房子：{len(X_train)} 套用来学习，{len(X_test)} 套留作考试。学习率 {args.lr}\n")

    model = train(X_train_s, y_train, args.lr, args.epochs)
    if model is None:
        return
    weights, bias = model

    # 把标准化后的参数换算回“每平方米多少万元”这样能看懂的数
    real_w = [w / s for w, s in zip(weights, stds)]
    real_b = bias - sum(w * m for w, m in zip(real_w, means))
    print("\n学到的公式：")
    print("  价格 ≈ " + " ".join(f"{w:+.2f}×{name}" for w, name in zip(real_w, FEATURES)) + f" {real_b:+.1f}（万元）")
    print("  （生成数据时用的真实公式：+2.10×面积 +9.00×房间数 -1.60×房龄 +30，外加随机波动）")

    average = sum(y_train) / len(y_train)
    baseline = sum(abs(average - t) for t in y_test) / len(y_test)
    error = sum(abs(predict(r, weights, bias) - t) for r, t in zip(X_test_s, y_test)) / len(y_test)
    print("\n在没见过的房子上考试：")
    print(f"  基线（每套都猜平均价）：平均差 {baseline:.1f} 万元")
    print(f"  我们的模型：            平均差 {error:.1f} 万元")
    for row, scaled, t in list(zip(X_test, X_test_s, y_test))[:4]:
        print(f"    {row[0]:.0f} 平，{row[1]:.0f} 房，房龄 {row[2]:>2.0f} 年：预测 {predict(scaled, weights, bias):>6.1f}，实际 {t:>6.1f}")


if __name__ == "__main__":
    main()
