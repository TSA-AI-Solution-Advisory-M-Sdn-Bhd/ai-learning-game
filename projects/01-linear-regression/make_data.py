"""生成 60 套虚构的房子，写进 data.csv。想换一批数据时再运行它。"""
import csv
import random
from pathlib import Path

random.seed(42)
rows = []
for _ in range(60):
    area = random.randint(45, 160)                     # 面积，平方米
    rooms = max(1, min(5, round(area / 35 + random.gauss(0, 0.6))))
    age = random.randint(0, 35)                        # 房龄，年
    price = 2.1 * area + 9 * rooms - 1.6 * age + 30 + random.gauss(0, 12)   # 万元
    rows.append([area, rooms, age, round(price, 1)])

with open(Path(__file__).with_name("data.csv"), "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["面积", "房间数", "房龄", "价格"])
    w.writerows(rows)
print("已写入 60 套房子")
