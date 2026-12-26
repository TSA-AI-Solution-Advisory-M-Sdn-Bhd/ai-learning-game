"""智能体可以使用的工具。每个工具 = 一份说明书 + 一个普通的 Python 函数。"""
import ast
import json
import operator
from datetime import date, timedelta
from pathlib import Path

TODO_FILE = Path(__file__).with_name("todos.json")


# ---------- 算术 ----------
OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv,
       ast.FloorDiv: operator.floordiv, ast.Mod: operator.mod, ast.Pow: operator.pow,
       ast.USub: operator.neg, ast.UAdd: operator.pos}


def calculate(expression):
    """只允许数字和加减乘除。绝对不要用 eval，那等于让模型执行任意代码。"""
    def walk(node):
        if isinstance(node, ast.Constant) and type(node.value) in (int, float):
            return node.value
        if isinstance(node, ast.BinOp) and type(node.op) in OPS:
            left, right = walk(node.left), walk(node.right)
            if isinstance(node.op, ast.Pow) and (abs(right) > 100 or abs(left) > 1e6):
                raise ValueError("乘方的数字太大")
            return OPS[type(node.op)](left, right)
        if isinstance(node, ast.UnaryOp) and type(node.op) in OPS:
            return OPS[type(node.op)](walk(node.operand))
        raise ValueError("只支持数字、括号和 + - * / // % **")

    if len(expression) > 200:
        raise ValueError("算式太长")
    try:
        value = walk(ast.parse(expression, mode="eval").body)
    except SyntaxError:
        raise ValueError(f"看不懂这个算式：{expression}") from None
    except (ZeroDivisionError, OverflowError) as e:
        raise ValueError(f"算不出来：{e}") from None
    return f"{expression} = {round(value, 10) if isinstance(value, float) else value}"


# ---------- 日期 ----------
def get_date(days_from_today):
    if abs(days_from_today) > 36500:
        raise ValueError("只能查询前后一百年以内的日期")
    d = date.today() + timedelta(days=days_from_today)
    return f"{d.isoformat()}，星期{'一二三四五六日'[d.weekday()]}"


# ---------- 待办事项 ----------
def _load():
    return json.loads(TODO_FILE.read_text(encoding="utf-8")) if TODO_FILE.exists() else []


def _save(items):
    TODO_FILE.write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")


def list_todos():
    items = _load()
    return "\n".join(f"{t['id']}. [{'x' if t['done'] else ' '}] {t['text']}" for t in items) or "待办清单是空的"


def add_todo(text):
    text = text.strip()
    if not text:
        raise ValueError("待办内容不能为空")
    items = _load()
    item = {"id": max((t["id"] for t in items), default=0) + 1, "text": text[:200], "done": False}
    _save(items + [item])
    return f"已添加第 {item['id']} 项：{item['text']}"


def complete_todo(id):
    items = _load()
    for t in items:
        if t["id"] == id:
            t["done"] = True
            _save(items)
            return f"第 {id} 项已标记为完成：{t['text']}"
    raise ValueError(f"没有编号为 {id} 的待办")


# ---------- 说明书 ----------
def _tool(name, description, properties):
    return {"name": name, "description": description,
            "input_schema": {"type": "object", "properties": properties,
                             "required": list(properties), "additionalProperties": False}}


TOOLS = [
    _tool("calculate", "精确计算算式。凡是需要算数，都用它，不要心算。",
          {"expression": {"type": "string", "description": "只含数字、括号和 + - * / // % ** 的算式，例如 (3+5)*2"}}),
    _tool("get_date", "查询今天或相隔若干天的日期和星期。你不知道今天是几号，需要日期时必须用它。",
          {"days_from_today": {"type": "integer", "description": "0 是今天，1 是明天，-1 是昨天"}}),
    _tool("list_todos", "列出所有待办事项和编号。", {}),
    _tool("add_todo", "添加一条待办。只在用户明确要求添加时使用。",
          {"text": {"type": "string", "description": "待办内容"}}),
    _tool("complete_todo", "把一条待办标记为完成。不确定编号时，先用 list_todos 查询。",
          {"id": {"type": "integer", "description": "待办的编号"}}),
]
FUNCTIONS = {"calculate": calculate, "get_date": get_date, "list_todos": list_todos,
             "add_todo": add_todo, "complete_todo": complete_todo}
NEEDS_CONFIRM = {"add_todo", "complete_todo"}       # 会改动数据的工具，执行前必须由人同意


def validate(name, args):
    """执行之前先检查参数。模型给的参数和网页表单一样，不能直接相信。"""
    schema = next((t["input_schema"] for t in TOOLS if t["name"] == name), None)
    if schema is None:
        raise ValueError(f"没有名为 {name} 的工具")
    if not isinstance(args, dict):
        raise ValueError("参数必须是一个对象")
    types = {"string": str, "integer": int}
    for key in schema["required"]:
        if key not in args:
            raise ValueError(f"缺少参数 {key}")
    for key, value in args.items():
        if key not in schema["properties"]:
            raise ValueError(f"多余的参数 {key}")
        expected = schema["properties"][key]["type"]
        if not isinstance(value, types[expected]) or isinstance(value, bool):
            raise ValueError(f"参数 {key} 应该是 {expected}")
