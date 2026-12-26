# 十个实战项目

只需要 Python 3.10 以上。默认离线运行，**不用安装任何库，也不花钱**。

先在终端进入这个文件夹，再运行命令：

```bash
cd ~/Desktop/AI闯关之旅/projects
```

| 项目 | 命令 | 对应关卡 |
| --- | --- | --- |
| 1 线性回归 | `python3 01-linear-regression/main.py` | 2-3 |
| 2 垃圾短信分类 | `python3 02-spam-classifier/main.py` | 2-6 |
| 3 手写神经网络 | `python3 03-neural-network/main.py` | 3-2 |
| 4 迷你语言模型 | `python3 04-mini-language-model/main.py` | 4-4 |
| 5 聊天机器人 | `python3 05-chatbot/main.py` | 6-1 |
| 6 文档问答 RAG | `python3 06-rag-qa/main.py "衣服有破洞，运费谁出？"` | 6-3 |
| 7 工具智能体 | `python3 07-tool-agent/main.py "128 乘 46 再减 300 是多少？"` | 6-5 |
| 8 MCP 服务器 | `python3 08-mcp-server/test_client.py` | 6-6 |
| 9 评测工具 | `python3 09-evals/main.py` | 7-6 |
| 10 完整网站模板 | `python3 10-fullstack-app/server.py` | 7-8 |

## 离线模拟和真实模型

项目 1 到 4、8 本来就不需要大模型。项目 5、6、7、9、10 默认用几条简单规则代替模型，让你先看懂程序怎样运转。

想接上真实的 Claude 模型时（会按用量收费）：

```bash
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install anthropic
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
AI_MODE=claude python3 05-chatbot/main.py
```

- 每次都要写上 `AI_MODE=claude` 才会收费，避免不小心花钱。
- 默认模型是 `claude-opus-5-6`，它要求服务方保留数据 30 天。换模型用 `AI_MODEL=模型名`。
- 已开启备用模型：请求被安全检查拒绝时，服务器会自动换一个模型再试。不想要的话，删掉 `common/llm.py` 里 `fallbacks` 那几行。
- 用别家的模型，只要改写 `common/llm.py` 里的 `_ask_claude`，其他代码不用动。
- 不要把密钥写进代码，也不要提交到 Git。

项目 7 自己写了智能体循环，是为了让你看清原理。正式产品可以考虑用 SDK 自带的工具循环，或由服务商托管的智能体服务。

项目 10 自成一体，可以整个复制出去，当作新项目的起点。它有自己的 README。
