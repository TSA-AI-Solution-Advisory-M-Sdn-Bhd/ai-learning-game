"""限流：保护你的账单，也保护其他用户。数据存在内存里，适合单个进程；多台服务器要换成 Redis 之类的共享存储。"""
import threading
import time
from collections import defaultdict, deque
from datetime import date


class RateLimiter:
    def __init__(self, per_minute, per_day_total, clock=time.monotonic, today=date.today):
        self.per_minute, self.per_day_total = per_minute, per_day_total
        self.clock, self.today = clock, today
        self.hits = defaultdict(deque)
        self.day, self.count = today(), 0
        self.lock = threading.Lock()

    def check(self, visitor):
        """允许就返回 None，否则返回给用户看的原因。"""
        with self.lock:
            now = self.clock()
            if self.today() != self.day:
                self.day, self.count = self.today(), 0
            if self.count >= self.per_day_total:
                return "今天的总次数已经用完，请明天再来。"
            recent = self.hits[visitor]
            while recent and now - recent[0] >= 60:
                recent.popleft()
            if len(recent) >= self.per_minute:
                return f"问得太快了，请过 {max(1, round(60 - (now - recent[0])))} 秒再试。"
            recent.append(now)
            self.count += 1
            if len(self.hits) > 10000:      # 访客很多时，清掉已经过期的记录，避免内存一直增长
                for key in [k for k, v in self.hits.items() if not v or now - v[-1] >= 60]:
                    del self.hits[key]
            return None
