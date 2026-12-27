addWorld({
  name: 'Chapter 9: From Idea to Practice', sub: 'Choose, ship, keep growing',
  boss: {
    name: 'Half-Finished', say: '“The demo was stunning. Launch? Next time, definitely.”', win: 'You have finished all nine chapters. The real practice starts now: pick a problem you care about and solve it with what you have learned.',
    qs: [
      S('The boss says: “We need AI too!” What should your first question be?', ['Which specific problem do we want to solve, and how is it done today?', 'Whose model do we use? I hear the newest one broke another record', 'How many graphics cards can we afford? Should we train a large model?', 'Which features do competitors have? Shall we copy them?'], 'First the problem, then the tool.'),
      O('Put the steps from idea to product in order', ['Find a real problem and real users', 'Check by hand or in a chat tool that it can work', 'Prepare evaluation questions', 'Build the smallest usable version', 'Let a few users try it', 'Improve from the data, then expand'], 'Prove it first, expand later.'),
      S('An AI assistant wrote 300 lines of code for you and all tests pass. What should you still do before you commit?', ['Understand the main logic, and check whether the tests really test what matters', 'Launch right away, passing tests prove the code has no problems at all', 'Ask the same AI to score itself and commit if it is over 90', 'Delete the tests so there is less code to maintain'], 'You are responsible for the code you commit, and tests can run without checking anything.'),
      S('In a trial of a support bot, 70% of the questions are just about delivery status. What improvement pays off most?', ['Build a fixed, fast flow for delivery status and leave the rest to the model', 'Switch to a smarter, more expensive model that answers delivery questions more elegantly', 'Collect all delivery chats and fine-tune a model just for parcel questions', 'Ask users on the home page to ask less about deliveries'], 'Look at the data, tackle the biggest part, and use the simplest reliable method.')
    ]
  },
  levels: [
    {
      t: 'Picking a problem', hook: 'In most failed AI projects the technology was fine. The mistake was choosing a problem that was not worth solving.',
      body: R`
## Five signs of a good problem
1. **It happens often**: every day or every week.
2. **It hurts now**: slow, error-prone, nobody wants to do it.
3. **You can tell good from bad**: you can say what a right result looks like.
4. **Mistakes can be fixed**: someone checks, or the cost is small.
5. **You can get the data**: there are examples and material, and you may use them.

## Where to look
- Things you repeat every week.
- “Copy, paste, change a bit” steps in your team.
- Questions customers ask again and again.
- Material piling up that nobody has time to read.

## What to avoid
- “An assistant that can do everything”: with no boundary, there is no way to evaluate it.
- It must be 100% correct, but nobody checks.
- One formula or one table would solve it.
- You cannot get the data, or have no right to use it.

## Write it in one sentence
~~~
For [who], at [what time], turn [what input] into [what output].
It takes [how long] now, the goal is [how long], judged by [what method].
~~~
Example: for the support team leader, at the end of each day, turn 200 chat records into a one-page summary of problems. It takes 2 hours now, the goal is 10 minutes, judged by “was any important complaint missed”.

## Good projects for practice
- Personal: Q&A on reading notes, travel plans, sorting bills.
- Work: meeting minutes, extracting key points of contracts, first drafts of weekly reports, sorting email.
- Small business: product texts, a bot for common questions, analysing reviews.
> When you dig a well, choosing the right spot matters more than digging fast.`,
      lab: { k: 'idea', title: 'Score your idea', ask: 'Think of one specific idea and drag the sliders to match reality.' },
      terms: [['Use case', 'One specific situation: who, when, doing what.'], ['Return on investment (ROI)', 'Comparing what you gain with what it costs.'], ['Pain point', 'What users find most annoying or time-consuming today.']],
      q: [
        S('Which would be the best first AI project?', ['Sort 50 enquiry emails a day and draft replies, which a person confirms before sending', 'Build one assistant that answers every question inside and outside the company, with no people involved', 'Diagnose cancer fully automatically and send results and prescriptions straight to patients', 'Predict next week’s lottery numbers and pay for development with the winnings'], 'Frequent, painful, checked by a person, and easy to judge.'),
        S('“Use AI to improve company efficiency” is the project goal. What is missing?', ['Specific users, tasks and measures', 'A more impressive slogan and a bigger vision', 'A more advanced model and more graphics cards', 'More technical terms, so it sounds credible'], 'If you cannot measure it, you will never know whether it worked.'),
        M('Which signs mean you should set this problem aside for now?', ['No right to use the data it needs', 'It must be completely correct but nobody reviews it', 'One formula can solve it'], ['It comes up every day', 'It takes a lot of time today'], 'Spend the time you save on a more worthwhile problem.')
      ]
    },
    {
      t: 'Idea to product', hook: 'You can find out on day one whether it works. No need to wait until month three.',
      body: R`
## Day 0: check by hand
Take 10 real examples and try them directly in a chat tool. Only continue if seven or eight results are usable. If eight out of ten are wrong, change the problem or narrow it.

## Week 1: the smallest usable version
1. Write 20 evaluation questions with criteria.
2. Run the whole flow with one script, without an interface.
3. Look at the failures, change the prompt, add material.
4. Put the simplest interface on top and use it yourself every day.

## Weeks 2 to 4: real people use it
- Find 3 to 5 real users and watch them use it. Explain less, observe more.
- Record every failure and add it to the evaluation set.
- Add sign-in, rate limits, logs and error messages.

## After that: keep it or stop
Compare with the goal you wrote down. If you reached it, expand. If not, find out why. If nothing helps, stop without hesitation.

## Handle what is special about AI
- **Set expectations**: say what it can and cannot do.
- **Show sources**: let users check for themselves.
- **Make editing easy**: offer a draft, not a final version.
- **Fail gracefully**: when it cannot answer, offer a next step, such as talking to a person.
- **Collect feedback**: one “helpful / not helpful” button is worth a great deal.

## Do the sums
~~~
monthly gain = hours saved × cost per hour
monthly cost = model fees + server + maintenance time
~~~
Maintenance time is the easiest to forget. Prompts, material and models all change, and somebody has to look after them.
!! A demo that is 80% good may take one day. From 80% to something you can launch with confidence often takes weeks. Remember that second half when you promise a date.`,
      lab: { k: 'tabs', title: 'Follow a realistic schedule', ask: 'Case: an after-sales Q&A assistant for an online shop.', tabs: [
        ['Day 0', 'Pick 10 real questions from the chat records and paste them into a chat tool with the returns policy.\nResult: 8 usable, 2 made up a policy.\nConclusion: worth doing, but it must answer from the original text.'],
        ['Day 3', 'Wrote 30 questions, including 5 the policy does not cover.\nOne Python script: search the policy → assemble the prompt → answer.\nScore 22/30, made something up 3 times.'],
        ['Day 7', 'Looked at the failures: 5 were not found by the search, because customers said “torn” and the policy says “quality problem”.\nSwitched to hybrid search and added “if it is not there, say so”.\nScore 27/30, made something up 0 times.'],
        ['Day 14', 'Two support agents try it: AI drafts, a person confirms and sends.\nCustomers often send photos, so the “talk to a person” button moves to the most visible place.'],
        ['Day 30', 'Average reply time falls from 6 minutes to 1.5, and the model costs less per month than one day of an agent’s wages.\nDecision: extend it to the whole support team. A person still confirms refunds.'] ] },
      terms: [['MVP', 'Minimum viable product: proving the value with the fewest features.'], ['Graceful degradation', 'Still giving users a workable next step when something fails.'], ['User testing', 'Finding problems by watching real users use the product.']],
      q: [
        S('You have an idea. What matters most on day one?', ['Trying 10 real examples by hand', 'Choosing graphics cards and cloud services and building the full architecture', 'Writing a 50-page business plan', 'Finishing sign-in, payment and the admin panel'], 'Put the cheapest check first.'),
        S('How should you find your first users?', ['Find 3 to 5 people who really have this problem, and watch them use it', 'Pay for advertising first, since more users mean more accurate feedback', 'Ask only family and friends, who give the most objective opinions', 'Show nobody until the product is finished and has no flaws'], 'Seeing where they get stuck tells you more than a survey.'),
        S('An AI assistant cannot answer. What is the best experience?', ['Say it is not sure and offer a next step, such as talking to a person', 'Give the most likely answer without saying it is unsure', 'Keep retrying automatically until the user leaves', 'Show “system error” so the user blames the network'], 'Honesty plus a way forward is what builds trust.')
      ]
    },
    {
      t: 'Coding with AI', hook: 'An AI coding assistant can write most of the code. The part that remains is called judgement.',
      body: R`
## Three ways to use it
- **Completion**: suggests the next line as you type.
- **Chat**: explains errors, writes functions, discusses options.
- **Agentic coding**: you describe the goal, and it reads files, changes code and runs tests by itself. Tools include Claude Code, Cursor and Codex.

## A workflow that works well
1. **Be clear first**: the goal, the limits, and what counts as done.
2. **Ask for a plan**: for a big change, have it list what it will touch, and agree before it starts.
3. **Small steps**: one thing at a time, with a Git commit after each step.
4. **Let it verify itself**: give it tests, or have it run the program and look at the result.
5. **You review**: look at the changes, ask why, and have it explain what you do not understand.

~~~
Poor: make me a website.

Better: add a GET /health endpoint to server.py that returns {"ok": true}.
Do not change other endpoints. Add a test in the style of tests/test_server.py,
run all the tests, and once they pass tell me which files you changed.
~~~

## Give it a manual for your project
Put a file in the project (such as ‹AGENTS.md› or ‹CLAUDE.md›) that says how to run it, how to test it and what the conventions are. It reads this every time, so you need not repeat yourself.

## What to watch out for
- It uses libraries or functions that do not exist.
- It changes the tests to make them pass.
- It quietly swallows errors, so everything looks fine.
- Security problems: keys written into code, permissions not checked.

## Do you still need to learn programming
Yes, but the focus has moved. Memorising syntax matters less. What matters more is breaking problems down, reading code, judging quality and tracking down faults.
> Even with satnav you still need to read road signs, or you will not notice when it leads you into a dead end.
!! When you give an AI tool permission to run commands, start with “ask every time”. Loosen it step by step as you get used to it, and always commit before you let it make changes.`,
      lab: { k: 'sorter', title: 'Review code written by AI', ask: 'Decide what to do with each change.', bins: ['Acceptable', 'Ask for changes', 'Stop it at once'], items: [['Added a function together with a meaningful test', 0, 'Once you understand it, you can merge it.'], ['Swallowed all errors with an empty except', 1, 'Nobody would know when something fails. Errors must be logged and handled.'], ['Wrote the API key directly into the code', 2, 'It must be removed before the commit.'], ['Deleted an assertion to make the test pass', 1, 'Tests are there to find problems and must not be changed like this.'], ['About to run rm -rf on a path it is not sure about', 2, 'It may delete important files. Make sure first.'], ['Rewrote three unrelated files along the way', 1, 'Have it change only what this task needs.'], ['Merged repeated code into one function, all tests pass', 0, 'This is a good clean-up.']] },
      terms: [['Agentic coding', 'AI reads and writes files and runs commands by itself to complete a development task.'], ['Code review', 'A person checks the changes before they are merged.'], ['Project instructions file', 'Project conventions written for an AI assistant, such as AGENTS.md.']],
      q: [
        S('Before you let AI make a larger change, what is best to do first?', ['Commit the current code and ask it for a plan', 'Turn the tests off so errors do not interrupt it', 'Let it change every file in one go and look afterwards', 'Delete the old code and have it start from nothing'], 'A way back and a plan, then start.'),
        S('The AI says “Done, all tests pass.” What should you do?', ['Look at the changes and run it yourself', 'Merge right away, passing tests are enough', 'Ask it again, “are you sure?”', 'Have it write a few more tests'], 'Verify the result, do not just trust the report.'),
        S('In the age of AI, what is most worth your effort when learning to program?', ['Breaking problems down, reading code and tracking down errors', 'Memorising all function names and the order of arguments', 'Typing practice, to keep up with the output of AI', 'Learning only to write prompts, without understanding code'], 'These abilities decide whether you can master the tools.')
      ]
    },
    {
      t: 'Keep learning', hook: 'This field changes every month. You cannot keep up with all the news, but you can build up the parts that do not change.',
      body: R`
## What changes slowly: learn it first
A feel for linear algebra and probability, how to train and evaluate, clear writing, the basics of software engineering, breaking problems down.

## What changes fast: look it up when needed
The ranking of a model, the syntax of a framework, exact prices and parameters. For these, always check the **latest version of the official documentation**.

## Common career paths

| Path | Daily work | What to strengthen |
| AI application engineer | Turns models into products | Chapters 5 to 7, backend development |
| Machine learning engineer | Trains and deploys models | Chapters 2 and 3, PyTorch, data engineering |
| Data scientist | Answers business questions with data | Statistics, SQL, visualisation |
| AI product manager | Chooses problems, sets standards, owns the experience | Chapters 8 and 9, evaluation |
| Researcher | Proposes new methods | Maths, reading papers, running experiments |
| Professional in any field | Improves their own work with AI | Chapter 5, plus their own expertise |

## A 90-day plan
- **Days 1 to 30**: finish this game and run the first 5 projects, changing one thing in each.
- **Days 31 to 60**: finish the other 5 projects and build a RAG or an agent with your own material.
- **Days 61 to 90**: choose a real problem, build it for real people, and write a review of what you learned.

## How to read a paper
Look at the title, abstract, figures and conclusion first, and decide within 5 minutes whether it is worth reading. If so, read the method. Finally ask yourself: what does it solve? How much better is it? Under which conditions does it hold?

## Judging a piece of AI news
1. Is it an official release, or second-hand?
2. Is it a demo, or can you already use it?
3. Who measured the results, and on which questions?
4. What does it have to do with me?

## Reliable places to learn
Official documentation of each model, the PyTorch and scikit-learn tutorials, the free Hugging Face courses, fast.ai, Andrew Ng’s machine learning courses, 3Blue1Brown’s animations about neural networks, “Dive into Deep Learning” by Mu Li and co-authors, and original papers on arXiv.
!! Bookmarking is not learning. For every concept, build something small, even if it is only 20 lines.`,
      lab: { k: 'tabs', title: 'Choose a path and see the next step', ask: 'Open the one closest to your situation.', tabs: [
        ['I cannot program at all', 'Practise chapter 5 first, and solve three things from your own work with a chat tool.\nThen do level 1 of chapter 7 and get project 1 running. You need not understand it all, just get it to run.\nTry building a small tool only you will use, with the help of an AI coding assistant.'],
        ['I know a little Python', 'Do projects 1 to 7 in order.\nFocus on project 3 (understanding training) and project 6 (understanding RAG).\nThen copy project 10 and turn it into your own project.'],
        ['I am a software engineer', 'Go through chapters 3 and 4 quickly, and read chapters 6 and 7 closely.\nStart by adding one small AI feature to an existing product, with an evaluation.\nBring the evaluation approach of project 9 to your team.'],
        ['I manage a business', 'Focus on chapters 1, 5, 8 and 9.\nList the five things your team repeats most, and pick one for a two-week trial.\nSettle the measures and the person responsible before you decide what to buy.'],
        ['I want to do research', 'Strengthen linear algebra, probability and PyTorch.\nReproduce a small version of a classic paper with your own hands.\nStart from projects 3 and 4 and turn them into a small Transformer that can be trained.'] ] },
      terms: [['PyTorch', 'A widely used deep learning framework.'], ['scikit-learn', 'A Python library of classic machine learning algorithms.'], ['Hugging Face', 'A platform for sharing open models and datasets.'], ['arXiv', 'A site where researchers publish preprints of their papers.'], ['Benchmark', 'A standard set of questions for comparing models.']],
      q: [
        S('You read that “a certain model beats all rivals”. What should you check first?', ['Who measured it, on which questions, and how', 'Whether it has more parameters than its rivals', 'How many media outlets are reporting it', 'Whether the demo at the launch event ran smoothly'], 'A benchmark score does not mean it is good at your task. Testing it yourself is the most reliable.'),
        S('What is the most effective way to really learn RAG?', ['Build one with your own material and evaluate it', 'Save 50 articles to read when you have time', 'Memorise the definition of every term', 'Learn all the maths first and only then start building'], 'Building exposes everything you only thought you understood.'),
        S('Where should you look up the current price and parameters of a model?', ['The official documentation', 'A blog from two years ago', 'A chatbot’s memory', 'A friend’s screenshot'], 'This information changes quickly, and a model’s own memory may be out of date.')
      ]
    }
  ]
}, 'en', 9);
