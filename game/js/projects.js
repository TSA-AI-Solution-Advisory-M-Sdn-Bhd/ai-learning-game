const WORKSHOP_INTRO = `十个项目不在网页里，在电脑上的“AI闯关之旅”文件夹里，打开其中的 ‹projects›。它们只需要 Python 3.10 以上，**不用安装任何库，也不用花钱**。需要大模型的项目，默认使用离线模拟回答，想接真实模型时，再按 ‹projects/README.md› 的说明打开。

打开终端，先用 ‹cd› 进入 ‹projects› 文件夹，再运行下面的命令。`;
const PROJECTS = [
  { dir: '01-linear-regression', name: '线性回归：预测房价', what: '用梯度下降，从 60 套房子里学出价格公式。全部手写，看得见损失一步步下降。', learn: '损失函数、梯度、学习率、标准化、测试集。', after: '2-3', cmds: ['python3 01-linear-regression/main.py'], tweak: '把学习率改成 1.1，看看损失会怎样。' },
  { dir: '02-spam-classifier', name: '垃圾短信分类器', what: '用朴素贝叶斯判断短信是不是垃圾，并打印混淆矩阵、精确率和召回率。', learn: '文本特征、概率分类、阈值取舍。', after: '2-6', cmds: ['python3 02-spam-classifier/main.py', 'python3 02-spam-classifier/main.py "恭喜您中奖了，点击链接领取"'], tweak: '往 data.csv 里加 10 条你自己收到的短信（先去掉个人信息）。' },
  { dir: '03-neural-network', name: '从零手写神经网络', what: '不用任何框架，写出前向传播和反向传播，解决直线分不开的圆环问题。', learn: '神经元、激活函数、反向传播、梯度检查。', after: '3-2', cmds: ['python3 03-neural-network/main.py'], tweak: '把隐藏层从 8 个神经元减到 2 个，准确率会掉多少？' },
  { dir: '04-mini-language-model', name: '迷你语言模型', what: '实现 BPE 分词和一个 n-gram 语言模型，用温度控制它续写古诗的胆量。', learn: '分词、下一个词的概率、温度、Top-p。', after: '4-4', cmds: ['python3 04-mini-language-model/main.py', 'python3 04-mini-language-model/main.py --start 明月 --temperature 1.2'], tweak: '把 corpus.txt 换成你自己写的文章。' },
  { dir: '05-chatbot', name: '命令行聊天机器人', what: '支持多轮对话、系统提示、流式输出，并显示 token 用量。', learn: '消息角色、无状态、历史裁剪、错误处理。', after: '6-1', cmds: ['python3 05-chatbot/main.py'], tweak: '修改 system.txt，给它换一个身份。' },
  { dir: '06-rag-qa', name: '文档问答（RAG）', what: '读取 docs 文件夹里的资料，切块、混合检索、拼提示，回答时附上出处。', learn: '切块、向量检索、BM25、引用来源、检索评测。', after: '6-3', cmds: ['python3 06-rag-qa/main.py "衣服有破洞，运费谁出？"', 'python3 06-rag-qa/main.py --eval'], tweak: '把 docs 里的文件换成你自己的笔记。' },
  { dir: '07-tool-agent', name: '会用工具的智能体', what: '它能算术、查日期、管理待办事项。写入动作要先经过你同意，并设有步数上限。', learn: '工具定义、智能体循环、参数校验、人工确认。', after: '6-5', cmds: ['python3 07-tool-agent/main.py "128 乘 46 再减 300 是多少？"', 'python3 07-tool-agent/main.py "添加待办 周五交报告"'], tweak: '自己加一个工具，例如单位换算。' },
  { dir: '08-mcp-server', name: '自己写一个 MCP 服务器', what: '一个笔记本服务器，新旧两代协议都支持，附带测试客户端。', learn: 'JSON-RPC、工具发现、协议版本、标准输入输出。', after: '6-6', cmds: ['python3 08-mcp-server/test_client.py'], tweak: '增加一个 delete_note 工具，并想清楚怎样防止误删。' },
  { dir: '09-evals', name: '评测工具', what: '让两版提示在同一套题上比赛，按类别列出通过率，找出退步的地方。', learn: '题库、自动评分、分类统计、上线判断。', after: '7-6', cmds: ['python3 09-evals/main.py'], tweak: '在 cases.json 里加 5 道刁钻的题。' },
  { dir: '10-fullstack-app', name: '完整的 AI 网站模板', what: '后端、前端、数据库、限流、日志、测试、Docker、自动化检查一应俱全。复制出去就能当新项目的起点。', learn: '第七章的全部内容。', after: '7-8', cmds: ['python3 10-fullstack-app/server.py', 'python3 -m unittest discover -s 10-fullstack-app/tests'], tweak: '给它加上你自己的资料，变成你的第一个产品。' }
];
