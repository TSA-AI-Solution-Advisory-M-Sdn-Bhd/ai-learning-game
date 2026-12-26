"""项目 3：从零手写神经网络，分开两个圆环。

运行：python3 03-neural-network/main.py
      python3 03-neural-network/main.py --hidden 2      # 只留 2 个隐藏神经元

结构：2 个输入 → 隐藏层（tanh）→ 1 个输出（sigmoid）
"""
import argparse
import math
import random


def make_rings(n, rng):
    """内圈是 1 类，外圈是 0 类。没有任何一条直线能把它们分开。"""
    data = []
    for i in range(n):
        label = i % 2
        radius = rng.uniform(0.0, 0.5) if label else rng.uniform(0.75, 1.1)
        angle = rng.uniform(0, 2 * math.pi)
        data.append(((radius * math.cos(angle), radius * math.sin(angle)), label))
    return data


class Network:
    def __init__(self, hidden, rng):
        self.W1 = [[rng.gauss(0, 1) for _ in range(2)] for _ in range(hidden)]
        self.b1 = [0.0] * hidden
        self.W2 = [rng.gauss(0, 1) / math.sqrt(hidden) for _ in range(hidden)]
        self.b2 = 0.0

    def forward(self, x):
        """前向传播：从输入一层层算到输出。"""
        h = [math.tanh(w[0] * x[0] + w[1] * x[1] + b) for w, b in zip(self.W1, self.b1)]
        z = sum(w * v for w, v in zip(self.W2, h)) + self.b2
        return h, 1 / (1 + math.exp(-max(-60, min(60, z))))

    def loss(self, data):
        """交叉熵：对正确答案越没把握，罚得越重。"""
        total = 0.0
        for x, y in data:
            p = min(max(self.forward(x)[1], 1e-12), 1 - 1e-12)
            total -= math.log(p) if y else math.log(1 - p)
        return total / len(data)

    def gradients(self, data):
        """反向传播：用链式法则，从输出往回算出每个参数的责任。"""
        H, n = len(self.W1), len(data)
        gW1, gb1, gW2, gb2 = [[0.0, 0.0] for _ in range(H)], [0.0] * H, [0.0] * H, 0.0
        for x, y in data:
            h, p = self.forward(x)
            d_out = (p - y) / n                                  # 输出层的误差信号
            gb2 += d_out
            for j in range(H):
                gW2[j] += d_out * h[j]
                d_hidden = d_out * self.W2[j] * (1 - h[j] ** 2)  # 传回隐藏层，tanh 的导数是 1 - h²
                gW1[j][0] += d_hidden * x[0]
                gW1[j][1] += d_hidden * x[1]
                gb1[j] += d_hidden
        return gW1, gb1, gW2, gb2

    def step(self, data, lr):
        gW1, gb1, gW2, gb2 = self.gradients(data)
        for j in range(len(self.W1)):
            self.W1[j][0] -= lr * gW1[j][0]
            self.W1[j][1] -= lr * gW1[j][1]
            self.b1[j] -= lr * gb1[j]
            self.W2[j] -= lr * gW2[j]
        self.b2 -= lr * gb2

    def accuracy(self, data):
        return sum((self.forward(x)[1] > 0.5) == bool(y) for x, y in data) / len(data)


def gradient_check(net, data, eps=1e-5):
    """梯度检查：真的把参数动一点点，看损失变化是否和反向传播算的一致。"""
    gW1, _, gW2, _ = net.gradients(data)
    worst = 0.0
    for row, col in ((0, 0), (0, 1), (len(net.W1) - 1, 0)):
        old = net.W1[row][col]
        net.W1[row][col] = old + eps; up = net.loss(data)
        net.W1[row][col] = old - eps; down = net.loss(data)
        net.W1[row][col] = old
        worst = max(worst, abs((up - down) / (2 * eps) - gW1[row][col]))
    old = net.W2[0]
    net.W2[0] = old + eps; up = net.loss(data)
    net.W2[0] = old - eps; down = net.loss(data)
    net.W2[0] = old
    return max(worst, abs((up - down) / (2 * eps) - gW2[0]))


def draw(net):
    """用字符画出网络学到的分界线。# 表示它认为是内圈。"""
    for r in range(17):
        y = 1.2 - r * 0.15
        print("    " + "".join("#" if net.forward((-1.2 + c * 0.075, y))[1] > 0.5 else "·" for c in range(33)))


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--hidden", type=int, default=8, help="隐藏层神经元数量")
    parser.add_argument("--lr", type=float, default=1.0, help="学习率")
    parser.add_argument("--epochs", type=int, default=2000, help="训练轮数")
    args = parser.parse_args()

    rng = random.Random(7)
    train, test = make_rings(160, rng), make_rings(100, rng)
    net = Network(args.hidden, rng)
    print(f"隐藏层 {args.hidden} 个神经元，共 {args.hidden * 4 + 1} 个参数")
    print(f"梯度检查，最大误差 {gradient_check(net, train):.1e}（小于 1e-6 说明反向传播写对了）\n")

    for epoch in range(args.epochs + 1):
        if epoch % (max(1, args.epochs // 8)) == 0:
            print(f"  第 {epoch:>4} 轮  损失 {net.loss(train):.4f}  训练准确率 {net.accuracy(train):.0%}")
        net.step(train, args.lr)

    print(f"\n在没见过的 100 个点上，准确率 {net.accuracy(test):.0%}")
    print("学到的分界线：\n")
    draw(net)
    if net.accuracy(test) < 0.9:
        print("\n神经元太少，围不成一个圈。隐藏层每个神经元大致贡献一条边，至少要 3 条边才能围起来。")


if __name__ == "__main__":
    main()
