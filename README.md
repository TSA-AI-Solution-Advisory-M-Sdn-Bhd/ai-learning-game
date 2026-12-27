# AI Quest

Learn AI by playing. AI Quest is a browser game with 9 chapters, 53 levels and 9 Boss fights. It starts at "What is AI" and ends with a project you can launch. Ten runnable Python projects come with it.

**Play now: https://ai-learning-game-seven.vercel.app**

![The map: every level is a neuron, and passed levels light up](docs/screenshots/map.png)

The Chinese name is 《AI 通关》. The game runs in English, Chinese (中文) and Malay (Bahasa Melayu).

## At a glance

| | |
| --- | --- |
| Course | 9 chapters, 53 levels, 53 hands-on labs |
| Questions | 161 level questions and 28 Boss questions, each with an explanation |
| Glossary | 266 terms |
| Projects | 10 Python projects that run offline, with nothing to install |
| Languages | English, 中文, Bahasa Melayu |
| Devices | Computer, tablet and phone; can be installed as an app and played offline |
| Account | None. Progress stays in your own browser |
| Cost | Free. The game never calls a paid AI service |

## Contents

- [Screenshots](#screenshots)
- [How to play](#how-to-play)
- [Features](#features)
- [Curriculum](#curriculum)
- [The ten projects](#the-ten-projects)
- [For developers](#for-developers)
- [Good to know](#good-to-know)

## Screenshots

The progress shown is sample data. Click a picture to see it full size.

| Lesson | Question |
| --- | --- |
| ![A lesson page about Transformers in the light theme](docs/screenshots/lesson.png) | ![A single choice question answered correctly, with its explanation](docs/screenshots/quiz.png) |

| Lab: train a neural network | Lab: practice terminal |
| --- | --- |
| ![A small neural network separating two rings of points](docs/screenshots/lab-neural-network.png) | ![A practice terminal with a checklist of commands](docs/screenshots/lab-terminal.png) |

| Lab: search for RAG | Boss fight |
| --- | --- |
| ![Search scores for eight passages and the finished prompt](docs/screenshots/lab-rag.png) | ![The Boss Hallucination with half its health left](docs/screenshots/boss.png) |

| Projects | Terms |
| --- | --- |
| ![The Projects page with commands to copy](docs/screenshots/projects.png) | ![The glossary with a search box](docs/screenshots/terms.png) |

**Your progress**

![The Me page with rank, totals and the activation map](docs/screenshots/me.png)

**On a phone, in three languages**

| English | Bahasa Melayu | 中文 |
| --- | --- | --- |
| ![The map on a phone in English](docs/screenshots/phone-map-en.png) | ![A lesson on a phone in Malay](docs/screenshots/phone-lesson-ms.png) | ![A lab on a phone in Chinese](docs/screenshots/phone-lab-zh.png) |

## How to play

| Way | What to do |
| --- | --- |
| Online | Open https://ai-learning-game-seven.vercel.app |
| Offline, no setup | Download this folder and double-click `开始闯关.html` ("Start the game") |
| Local app on macOS | Double-click `启动PWA.command` ("Start the PWA"). It opens http://localhost:8765 and needs Python 3 |
| Local app on Windows or Linux | Run `python tools/serve.py` in a terminal (`python3` on most Linux systems) |

**Install it as an app**

- **Chrome or Edge:** open the **Me** page and click **Install**.
- **Safari on Mac:** choose **File**, then **Add to Dock**.
- **iPhone or iPad:** tap **Share**, then **Add to Home Screen**.
- **Android:** choose **Install** in the browser menu.

A page opened by double-clicking cannot be installed. Use the website or the local app for that.

Progress is saved separately for each browser and for each way of opening the game. To move it, export your save on the **Me** page and import it on the other side.

## Features

### Levels

Every level follows the same path:

1. **Read.** A short lesson with examples, comparisons and common mistakes.
2. **Try.** A hands-on lab that you can drag, click or type in.
3. **Look up.** The key terms of that level.
4. **Answer.** 3 or 4 questions. Get 60% right to pass.

- Levels unlock one after another. Beating a Boss opens the next chapter.
- On wide screens, a side list shows the whole chapter and what you have finished.
- Links to the previous level and the map are at the bottom of each level.
- Levels that match a project link to the Projects page.

### Hands-on labs

There is one lab in every level. Many of them do real work in your browser:

- Train a small neural network and watch its boundary bend.
- Train a BPE tokenizer on text you type.
- Run K-means, gradient descent, K-nearest neighbours and curve fitting step by step.
- Search a small set of documents and see the full RAG prompt being built.
- Draw a pattern and see what a convolution kernel picks up.
- Redact emails, phone numbers and ID numbers, including Malaysian formats.
- Type commands in a practice terminal for Python, Git and Docker. Your computer is not affected.
- Estimate monthly API costs, memory needs and image tokens.

### Questions

- Three types: single choice, multiple choice and put in order.
- Answers are shuffled each time.
- Every question explains why the answer is right.
- Number keys pick an option on a computer.

### Stars, XP and ranks

| Result | Stars | XP on first pass |
| --- | --- | --- |
| All correct | ★★★ | 200 |
| 75% or more | ★★ | 160 |
| 60% or more | ★ | 120 |

- Improving a level later earns 40 XP for each extra star. Your best result is kept.
- Other XP: 300 for beating a Boss the first time, 60 for finishing a project, 5 for each review question you get right.
- There are nine ranks: Newcomer, Beginner (600 XP), Apprentice (1,800), Intermediate (3,600), Skilled (6,000), Advanced (8,800), Expert (10,600), Master (12,000) and Graduate (13,200).

### Boss fights

- Each chapter ends with a Boss named after a typical problem, such as Overfit, Hallucination or Outage.
- The Boss has 8 health. Each correct answer removes 1, and every third correct answer in a row removes 1 more.
- You have 3 chances. After three mistakes, the fight starts again.
- Questions come from the Boss's own set and from the whole chapter.
- The Boss is drawn as a faulty network that goes dark as it loses health.

### Map

- The map is a neural network. Each chapter is a layer and each level is a neuron.
- Passing a level lights up its neuron. Connections light up when both ends are lit, and signals travel along them.
- A button always takes you to your next level.

### Review

- Level questions you get wrong are collected automatically. A badge shows how many are waiting.
- Answer one correctly and it leaves the list.
- Each question links back to its level.

### Terms

- Passing a level adds its terms to the glossary.
- Search by term or by explanation.
- Each term links to the level that teaches it.

### Projects

- Shows what each project does, what you learn, and which level to pass first.
- Commands have a copy button.
- Every project suggests one change to try yourself.
- Tick a project when it runs to earn XP.

### Me

- Your name, rank and progress to the next rank.
- Totals for lit neurons, three-star levels, defeated Bosses and finished projects.
- An activation map of all levels. Brighter means more stars. Click a cell to open that level.
- **Free mode** unlocks every level at once.
- Export or import your save as a file. Imported files are checked before they are used.
- Print your progress or save it as a PDF.
- Reset all progress, after a confirmation.

### Languages

- Switch at any time between English, 中文 and Bahasa Melayu. On a computer the switch is at the bottom left; on a phone, tap the globe at the top right.
- Lessons, questions, terms, labs, buttons and Boss fights are all translated.
- You stay on the same page, and your progress is not affected. A quiz in progress starts again.
- Your choice is remembered. The first visit starts in Chinese.

### Look, sound and accessibility

- Dark and light themes, with your choice remembered.
- Short sounds for right, wrong and level passed. They can be muted.
- Layouts for wide screens, tablets and phones, with a bottom menu on small screens.
- Keyboard use, visible focus, and labels for screen readers.
- Animations are reduced if your system asks for less motion.
- Text contrast was measured in both themes and meets the 4.5:1 guideline.

### Offline and updates

- After the first full load on the website or the local app, all three languages work without a network.
- When you are online, the game always looks for the newest version first. If the network is slower than 2.5 seconds, it uses the saved copy.

### Privacy

- No sign-up, no database, no analytics and no ads.
- Progress, name and settings are stored only in your browser. Clearing the browser's site data deletes them, so export a save first.

## Curriculum

### Chapter 1: Meet AI

What it is, where it came from, what it can do. Boss: **Hype**.

| Level | Topic | Hands-on lab | Key terms |
| --- | --- | --- | --- |
| 1-1 | What is AI | You against the machine: whose rule is better | Artificial intelligence (AI), Machine learning, Model, Parameters, Training and inference |
| 1-2 | A short history | Timeline: open each turning point | Turing test, Expert system, AI winter, AlexNet |
| 1-3 | How the ideas fit | Put it in the innermost circle | Deep learning, Generative AI, Discriminative model, Large language model (LLM), Foundation model, AGI |
| 1-4 | Strengths and limits | How should AI take this on | Hallucination, Knowledge cutoff, Human in the loop |
| 1-5 | Maths you need | Drag the arrows and watch the similarity | Vector, Matrix, Dot product, Cosine similarity, Gradient |

### Chapter 2: Machine Learning

How machines learn patterns from data. Boss: **Overfit**.

| Level | Topic | Hands-on lab | Key terms |
| --- | --- | --- | --- |
| 2-1 | Data is the textbook | Check this table | Feature, Label, Training, validation and test sets, Cross-validation, Data leakage, Standardisation, One-hot encoding |
| 2-2 | Three ways to learn | K-means clustering, step by step | Supervised learning, Unsupervised learning, Reinforcement learning, Self-supervised learning, Regression and classification, Clustering, K-means |
| 2-3 | Gradient descent | Tune the learning rate yourself | Loss function, Mean squared error, Cross-entropy, Gradient descent, Learning rate, epoch, batch |
| 2-4 | Classic algorithms | Draw a boundary: K-nearest neighbours | Logistic regression, Decision tree, Random forest, Gradient boosting, K-nearest neighbours, Baseline |
| 2-5 | Overfit or underfit | Adjust complexity and find the sweet spot | Overfitting, Underfitting, Generalisation, Regularisation, Early stopping, Data augmentation |
| 2-6 | The right metric | Move the threshold and watch the four boxes | Confusion matrix, Precision, Recall, F1 score, Threshold, AUC |

### Chapter 3: Deep Learning

Layers of neurons that learn to see and hear. Boss: **Black Box**.

| Level | Topic | Hands-on lab | Key terms |
| --- | --- | --- | --- |
| 3-1 | One neuron | Tune a neuron by hand | Neuron, Weight, Bias, Activation function, Softmax |
| 3-2 | Backprop | Watch a small network learn live | Forward pass, Backpropagation, Hidden layer, Vanishing gradient, Residual connection, Automatic differentiation |
| 3-3 | The craft of training | A race between three optimizers | Hyperparameter, Optimizer, Normalisation layer, Dropout, Transfer learning, Fine-tuning |
| 3-4 | Convolution: seeing | Draw something and see what the kernel sees | Pixels and channels, Kernel, Feature map, Pooling, Object detection, ViT |
| 3-5 | RNN to attention | See how memory fades | Sequence data, RNN, LSTM, Encoder and decoder, Attention mechanism |
| 3-6 | Models that create | From static to a picture | Diffusion model, GAN, VAE, Latent space, Random seed, Guidance scale |

### Chapter 4: Large Language Models

Open up a chatbot and see how it works. Boss: **Hallucination**.

| Level | Topic | Hands-on lab | Key terms |
| --- | --- | --- | --- |
| 4-1 | Tokens: bricks of text | Build a tokenizer yourself | Token, Tokenizer, Vocabulary, BPE |
| 4-2 | Embeddings | Map of words | Embedding, Semantic search, Contextual vector, Positional encoding |
| 4-3 | Inside a Transformer | Click a word and see what it looks at | Transformer, Self-attention, Query, Key, Value, Multi-head attention, Causal mask, Feed-forward network |
| 4-4 | One token at a time | Adjust the temperature and draw a word | Autoregressive, Temperature, Top-p, Streaming output, In-context learning |
| 4-5 | How LLMs are made | One question, answers from four stages | Pretraining, SFT (instruction tuning), RLHF, DPO, Reasoning model, Knowledge distillation, Reward model |
| 4-6 | Scale and savings | Can my computer run it? | Scaling laws, Context window, KV cache, MoE (mixture of experts), Quantisation, Open weights |
| 4-7 | Seeing and hearing | How many tokens is a picture | Multimodal, CLIP, Contrastive learning, ASR and TTS, Patch |

### Chapter 5: Prompts and Context

Saying things clearly is engineering too. Boss: **Ambiguity**.

| Level | Topic | Hands-on lab | Key terms |
| --- | --- | --- | --- |
| 5-1 | A good prompt | Build a prompt | Prompt, System prompt, Prompt engineering |
| 5-2 | Examples and steps | One task, four ways to ask | Zero-shot and few-shot, Chain of thought (CoT), Prompt chain, Self-consistency |
| 5-3 | Structured output | Fix this JSON | JSON, JSON Schema, Structured output, Validation |
| 5-4 | Context engineering | Arrange your desk | Context engineering, Stateless, Context compression, Prompt caching |
| 5-5 | Check and protect | Protect an email assistant | Prompt injection, Indirect injection, Jailbreak, Least privilege, Citing sources |

### Chapter 6: Building Blocks

APIs, retrieval, tools, agents. Boss: **Endless Loop**.

| Level | Topic | Hands-on lab | Key terms |
| --- | --- | --- | --- |
| 6-1 | Your first API call | What will it cost per month? | API, SDK, Message role, Exponential backoff, Rate limit, Stop reason |
| 6-2 | RAG: open-book exam | Run a real search | RAG, Chunking, Top-k retrieval, Knowledge base |
| 6-3 | Better retrieval | How big should a chunk be? | Vector database, ANN, BM25, Hybrid search, Reranking, Query rewriting |
| 6-4 | Tool calling | Tool calling, step by step | Tool calling, input_schema, Sandbox, Idempotent |
| 6-5 | Agents | How reliability fades | Agent, ReAct, Workflow, Routing, Guardrails, Multi-agent |
| 6-6 | MCP: universal plug | Watch an MCP conversation | MCP, Host, Client, Server, JSON-RPC, stdio |
| 6-7 | Prompt, RAG, fine-tune | Three questions, one plan | LoRA, QLoRA, PEFT, Catastrophic forgetting |

### Chapter 7: Building a Project

From an empty folder to a product you can launch. Boss: **Outage**.

| Level | Topic | Hands-on lab | Key terms |
| --- | --- | --- | --- |
| 7-1 | Dev setup | Practice terminal: your first environment | Terminal, Virtual environment, pip and uv, requirements.txt, Dependency |
| 7-2 | Project structure | Where does it go? | README, Entry point, Environment variable, Jupyter notebook |
| 7-3 | Git: a time machine | Practice terminal: your first commit | Git, Commit, Branch, Pull Request, Conflict |
| 7-4 | Keeping keys safe | May it go into a public repository? | API key, .env, .gitignore, Key rotation |
| 7-5 | Frontend and backend | Follow one question around | PWA, Frontend and backend, FastAPI, HTTP status code, SSE, XSS, Rate limiting |
| 7-6 | Tests and evals | Should the new prompt go live? | Unit test, Evals, LLM judge, Regression, Mock |
| 7-7 | Pack and launch | Practice terminal: pack and run | Docker, Image and container, CI/CD, Gradual rollout, Ollama, vLLM |
| 7-8 | After launch | How much do caching and routing save? | Observability, Trace, TTFT, P95, Drift, LLMOps |

### Chapter 8: Using AI Responsibly

Being able to do it does not mean you should. Boss: **Bias**.

| Level | Topic | Hands-on lab | Key terms |
| --- | --- | --- | --- |
| 8-1 | Bias and fairness | One line: is it fair to both groups? | Algorithmic bias, Proxy variable, Model card, Evaluation by group |
| 8-2 | Privacy and data | Redact before you send | Personal information, Redaction, Data minimisation, Differential privacy, Federated learning |
| 8-3 | AI app security | A remedy for every hole | OWASP, Data poisoning, Red teaming, Threat modelling, Supply chain risk |
| 8-4 | Copyright and fakes | Is it all right to do? | Deepfake, Content credentials (C2PA), Watermark, Visible label |
| 8-5 | Alignment and law | Classify by risk | Alignment, Reward hacking, Interpretability, Risk classification, Sycophancy |

### Chapter 9: From Idea to Practice

Choose, ship, keep growing. Boss: **Half-Finished**.

| Level | Topic | Hands-on lab | Key terms |
| --- | --- | --- | --- |
| 9-1 | Picking a problem | Score your idea | Use case, Return on investment (ROI), Pain point |
| 9-2 | Idea to product | Follow a realistic schedule | MVP, Graceful degradation, User testing |
| 9-3 | Coding with AI | Review code written by AI | Agentic coding, Code review, Project instructions file |
| 9-4 | Keep learning | Choose a path and see the next step | PyTorch, scikit-learn, Hugging Face, arXiv, Benchmark |

## The ten projects

They are in the `projects/` folder and need only Python 3.10 or later. By default they run offline, cost nothing and need no libraries. The programs, their output and `projects/README.md` are in Chinese.

```bash
cd projects
```

| # | Project | What it does | You learn | After level | Command |
| --- | --- | --- | --- | --- | --- |
| 1 | Linear regression | Learns a house price formula from 60 houses with hand-written gradient descent | Loss, gradient, learning rate, standardisation, test set | 2-3 | `python3 01-linear-regression/main.py` |
| 2 | Spam classifier | Sorts text messages with naive Bayes and prints the confusion matrix, precision and recall | Text features, probability, thresholds | 2-6 | `python3 02-spam-classifier/main.py` |
| 3 | Neural network | Forward and backward pass with no framework, solving a ring that a straight line cannot | Neurons, activation, backpropagation, gradient checking | 3-2 | `python3 03-neural-network/main.py` |
| 4 | Mini language model | BPE tokenizer and n-gram model that continue classical Chinese poems | Tokens, next-word probability, temperature, Top-p | 4-4 | `python3 04-mini-language-model/main.py` |
| 5 | Chatbot | Multi-turn chat in the terminal with a system prompt, streaming and token counts | Message roles, statelessness, trimming history, errors | 6-1 | `python3 05-chatbot/main.py` |
| 6 | Document Q&A (RAG) | Splits documents, runs hybrid search and answers with sources | Chunking, vector search, BM25, citations, search evals | 6-3 | `python3 06-rag-qa/main.py` |
| 7 | Tool agent | Calculates, looks up dates and manages a to-do list. Asks before it changes anything, and has a step limit | Tool definitions, agent loop, argument checks, human approval | 6-5 | `python3 07-tool-agent/main.py` |
| 8 | MCP server | A notebook server for the new and old protocol versions, with a test client | JSON-RPC, tool discovery, protocol versions, stdio | 6-6 | `python3 08-mcp-server/test_client.py` |
| 9 | Evaluation tool | Compares two prompts on the same questions and finds what got worse | Test sets, automatic scoring, launch decisions | 7-6 | `python3 09-evals/main.py` |
| 10 | Full-stack AI website | A complete template you can copy to start a product | Everything in chapter 7 | 7-8 | `python3 10-fullstack-app/server.py` |

### Useful options

| Project | Options |
| --- | --- |
| 1 | `--lr`, `--epochs` |
| 2 | Add a message in quotes to classify it |
| 3 | `--hidden`, `--lr`, `--epochs` |
| 4 | `--start`, `--temperature`, `--top-p`, `--merges`, `--seed` |
| 5 | While chatting: `/history`, `/new`, `/exit` |
| 6 | Add a question in quotes, or `--eval` to score the search |
| 7 | Add a task in quotes |
| 9 | `--show`, `--repeat 3`, `--ci`, `--old`, `--new` |

### Project 10: the website template

- Chat page with streamed answers and saved history
- Python backend that uses only the standard library
- SQLite database
- Rate limits: 10 messages a minute per visitor and 500 a day for the whole site, both adjustable
- Input checks, security headers and an allow-list for public files
- JSON logs that leave out the content of chats
- Health check, Dockerfile, 11 automatic tests and a GitHub Actions workflow

It has no login. Read the launch checklist in its own README before you put it online.

### Connect a real Claude model

Projects 5, 6, 7, 9 and 10 use simple rules in place of a model. To use a real one, which is billed by usage, run this inside `projects/`:

```bash
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install anthropic
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
AI_MODE=claude python3 05-chatbot/main.py
```

- Nothing is billed unless you set `AI_MODE=claude`.
- The default model is `claude-opus-5-6`, which requires 30-day data retention by the provider. Change it with `AI_MODEL`.
- If a safety check declines a request, a fallback model is tried automatically.
- For another provider, rewrite `_ask_claude` in `common/llm.py`. Project 10 has its own `llm.py`.
- Never put keys in code or commit them to Git.

## For developers

The game is plain HTML, CSS and JavaScript. There is no framework, no build step, no backend and no external resource.

### Folder structure

| Path | Contents |
| --- | --- |
| `开始闯关.html` | Double-click to play |
| `启动PWA.command` | Starts the local app on macOS |
| `game/index.html` | The page |
| `game/css/style.css` | All styles, both themes |
| `game/js/core.js` | Saves, languages, text rendering, sounds, ranks |
| `game/js/app.js` | Pages, questions, Boss fights, navigation |
| `game/js/map.js` | The map and the Boss drawings |
| `game/js/labs-kit.js`, `labs-ml.js`, `labs-llm.js` | The labs |
| `game/js/projects.js` | The project list |
| `game/js/pwa.js`, `game/sw.js` | Install, saves as files, offline cache |
| `game/manifest*.webmanifest` | App name and icons, one file per language |
| `projects/` | The ten Python projects |
| `tools/serve.py` | Local server, reachable only from this computer |
| `docs/screenshots/` | The pictures in this README. Not part of the website |

### Change content or translations

| Content | 中文 | English | Bahasa Melayu |
| --- | --- | --- | --- |
| Lessons, questions, terms | `game/js/w1.js` to `w9.js` | `game/js/en/` | `game/js/ms/` |
| Buttons, labs, messages | In the code | `game/js/ui.js` | `game/js/ui.js` |

- Chinese is the source text. When you change it, change the same place in the other two languages.
- Each line in `ui.js` is Chinese, English, Malay. The Chinese must match the code exactly, or the game shows Chinese instead.
- Keep the questions in the same order in all three languages, because saved review questions refer to their position.

### Publish

Vercel publishes the `game` folder. Pushing to `main` updates the website automatically:

```bash
git add -A && git commit -m "Describe the change" && git push
```

If you add a file to the game, add it to the list in `game/sw.js` and raise the cache number there, so that players have it ready offline.

## Good to know

- Some labs use made-up numbers to explain an idea, such as attention weights, the word map and prices. The level says so.
- Models, prices and laws change quickly. Check the official sources before you rely on them.
- The English and Malay texts are translations that have not been reviewed by native speakers yet.
- The phone layout was tested at phone screen sizes in a desktop browser, not on real phones.

## Licence

Released under the [MIT licence](LICENSE).
