addWorld({
  name: 'Chapter 7: Building a Project', sub: 'From an empty folder to a product you can launch',
  boss: {
    name: 'Outage', say: '“But it runs on your computer, doesn’t it?”', win: 'You can now set up a complete project: environment, structure, versions, keys, interfaces, tests, deployment, monitoring.',
    qs: [
      O('What is a sensible order for building a project from scratch?', ['Create a folder and initialise Git', 'Create a virtual environment', 'Write .gitignore and put keys in .env', 'Write the smallest version that runs', 'Add tests', 'Deploy', 'Monitor and improve'], 'First make it safe and easy to go back, then add features step by step.'),
      S('You accidentally committed an API key and pushed it to a public repository. What do you do first?', ['Revoke the key on the platform at once, then create a new one', 'Commit again right away with that line deleted', 'Make the repository private so nobody can see it', 'Watch the bill for a few days and act if something looks odd'], 'It is still in the history, and bots may pick it up within minutes. Revoke first, clean up later.'),
      M('What should you keep monitoring after an AI project goes live?', ['Answer quality and user feedback', 'Cost', 'Latency and error rate'], ['How fast the programmers type', 'The length of the repository name'], 'Quality, cost, speed and stability: watch all four.')
    ]
  },
  levels: [
    {
      t: 'Dev setup', hook: 'Opening a black terminal window for the first time can be scary. In fact you only need about a dozen commands.',
      body: R`
## Tools to prepare
- **Terminal**: built into the Mac as “Terminal”. On Windows use PowerShell or WSL.
- **Python**: the most common language in AI, version 3.10 or later.
- **Code editor**: VS Code, Cursor and PyCharm are all fine.
- **Git**: manages versions of your code. Two levels from now it gets its own lesson.

## The most useful terminal commands

| Command | What it does |
| ‹pwd› | Which folder am I in |
| ‹ls› | What is here |
| ‹cd folder› | Go into a folder, ‹cd ..› goes back up |
| ‹mkdir name› | Make a new folder |
| ‹python3 main.py› | Run a Python program |

Press ‹Tab› to complete a name, ‹↑› to bring back the last command, and ‹Ctrl + C› to stop a running program.

## Virtual environment: one toolbox per project
Project A needs version 1.0 of a library and project B needs 2.0. Installed together, they clash. A **virtual environment** gives each project its own toolbox.
~~~
python3 -m venv .venv            # create it
source .venv/bin/activate        # go in (Mac, Linux)
.venv\Scripts\activate           # go in (Windows)
pip install requests             # install a library
pip freeze > requirements.txt    # record what you use, with versions
deactivate                       # leave
~~~
**uv** is a newer tool that has become popular. It combines these jobs and is very fast: ‹uv init›, ‹uv add requests›, ‹uv run main.py›.

> A virtual environment is like a separate set of pots for each dish. The pan for frying chillies is not used for sweet soup.

## Reading error messages
Read an error **from the last line upwards**: the last line says what went wrong, and the lines above say in which file and line.
- ‹ModuleNotFoundError›: the library is not installed, or you forgot to enter the virtual environment.
- ‹SyntaxError›: something is written wrongly, often a missing bracket or colon.
- ‹IndentationError›: the indentation does not line up.
- ‹command not found›: it is not installed, or the name is misspelled.
!! Never run a command you do not understand, especially one with ‹rm -rf› or ‹sudo›. Find out what every part means first.`,
      lab: { k: 'terminal', title: 'Practice terminal: your first environment', ask: 'Type commands here. Nothing on your computer is affected.', set: 'env' },
      terms: [['Terminal', 'A window for operating a computer with text commands.'], ['Virtual environment', 'A separate set of Python libraries for each project.'], ['pip and uv', 'Tools for installing and managing Python libraries.'], ['requirements.txt', 'A file that lists the libraries a project depends on, with versions.'], ['Dependency', 'An outside library that a project needs in order to run.']],
      q: [
        S('A program reports ‹ModuleNotFoundError: No module named requests›. What is most likely?', ['The library is not installed, or you are not in the virtual environment', 'There is a syntax error, such as a missing bracket or quote', 'The Python version is too new and no longer supports this', 'The computer is offline, so it cannot find the module'], 'First check whether (.venv) appears in front of the command line.'),
        S('Why should each project have its own virtual environment?', ['To stop library versions of different projects from clashing', 'To make programs run faster and use less memory', 'To stop others from seeing your code and keys', 'Python requires it, or the program will not start'], 'They do not disturb each other, and others can recreate your environment easily.'),
        O('Put the steps for setting up a new project in order', ['mkdir to make a folder', 'cd to enter the folder', 'Create a virtual environment', 'Activate the virtual environment', 'Install the libraries you need'], 'In the wrong order, the libraries end up somewhere else.')
      ]
    },
    {
      t: 'Project structure', hook: 'With a good folder structure, you will find things at a glance even three months from now.',
      body: R`
## A practical starting structure
~~~
my-ai-app/
├── README.md            what this is and how to run it
├── requirements.txt     list of dependencies
├── .gitignore           files that stay out of the repository
├── .env.example         settings you need (names only, no real values)
├── .env                 the real keys (never commit this)
├── app/                 main program
│   ├── main.py          entry point
│   ├── config.py        reads the settings
│   ├── llm.py           all code that calls a model lives here
│   └── prompts/         prompt templates, managed like code
├── static/              frontend pages
├── tests/               automated tests
├── evals/               evaluation questions and scoring scripts
├── data/                data (large files stay out of Git)
└── Dockerfile           how to package it
~~~
You do not need all of it at the start. Begin with ‹main.py› and ‹README.md› and let the rest grow when you need it.

## Three principles
1. **One file, one job**. Keep the code that calls models in ‹llm.py›, so changing the model means changing one place.
2. **Keep settings apart from code**. Keys, model names and ports go in environment variables.
3. **Prompts are part of the code**. Save them as separate files, so changes are recorded and can be undone.

## A README covers at least five things
What it is, how to install it, how to run it, how to test it, and what is in each folder.
> Walk into a kitchen: knives in the rack, salt with the spices, pans by the stove. You can reach for things without asking.

## Machine learning projects need a little more
- ‹notebooks/›: Jupyter notebooks for exploring. Once things are clear, move the useful parts into proper code.
- ‹models/›: trained model files, named with version numbers.
- Experiment log: which data, which parameters and what score for every training run.
!! Do not commit gigabytes of data or models to Git. Use object storage, or tools such as Git LFS and DVC.`,
      lab: { k: 'sorter', title: 'Where does it go?', ask: 'Put each thing in the right place.', bins: ['app/', 'tests/ or evals/', '.env', 'README.md', 'data/, outside the repository'], items: [['The function that calls the model', 0, 'Keep it in app/llm.py.'], ['An API key', 2, 'Only in .env on your machine, or in the secret settings of your hosting platform.'], ['How to start this project', 3, 'The README is the first thing people read in a repository.'], ['A program that checks the refund calculation', 1, 'This is an automated test.'], ['5 GB of training pictures', 4, 'Git is not made for storing large files.'], ['The template of the system prompt', 0, 'Put it in app/prompts/ and manage it with the code.'], ['50 standard questions with answers, and a scoring script', 1, 'This is an evaluation set, so it goes in evals/.']] },
      terms: [['README', 'The manual of a project, the first file people see in a repository.'], ['Entry point', 'Where a program starts running, often called main.py.'], ['Environment variable', 'A setting stored outside the program for the program to read.'], ['Jupyter notebook', 'A tool for exploring, where you write code and see the results as you go.']],
      q: [
        S('Why keep all the code that calls models in one file?', ['To change the model, add retries or record costs in just one place', 'So the model can see all the code and answer more accurately', 'Python allows only one file per project to use the network', 'Because each call gets cheaper once the files are merged'], 'If it is spread over twenty places, every change has to be made twenty times.'),
        S('What is the best way to manage prompt templates?', ['Save them as files under version control, together with the code', 'Scatter them through the functions, writing each where it is used', 'Keep them only in chat history and search when you need them', 'Rewrite them from memory each time to get new ideas'], 'When a prompt changes, behaviour changes, so you must be able to trace it.'),
        S('What is ‹.env.example› for?', ['Telling others which settings to fill in, without any real values', 'Holding the real keys, which nobody notices because the name says example', 'The program reads it first and only then looks for .env', 'Explaining the code style and folders instead of a README'], 'A new colleague copies it, renames the copy to .env, and fills in their own values.')
      ]
    },
    {
      t: 'Git: a time machine', hook: 'Go back when something breaks, let several people change things at once, and see who made each change and why.',
      body: R`
## Three places
1. **Working directory**: the files you are editing.
2. **Staging area**: changes you have picked for the next save (‹git add›).
3. **Repository**: the official save points (‹git commit›).

After that you can push to a remote repository such as GitHub (‹git push›).
> The working directory is your desk, staging is packing the box, a commit is sealing and labelling it, and a push is sending it to the warehouse.

## Commands you use every day
~~~
git init                        # start managing this folder
git status                      # what is going on (check this when unsure)
git add main.py                 # pick a change
git commit -m "Add streaming"   # save
git log --oneline               # see the history
git diff                        # see what changed
git push                        # upload to the remote
git pull                        # fetch other people’s changes
~~~

## Branches: parallel worlds
You want to try a new feature without breaking anything, so open a **branch**. If it works, merge it back. If it fails, throw it away.
~~~
git switch -c add-rag           # create a branch and switch to it
git switch main                 # go back to the main line
git merge add-rag               # merge the work in
~~~
Teams usually open a **pull request (PR)** on GitHub. Colleagues review it, the automated tests pass, and then it is merged.

## Conflicts
Two people changed the same line, and Git does not know whom to follow, so it marks the place and asks you. Open the file, keep the right content, delete the markers and commit again.

## Good habits
- One commit does one thing, and the message says “why”.
- Commit in small steps, every time a small piece works.
- Commit before you let AI write code, so you can always go back.
!! ‹git reset --hard› and ‹git push --force› can lose work permanently. Think before running them. Beginners should stay away from them.`,
      lab: { k: 'terminal', title: 'Practice terminal: your first commit', ask: 'Follow the tasks and go through the whole flow, from initialising to merging a branch.', set: 'git' },
      terms: [['Git', 'A version control tool that records every change to your files.'], ['Commit', 'A save point with a description.'], ['Branch', 'A separate line of development that does not affect the others.'], ['Pull Request', 'A request to merge a branch into the main line, open for others to review.'], ['Conflict', 'Two changes overlap, and a person has to decide which to keep.']],
      q: [
        O('Put the steps for getting a change onto GitHub in order', ['Edit the file', 'git add', 'git commit', 'git push'], 'Edit, pick, save, upload.'),
        S('You are not sure what state things are in. What do you run first?', ['git status', 'git push --force', 'git reset --hard', 'rm -rf .git'], 'It only looks and changes nothing, and it also suggests the next step.'),
        S('You want to try an idea that might break the project. What is best?', ['Create a new branch', 'Change the main line directly', 'Delete the repository first', 'Turn Git off'], 'If it breaks, just switch back to the main line.')
      ]
    },
    {
      t: 'Keeping keys safe', hook: 'Leak one API key and you may wake up to an enormous bill. This level is short, but follow every rule in it.',
      body: R`
## Four iron rules
1. Keys are **not written in code**.
2. Keys are **not committed to Git**.
3. Keys are **not put in the frontend**. Anything in a web page can be seen by pressing F12.
4. Keys are **not sent in chats, screenshots or tickets**.

## The right way
**Step 1**: create a ‹.env› file in the root folder of the project:
~~~
AI_API_KEY=replace-with-your-real-key
AI_MODEL=claude-opus-5-6
~~~
**Step 2**: list it in ‹.gitignore› so that Git ignores it:
~~~
.env
.venv/
__pycache__/
data/
~~~
**Step 3**: the program reads it from environment variables:
~~~
import os
key = os.environ.get("AI_API_KEY")
if not key:
    raise SystemExit("AI_API_KEY is missing, see .env.example")
~~~
Note: Python does not read ‹.env› by itself. Use a library such as ‹python-dotenv›, or write a few lines to load it.

## What about the frontend
Browser → **your backend** (keeps the key) → AI service. Users only talk to your backend, which can also limit how much each person uses.

## More safety nets
- Set a **monthly spending limit** and alerts on the platform.
- Use different keys for development and production.
- Grant only the permissions needed, and rotate keys regularly.
- When deploying, use the platform’s “secrets” or “environment variables” feature.
- Some platforms support browser sign-in or temporary credentials, so you need not store a key for long.

## If a key leaks
**Revoke and replace it at once**, check the usage records, then clean the history. Deleting it in a new commit is not enough, because it can still be found in the old records.
!! Write ‹.gitignore› first, then add the key. The other way round, it is easy to leak it in your very first commit.`,
      lab: { k: 'sorter', title: 'May it go into a public repository?', ask: 'Decide where each thing belongs.', bins: ['May be committed', 'Must never be committed'], items: [['.env', 1, 'It holds real keys.'], ['.env.example', 0, 'Only variable names, no real values.'], ['requirements.txt', 0, 'Others need it to install the dependencies.'], ['customer-list.csv', 1, 'It contains personal information.'], ['.gitignore', 0, 'It is meant to be committed.'], ['The .venv folder', 1, 'It is large and different on every computer. Rebuild it from the list of dependencies.'], ['A config.py with the database password in it', 1, 'Move the password to an environment variable, then commit the code.'], ['The tests folder', 0, 'Tests are part of the project, but do not put real user data in them.']] },
      terms: [['API key', 'A string that proves who you are and is used for billing. Treat it like a password.'], ['.env', 'A file with the environment variables of this machine. Do not commit it.'], ['.gitignore', 'A list telling Git which files to ignore.'], ['Key rotation', 'Replacing keys regularly, or after a leak.']],
      q: [
        S('A web app needs to call AI. Where should the key be?', ['In an environment variable on the backend server', 'In the page’s JavaScript', 'In an HTML comment', 'In the user’s browser cache'], 'Everything in the frontend is public.'),
        S('While adding ‹.env› to .gitignore, you notice it was committed long ago. What else must you do?', ['Stop tracking the file and replace the keys in it', 'Nothing, adding it to .gitignore clears the history automatically', 'Rename the file and commit again so nobody can find it', 'Nothing, as long as the repository is private now'], '.gitignore has no effect on files already tracked, and the history still holds the old values.'),
        M('Which habits reduce the damage of a leaked key?', ['Setting a spending limit', 'Separate keys for development and production', 'Regular rotation'], ['One key shared by the whole company', 'Writing it in the README so it is easy to find'], 'Assume it will leak one day, and limit the loss in advance.')
      ]
    },
    {
      t: 'Frontend and backend', hook: 'The frontend is the shop floor, the backend is the kitchen, the database is the storeroom. One question makes a round trip through all of them.',
      body: R`
## Three layers
- **Frontend**: the page the user sees. HTML holds the content, CSS the style, JavaScript the behaviour. Larger projects use frameworks such as React or Vue.
- **Backend**: handles requests, keeps the keys and calls the model. Python often uses **FastAPI**, JavaScript often uses Node.js or Next.js.
- **Database**: stores users, conversations and material. Start with **SQLite** (just one file). For real services, **PostgreSQL** is a common choice.

## HTTP: how the two sides talk
- ‹GET›: fetch something. ‹POST›: submit something.
- Status codes: 200 success, 400 your request is wrong, 401 not signed in, 404 not found, 429 too often, 500 server error.

## The smallest backend
~~~
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Ask(BaseModel):
    question: str

@app.post("/api/chat")
def chat(body: Ask):
    answer = ask_model(body.question)   # from your llm.py
    return {"answer": answer}
~~~
Start it and open ‹/docs› to see interface documentation that was generated automatically.

## When you want to see something quickly
No wish to write a frontend? With **Streamlit** or **Gradio**, a dozen lines of Python give you a page with an input box. Great for demos and internal tools.

## What a backend must do well
1. **Validate input**: length, type, whether it is empty.
2. **Rate limiting**: how many times per minute one person may ask, so nobody runs up your bill.
3. **Timeouts and errors**: when the model does not respond, give users a clear sentence, not a blank page.
4. **Streaming**: push the text to the frontend bit by bit with SSE.
5. **Prevent XSS**: show model output as plain text. Do not insert it into the page as HTML.

## Turning a page into an app: PWA
A PWA is a web page that can be installed and used offline, without an app store. The game you are playing is one. Open the ‹game› folder and you will see three things:
- **Manifest** ‹manifest.webmanifest›: the name, icon and colours of the app.
- **Service Worker** ‹sw.js›: a small helper between the page and the network. It keeps a copy of the files on your device and uses them when you are offline.
- **HTTPS**: a public site needs it before it can be installed. ‹localhost› on your own computer is an exception.

Only the interface and stored content work offline. Asking a large model still needs the internet.

> A customer (frontend) cannot walk into the kitchen and take a knife (key). They order, the waiter passes it on, and the kitchen sends out the dish.`,
      lab: { k: 'steps', title: 'Follow one question around', ask: 'A user types “What should I wear tomorrow?” in the page and presses Send.', steps: [
        ['Browser', 'Checks that the input is not empty, shows “Thinking”, then sends:\nPOST /api/chat  {"question":"What should I wear tomorrow?"}'],
        ['Backend: at the gate', 'Signed in? ✓  Reasonable length? ✓  How many times this minute? Second time, under the limit ✓'],
        ['Backend: prepares the context', 'Reads the user’s city and the last few turns from the database, looks up tomorrow’s weather, and assembles the prompt.'],
        ['Backend → AI service', 'Sends the request with the key (which exists only in the backend) and a 30-second timeout.'],
        ['AI service → backend → browser', 'The answer flows back piece by piece. The backend passes it on, and the user sees words right away.'],
        ['Wrapping up', 'Saves this turn in the database and records the tokens used and the time taken. Errors go to the log for investigation.'] ] },
      more: 'Project 10: a complete AI website template',
      terms: [['PWA', 'Progressive web app: a web page that installs like an app and opens even when offline.'], ['Frontend and backend', 'The frontend is the user interface. The backend handles logic, data and keys.'], ['FastAPI', 'A popular Python backend framework that generates interface documentation automatically.'], ['HTTP status code', 'A number describing the result of a request, such as 200, 404 or 500.'], ['SSE', 'A technique for a server to keep pushing text to the browser, often used for streaming.'], ['XSS', 'An attack that slips malicious scripts into the content of a page.'], ['Rate limiting', 'Limiting the number of requests in a period of time.']],
      q: [
        S('Why not let the browser call the AI service directly?', ['The key would be exposed and usage could not be controlled', 'Browser security rules forbid visiting any outside website', 'AI services only accept requests from Python', 'Browsers are too slow, so answers would be shorter'], 'The backend is where keys are kept and rules are enforced.'),
        S('An interface returns 401. What does it mean?', ['Authentication failed', 'Too many requests, you are being limited', 'An internal server error', 'The page does not exist'], 'Check the sign-in status or the key.'),
        S('How should a model’s answer be shown on a web page?', ['As plain text, or after safety filtering', 'Inserted straight into innerHTML', 'Run as a script', 'Saved as an .exe'], 'Model output may contain malicious code, so treat it as untrusted.')
      ]
    },
    {
      t: 'Tests and evals', hook: '“I tried it a few times and it feels fine” does not count. Without evaluation, every prompt change is a gamble.',
      body: R`
## Ordinary tests: right is right, wrong is wrong
~~~
def test_discount():
    assert price_after_discount(100, 0.2) == 80
~~~
Run them with ‹pytest›. Write them for all code with a **definite result** (calculations, parsing, permission checks). In tests, use fake model answers instead of real calls. It is fast and free.

## Evals: scoring things that vary
A model’s answers differ slightly each time, so you cannot just check for “equal”. Instead, prepare a set of questions and look at the overall score.

**Step 1, collect questions**. Start with 20 to 50 real ones, including common questions, tricky ones, ones that should be refused, and ones it got wrong before.

**Step 2, choose how to score**. If an earlier method works, do not use a later one:
1. **Code check**: does it contain a certain number, is the JSON valid, is the category right? Fastest and most stable.
2. **Model as judge**: give clear scoring criteria and have another model score. Calibrate it first against scores from people.
3. **Human review**: the most trustworthy and the most expensive. Use it for spot checks and calibration.

**Step 3, run it after every change** and compare with the last version:
~~~
Version   Pass rate   Average cost   Average time
v1        72%         $0.0044        3.2 s
v2        86%         $0.0048        3.4 s    ← use this
v3        87%         $0.0134        9.8 s    ← barely better, not worth it
~~~

## The loop
Look at the failures → find what they share → change one thing → run again → add newly found failures to the set.
> The question set is like a notebook of your mistakes. It gets thicker and thicker, and you do not fall into the same hole twice.

!! A model used as a judge may favour longer answers, or whichever comes first. Shuffle the order, and ask for reasons before the score.`,
      lab: { k: 'evals', title: 'Should the new prompt go live?', ask: 'Results of two prompt versions on 8 questions. Look at the totals, then at each question, then decide.' },
      more: 'Project 9: an evaluation tool',
      terms: [['Unit test', 'A program that checks whether a small piece of code works as expected.'], ['Evals', 'Measuring the quality of an AI system with a set of questions and scoring criteria.'], ['LLM judge', 'Using a model to score another model’s answers against set criteria.'], ['Regression', 'A change that breaks something that used to work.'], ['Mock', 'Using a fake stand-in for a real service in tests.']],
      q: [
        S('You want to check “did the model extract the date in the right format?” What do you use first?', ['A code check', 'A meeting of three experts', 'A model as judge', 'Your mood'], 'If code can decide, do not use something more expensive and less stable.'),
        S('A new prompt raises the total from 80% to 84%, but “questions that should be refused” drops from 100% to 60%. What do you do?', ['Do not launch. Fix refusals first', 'Launch now, a higher total means it is better overall', 'Delete that category, because it pulls the score down', 'Alternate between the two versions to average the effect'], 'A total can hide a drop in a critical category, so look at each category.'),
        S('Why use fake model answers in automated tests?', ['They are fast and free, and the results are stable', 'Real models cannot be used in a test environment', 'Fake answers show the model’s level better than real ones', 'Then no evaluation is needed any more'], 'Leave real calls to the evals.')
      ]
    },
    {
      t: 'Pack and launch', hook: '“But it works on my computer!” Docker and automatic deployment exist to end that sentence.',
      body: R`
## Docker: pack the environment too
An **image** is a program packed together with its environment. A **container** is an image that is running. It is the same on every machine.
~~~
FROM python:3.13-slim              # start from a small system
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["python", "server.py"]        # the start command
~~~
~~~
docker build -t my-app .
docker run -p 8000:8000 --env-file .env my-app
~~~
> Think of shipping containers: whatever is inside, ports and trucks handle them all in the same way.

Remember to write ‹.dockerignore›, so that ‹.env› and ‹.venv› are not packed in.

## Where to deploy

| Option | Suits | Examples |
| Frontend and full-stack hosting | Web pages, small interfaces | Vercel, Netlify, Cloudflare |
| Container platform | Apps with a backend | Railway, Render, Fly.io, Cloud Run |
| Cloud server | Full control | Alibaba Cloud, Tencent Cloud, AWS, Azure |
| GPU platform | Running models yourself | GPU instances of each cloud, Modal, Hugging Face |
An app that only calls an API **does not need a GPU**. The cheapest server is enough.

## Running open models yourself
- Personal computer: **Ollama** or **LM Studio**. Download and start chatting.
- Real service: **vLLM** or **SGLang**, which serve many people at once efficiently.

## CI/CD: check and release automatically
**Continuous integration (CI)**: every commit runs the tests automatically. **Continuous deployment (CD)**: once they pass, it is released automatically. GitHub Actions is a common choice.

## Releasing safely
1. Release to a **staging environment** first and go through it yourself.
2. **Gradual rollout**: give it to 5% of users first and watch the metrics.
3. Have a **one-click rollback** ready.
!! Before launch, check: no keys packed in, HTTPS is on, usage limits are set, error pages reveal nothing internal, and you know how to roll back.`,
      lab: { k: 'terminal', title: 'Practice terminal: pack and run', ask: 'Put the app in a container, then start it.', set: 'docker' },
      terms: [['Docker', 'A tool that packs a program together with its environment.'], ['Image and container', 'An image is the packed template. A container is a running instance of it.'], ['CI/CD', 'A process of automatic testing and automatic release.'], ['Gradual rollout', 'Letting a small share of users try the new version first.'], ['Ollama', 'A tool for running open models easily on a personal computer.'], ['vLLM', 'A high-throughput framework for serving large models.']],
      q: [
        S('Which problem does Docker mainly solve?', ['The environment is different on another machine', 'Writing code is slow and needs autocomplete', 'Model answers are not accurate and need more material', 'Several people edit code at once and overwrite each other'], 'Dependencies and system are packed together, so it is the same everywhere.'),
        S('Your app only calls someone else’s model API. Does the server need a GPU?', ['No', 'At least 8 of them', 'Yes, or it cannot go online', 'Only at night'], 'The computing happens on their machines.'),
        O('Put the steps of a safe release in order', ['Automated tests pass', 'Deploy to staging', 'Roll out to a small share of users', 'Watch the metrics', 'Release to everyone'], 'If any step goes wrong, roll back.')
      ]
    },
    {
      t: 'After launch', hook: 'Launch is not the finish line. Real users will ask things you never dreamed of.',
      body: R`
## Record every call
Time, user (anonymised), prompt version, model, input and output tokens, duration, stop reason, cost, user rating. Only then can you reconstruct what happened when something goes wrong.
For requests with several steps, a **trace** links them together: how long the search took, which tool failed. The common standard is OpenTelemetry, and there are dedicated tools such as Langfuse and LangSmith.

## Four kinds of metrics to watch
- **Quality**: thumbs-up rate, share handed to a person, scores of samples.
- **Speed**: **time to first token (TTFT)** and total time. Look at **P95**, how slow the slowest 5% are. Averages deceive.
- **Cost**: per call, per user, per completed task.
- **Stability**: error rate, timeout rate, times you were rate limited.

## The order for saving money
1. **Cut useless input**: overlong history, irrelevant material.
2. **Prompt caching**: put stable content first.
3. **Batching**: use the batch interface for tasks that can wait. It is often discounted.
4. **Routing**: send simple questions to a small model.
5. **Limit output length**: output usually costs more than input.
6. **Cache answers**: return the old answer when the question is exactly the same.

Do the first three first. They hardly affect quality.

## Ways to get faster
- Turn on streaming, which improves the feeling of speed the most.
- Run steps in parallel where possible.
- Fewer round trips, shorter prompts.
- Use a smaller or faster model, and confirm the quality with your evals.

## Data changes
How users ask, what you sell and which rules apply all change over time. This is called **drift**. Every week, read a few dozen real conversations and add new failures to the evaluation set. When upgrading a model, run the evals before you switch.
!! Logs may contain private information. Remove names, phone numbers and ID numbers first, and set how long logs are kept and who may see them.`,
      lab: { k: 'cost', title: 'How much do caching and routing save?', ask: 'On top of the basic cost, add a cache hit rate and a share for a small model. Cache reads are estimated at 10% of the input price. The cost of writing to the cache is not included.', more: true },
      terms: [['Observability', 'The ability to understand what goes on inside a system through logs, metrics and traces.'], ['Trace', 'A record linking all the steps one request went through.'], ['TTFT', 'The time from sending a request to seeing the first word.'], ['P95', '95% of requests are faster than this value. It shows how slow the slowest part is.'], ['Drift', 'Real data changes over time and results get worse.'], ['LLMOps', 'The practice of launching, monitoring and continuously improving applications of large models.']],
      q: [
        S('You want it to feel faster to users. What is the simplest effective step?', ['Streaming output', 'Making the font bigger', 'A longer timeout', 'A longer system prompt'], 'The total time is the same, but words appear within a second.'),
        S('The average response takes 2 seconds and P95 is 15 seconds. What does that mean?', ['A small share of users wait a very long time', 'Most users wait about 15 seconds', 'The average is wrong and should be over 8 seconds', '95% of requests failed'], 'The average hides the tail, so look into the slow part separately.'),
        S('You want to lower costs with hardly any effect on quality. What comes first?', ['Remove useless context and make good use of prompt caching', 'Switch straight to the smallest model for the lowest cost', 'Turn off logs and monitoring to save the overhead', 'Set the temperature to 0 to make each answer cheaper'], 'Do the optimisations that cost nothing first, then think about trade-offs.')
      ]
    }
  ]
}, 'en', 7);
