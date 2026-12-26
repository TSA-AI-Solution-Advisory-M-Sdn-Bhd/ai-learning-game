# 我的 AI 助手

一个可以直接复制的 AI 网站模板：聊天页面、后端、数据库、限流、日志、测试、Docker 和自动检查。

## 运行

```bash
python3 server.py
```

打开 http://localhost:8000 。默认是离线模拟，不联网，也不花钱。

## 接上真实模型

```bash
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install -r requirements.txt
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
AI_MODE=claude python3 server.py
```

默认模型是 `claude-opus-5-6`，可以用 `AI_MODEL` 更换。它要求服务方保留数据 30 天，处理敏感资料前请先确认是否合适。
代码里开启了备用模型：请求被安全检查拒绝时，服务器会自动换一个模型再试。不需要的话，删掉 `llm.py` 里的 `fallbacks` 两行。

## 文件说明

| 文件 | 作用 |
| --- | --- |
| `server.py` | 后端：路由、输入检查、流式输出 |
| `llm.py` | 调用模型的唯一入口 |
| `db.py` | 保存对话，SQLite |
| `limiter.py` | 限流：每人每分钟、全站每天 |
| `config.py` | 所有设置，来自环境变量或 `.env` |
| `prompts/system.txt` | 系统提示 |
| `static/` | 网页 |
| `tests/` | 自动测试 |

## 测试

```bash
python3 -m unittest discover -s tests
```

## 用 Docker 运行

```bash
cp .env.example .env
docker build -t my-app .
docker run -p 8000:8000 --env-file .env -v my-app-data:/data my-app
```

`-v` 把数据库存在容器外面。不加它，删掉容器，对话就没了。

## 公开上线之前

- [ ] 加上登录。现在只用随机 Cookie 区分访客，任何人打开网址都能使用。
- [ ] 使用 HTTPS，并设置 `SECURE_COOKIE=1`。前面有反向代理时，设置 `TRUST_PROXY=1`。
- [ ] 在 AI 服务的后台设置每月消费上限。
- [ ] 把 `DAILY_LIMIT` 调到你能承受的数字。
- [ ] 写一页隐私说明：保存了什么、保存多久、怎样删除。
- [ ] 定期备份数据库，并真的试一次恢复。
- [ ] 准备 20 道以上的评测题，每次改提示都跑一遍（见项目 9）。
