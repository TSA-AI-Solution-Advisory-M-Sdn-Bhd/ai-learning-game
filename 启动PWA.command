#!/bin/bash
cd "$(dirname "$0")" || exit 1
if ! command -v python3 >/dev/null; then
  echo "没有找到 Python 3。请先从 https://www.python.org/downloads/ 安装，或直接双击“开始闯关.html”。"
  read -r -p "按回车键关闭"
  exit 1
fi
python3 tools/serve.py || read -r -p "按回车键关闭"
