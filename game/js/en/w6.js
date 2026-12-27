addWorld({
  name: 'Chapter 6: Building Blocks', sub: 'APIs, retrieval, tools, agents',
  boss: {
    name: 'Endless Loop', say: '“Let me call the tool once more. Just once. And once more…”', win: 'You know all the parts: APIs, RAG, tools, agents, MCP. In the next chapter you put them into a real project.',
    qs: [
      S('Company policy changes every month. Staff want to ask at any time and see the source. What is the first choice?', ['RAG: retrieve the latest policy and have the model answer from the text', 'Fine-tuning: retrain every month so the model memorises all the clauses', 'Long prompt: put every policy from every year in the system prompt each time', 'Just ask: pick the newest model, and it will know the company policy'], 'Knowledge that changes often and needs a source is exactly where RAG is strong.'),
      O('Put one full round of tool calling in order', ['The program sends the question and tool descriptions to the model', 'The model returns the name of a tool and its arguments', 'Your program runs the tool', 'The program sends the result back to the model', 'The model writes the final answer from the result'], 'The model only “asks to use something”. Your program does the actual work.'),
      S('A task has fixed steps: read a form, validate it, write to a database, send an email. What should you use?', ['An ordinary program or fixed workflow, using a model only where text must be understood', 'A fully autonomous multi-agent system that discusses which step comes first', 'One agent with all the tools, which decides the order each time', 'A specially fine-tuned model that learns to write to the database in order'], 'If a fixed workflow can solve it, do not leave it to an agent’s imagination.')
    ]
  },
  levels: [
    {
      t: 'Your first API call', hook: 'Behind a chat page there is just an HTTP request. Learn this step and you can bring AI into your own programs.',
      body: R`
## What is an API
An **API** is an agreement on how programs talk to each other. Your program sends a request in a set format, and the other side returns a result in a set format.
> Like an order slip in a restaurant: you never enter the kitchen. Write the slip clearly and the food arrives.

## The smallest possible call
This uses Anthropic’s Python SDK. Other providers look much the same:
~~~
import anthropic

client = anthropic.Anthropic()        # finds your login or key in the environment

response = client.messages.create(
    model="claude-opus-5-6",          # which model to use
    max_tokens=16000,                 # the longest answer allowed
    system="You are a patient teacher.",   # system prompt
    messages=[
        {"role": "user", "content": "What is an API?"}
    ],
)

for block in response.content:        # an answer may have several parts
    if block.type == "text":
        print(block.text)
~~~

## Messages and roles
- ‹system›: long-term settings from the developer.
- ‹user›: what the user says.
- ‹assistant›: earlier answers from the model.

Because the interface is stateless, a continuing chat means you keep this list yourself and send the whole history each time.

## Three things to handle well
1. **Stop reason**: is the answer complete? It may have ended normally, hit the length limit, want to call a tool, or refused. Look at the reason before you use the content.
2. **Errors and retries**: too many requests give a 429, and a busy service gives a 5xx. Wait a little and try again, doubling the wait each time. This is **exponential backoff**. Many official SDKs have it built in.
3. **Streaming output**: show the text as it is generated, so users do not stare at a blank page.

## How the cost is calculated
~~~
cost = input tokens × input price + output tokens × output price
~~~
Prices are usually quoted per million tokens. Go by the price on the official site that day.
!! A key is a wallet. Never write it into code or a web page. Chapter 7 explains how to keep it safe.`,
      lab: { k: 'cost', title: 'What will it cost per month?', ask: 'Enter your own estimates. The prices are only an example, so replace them with the official prices of your model.' },
      more: 'Project 5: command-line chatbot',
      terms: [['API', 'An agreed interface through which programs call each other.'], ['SDK', 'An official code library that makes calls simpler.'], ['Message role', 'system, user or assistant: marks who said each part.'], ['Exponential backoff', 'Waiting before retrying after a failure, and doubling the wait each time.'], ['Rate limit', 'The most requests or tokens allowed in a period of time.'], ['Stop reason', 'A field that explains why the model stopped generating.']],
      q: [
        S('In a multi-turn chat through an API, who keeps the history?', ['Your program, which sends it along with every request', 'The model itself, which always remembers the chat with every user', 'The provider, which uses your key to continue where you left off', 'Nobody needs to, because the model can infer it from the new question'], 'The basic interface is stateless. Some platforms offer sessions, but those are stored separately.'),
        S('You receive a 429 error. What should you do?', ['Wait a while and retry, waiting longer each time', 'Resend at once again and again until one works', 'Switch to a new key, which resets the allowance', 'The key has expired, so apply for a new one'], '429 means too many requests.'),
        S('An answer breaks off in the middle of a sentence. What do you check first?', ['Whether the stop reason is “maximum length reached”', 'Whether the network is slow and lost the second half', 'Whether the temperature is so low that it had nothing to say', 'Whether you forgot to write “please finish” in the prompt'], 'Raise max_tokens, or ask for a shorter answer.')
      ]
    },
    {
      t: 'RAG: open-book exam', hook: 'Answering from memory is a closed-book exam. Finding the right page first and then answering is RAG.',
      body: R`
## Why we need it
A model does not know your company policy or yesterday’s news. **RAG (retrieval-augmented generation)** first finds the relevant passages in your material and then hands them to the model together with the question.
The benefits: knowledge can be updated at any time without retraining, answers can cite sources, and access can be controlled per person.

## Preparation (once, and again when the material changes)
1. **Read**: extract the text from PDFs, web pages and databases, and clean out headers and footers.
2. **Chunk**: cut it into passages of a few hundred words. Too long is imprecise, too short loses the thread.
3. **Embed**: turn each passage into a vector with an embedding model.
4. **Store**: save it with the original text, title, date and permissions.

## Answering (for every question)
1. Turn the question into a vector too.
2. Find the closest passages.
3. Assemble the prompt: “Answer only from the material below and cite the source. If it is not there, say so.”
4. The model writes the answer.

~~~
Material:
[1] Returns: you can apply within 15 days of delivery…
[2] Shipping: for quality problems the shop pays…

Question: My shirt has a hole. Who pays the return shipping?
Requirement: answer only from the material, with the number after each sentence.
~~~

## When it is wrong, find out which half failed
- **Found the wrong thing**: the right passage was never retrieved. Change the chunking or the search.
- **Wrote the wrong thing**: the passage was found, but the model answered badly. Change the prompt or the model.

Print the retrieved passages and look at them first. Most problems become clear at once.
!! RAG reduces hallucinations but does not eliminate them. If the material is out of date or contradicts itself, the answer will still be wrong.`,
      lab: { k: 'rag', title: 'Run a real search', ask: 'Here are 8 passages from a shop. Type a question and see how the search scores and selects them, then assembles the prompt. This version compares wording. Real systems mostly use embedding models.' },
      more: 'Project 6: document Q&A (RAG)',
      terms: [['RAG', 'Retrieving relevant material first, then having the model answer from it.'], ['Chunking', 'Cutting long documents into small passages that suit searching.'], ['Top-k retrieval', 'Taking the k closest passages.'], ['Knowledge base', 'The collection of material used for retrieval.']],
      q: [
        O('Put the steps of answering with RAG in order', ['Turn the question into a vector', 'Find the closest passages in the store', 'Combine the passages and question into a prompt', 'The model writes an answer from the material', 'Attach the sources'], 'Chunking and storing must be done beforehand.'),
        S('RAG gives a wrong answer. What do you check first?', ['Whether the retrieved passages contain the right answer', 'Whether the model is too small and needs replacing', 'Whether the temperature is too high and should be 0', 'Whether the prompt says “please answer accurately”'], 'First decide: found the wrong thing, or wrote the wrong thing?'),
        S('When is RAG a better choice than fine-tuning?', ['When the material changes often and sources must be cited', 'When the model should always use one style and tone', 'When a large model must shrink to run on a phone', 'When there is no written material, only sample conversations'], 'Change the material and it takes effect. No retraining.')
      ]
    },
    {
      t: 'Better retrieval', hook: 'You can write a RAG that runs in an afternoon. Making it good takes work on chunking, hybrid search and reranking.',
      body: R`
## Chunking with care
- Cut at **natural boundaries**: headings, paragraphs, clauses. Never in the middle of a sentence.
- Leave some **overlap** between neighbours, so key information is not cut in half.
- Add context to each chunk: “From the staff handbook, chapter 3, Leave”. Otherwise nobody understands a lone “at most 5 days”.
- Keep tables and code whole.

## Vector databases
With a lot of material, comparing one by one is too slow. A **vector database** uses an approximate nearest neighbour (ANN) index, such as HNSW. It gives up a tiny bit of accuracy for a speed that is orders of magnitude higher.
Common choices: PostgreSQL with the pgvector extension, Qdrant, Milvus, Weaviate, Chroma. Up to a few thousand passages, calculating in memory is enough, so do not rush to a database.

## Hybrid search
- **Vector search** understands meaning but is weak on model numbers, names and error codes.
- **Keyword search (BM25)** is the opposite and is very strong at exact matches.

Run both and merge the rankings. This usually beats either one alone.

## Reranking
First find about 50 passages roughly. Then a **reranker** looks closely at each one against the question and keeps the best 5. A bit slower, but far more accurate.

## Rewriting the question
A user asks “And what about that one?” Searching for that finds nothing. Have the model rewrite it from the conversation first, as “How long is the warranty on model X200?”, and then search.

## How do you know it got better
Prepare 30 to 50 real questions, mark where the right passages are, and measure:
- **Recall@k**: do the top k passages contain the right one?
- **Faithfulness**: can everything in the answer be found in the material?
- **Relevance**: does it answer the actual question?
!! Filter by permission during the search. Do not retrieve confidential files first and then hope the model keeps quiet.`,
      lab: { k: 'chunk', title: 'How big should a chunk be?', ask: 'Drag the chunk size and the overlap, and see whether the key sentence gets cut.' },
      terms: [['Vector database', 'A database built to store vectors and quickly find similar ones.'], ['ANN', 'Approximate nearest neighbour search, which trades a little accuracy for speed.'], ['BM25', 'A classic ranking algorithm based on keyword matches.'], ['Hybrid search', 'Combining vector search with keyword search.'], ['Reranking', 'Sorting the candidate passages again with a more precise model.'], ['Query rewriting', 'Turning a vague question into a complete one that suits searching.']],
      q: [
        S('A user searches for the error code “E-4031” and vector search never finds it. What is the best improvement?', ['Add keyword search and combine the two', 'Make each chunk larger so that it holds more codes', 'Raise the temperature for more varied results', 'Add a few lines asking the model to search carefully'], 'Exact matches such as codes and model numbers are the strength of keyword search.'),
        S('What does reranking do?', ['It scores the rough candidates more carefully and keeps the best few', 'It sorts documents by date so that the newest always comes first', 'It shuffles the sentences in each passage to help the model understand', 'It deletes duplicate vectors so that the database takes less space'], 'Cast a wide net first, then choose carefully.'),
        S('Why should chunks overlap?', ['So that key information is not cut exactly between two chunks', 'So that each chunk appears twice and its similarity score doubles', 'So that all chunks have the same length for the vector database', 'So that the total number of tokens goes down and costs less'], 'The overlap is usually 10% to 20% of the chunk size.')
      ]
    },
    {
      t: 'Tool calling', hook: 'A model can only write. Give it tools and it can check the weather, do sums and change your calendar, but your program does the actual work.',
      body: R`
## How it works
You tell the model each tool’s **name, description and argument format**. When it decides it needs one, it does not answer directly. It outputs a structured request, for example:
~~~
{ "name": "get_weather", "input": { "city": "Kuala Lumpur" } }
~~~
Your program receives this, really looks up the weather, and hands the result back. The model then puts it into plain words. This is **tool use, or function calling**.
> The model is a manager in the office, and the tools are colleagues who run errands. The manager writes a note, a colleague does the job and reports back.

## Defining a tool
~~~
{
  "name": "query_order",
  "description": "Look up delivery status by order number. Use it when the user asks about a parcel, courier or dispatch. It cannot change an order.",
  "input_schema": {
    "type": "object",
    "properties": {
      "order_id": { "type": "string", "description": "8-character order number starting with A" }
    },
    "required": ["order_id"]
  }
}
~~~

## A good description matters more than good code
- State clearly **when to use it and when not to**.
- Give the format of each argument, with an example.
- Tools should not overlap, and there should not be too many.
- When something fails, return a **helpful message**: “Order A123 not found, order numbers have 8 characters”. The model can then correct itself.

## Safety
The arguments a model gives are **untrusted input**. Check them like a form filled in by a stranger:
- Validate type, range and ownership: does this order belong to this user?
- Keep read-only tools apart from tools that change data.
- Paying, deleting and sending need a person’s confirmation first.
!! Never run code or SQL written by a model directly in production. Use a sandbox and a read-only account.`,
      lab: { k: 'steps', title: 'Tool calling, step by step', ask: 'Click “Next step” and follow one query from start to finish. Notice who does each step.', steps: [
        ['Your program → model', 'The user asks: “Where is my parcel A1234567?”\nThe program sends the question together with the description of the query_order tool.'],
        ['Model → your program', 'Stop reason: wants to call a tool\n{ "name": "query_order", "input": { "order_id": "A1234567" } }\nNote: the model has not looked anything up. It has only written a note.'],
        ['Your program (checks)', 'Is the order number in the right format? ✓\nDoes the order belong to the logged-in user? ✓\nIs it a read-only operation? ✓'],
        ['Your program (runs it)', 'Queries the database and gets:\n{ "status": "in transit", "city": "Ipoh", "eta": "tomorrow" }'],
        ['Your program → model', 'Adds the tool result to the conversation and sends another request.\nIf the lookup fails, tell the model about the error too. Never skip it silently.'],
        ['Model → user', '“Your parcel is in Ipoh and should arrive tomorrow.”\nStop reason: ended normally.'] ] },
      terms: [['Tool calling', 'The model outputs a structured request, a program runs it and returns the result. Also called function calling.'], ['input_schema', 'A JSON Schema that describes the format of a tool’s arguments.'], ['Sandbox', 'An isolated place to run things, where problems cannot affect outside systems.'], ['Idempotent', 'Doing the same operation several times has the same result as doing it once.']],
      q: [
        S('In tool calling, who actually runs the query?', ['Your program', 'The model itself', 'A plugin in the user’s browser', 'The graphics driver'], 'The model only makes a request, so you get the chance to check and block it.'),
        S('A tool fails. What should you do?', ['Return a clear error message to the model', 'Return a fake but plausible result so the chat is not interrupted', 'Return nothing, the model will notice and retry', 'End the whole conversation at once and let the user start over'], 'With the error message it can change the arguments and retry, or tell the user.'),
        S('The model keeps calling a tool when it should not. What do you change first?', ['The tool description: say clearly when to use it and when not to', 'The speed of the tool, because slow tools are misused more easily', 'The variable names in the tool’s code: make them shorter', 'The model’s maximum output length: make it smaller'], 'The model decides from the description.')
      ]
    },
    {
      t: 'Agents', hook: 'Put tool calling in a loop and let the model choose the next step until the task is done. That is an agent.',
      body: R`
## The core is a loop
~~~
while not done and steps < limit:
    decision = model(goal, history, available_tools)
    if decision is a final answer:
        return answer
    result = run_tool(decision)
    history.append(decision, result)
~~~
Think a step, do a step, look at the result, think again. This pattern is often called **ReAct** (reasoning plus acting).

## Four parts
- **Model**: the brain, which makes the judgements.
- **Tools**: the hands, to search, read and write files, and run code.
- **Memory**: short-term is the current context, long-term is notes or a database outside.
- **Guardrails**: step limit, budget, permissions, human confirmation.

## Workflow or agent

| | Workflow | Agent |
| Steps | Fixed by you | Decided by the model as it goes |
| Strength | Stable, cheap, easy to test | Flexible, copes with surprises |
| Suits | Tasks with clear steps | Tasks whose steps cannot be known in advance |
Start with the simplest solution. Use an agent only when the value of flexibility outweighs the cost and uncertainty.

## Common workflow patterns
- **Chain**: one step after another.
- **Routing**: classify first, then hand over to different processes.
- **Parallel**: several paths at once, combined at the end.
- **Generate and review**: one writes, one finds faults, and they repeat.

## Multi-agent
A coordinator splits the task among several assistants, each with its own context. It suits research that can run in parallel. The price is more tokens and harder coordination.

## Why agents go out of control
- **Errors add up**: if each step is 95% reliable, the chance that 20 steps are all right is only about 36%.
- **Going in circles**: trying the same failed action again and again.
- **Drifting**: forgetting the original goal.

So give it a way to **verify** its own work: run tests, look at screenshots, go through a checklist.`,
      lab: { k: 'agent', title: 'How reliability fades', ask: 'Drag the success rate per step and the number of steps, then switch on “Check each step and retry once” to see how much it helps.' },
      more: 'Project 7: an agent that uses tools',
      terms: [['Agent', 'A system that decides its own steps and calls tools to reach a goal.'], ['ReAct', 'A pattern in which reasoning and acting take turns.'], ['Workflow', 'A process whose steps the developer fixed in advance.'], ['Routing', 'Deciding the type first, then sending it to the right handling.'], ['Guardrails', 'Rules, permissions and budgets that limit what an agent does.'], ['Multi-agent', 'Several agents dividing the work to complete a task.']],
      q: [
        S('Each step succeeds 90% of the time. What is the chance that 10 steps in a row all succeed?', ['35%', '90%', '100%', '10%'], '0.9 to the power of 10 is about 0.35, so checking and retrying matter a lot.'),
        S('Which task suits an agent better than a fixed workflow?', ['Tracking down a program error with an unknown cause', 'Sending the same report to the same people at 9 every morning', 'Validating a form, writing it to a database and sending a confirmation email', 'Multiplying the price of every product by 1.1'], 'What to check next depends on what the last step found.'),
        M('Which guardrails should an agent have?', ['A maximum number of steps or a budget', 'A person confirming dangerous operations', 'Least privilege', 'Complete logs'], ['Unlimited retries', 'Full rights of an administrator account'], 'Draw the boundaries before you give it freedom.')
      ]
    },
    {
      t: 'MCP: universal plug', hook: 'Every app used to need separate code for every tool. MCP gives them one standard plug.',
      body: R`
## The problem it solves
If 5 AI apps connect to 10 systems one by one, that is 50 pieces of code. **MCP (Model Context Protocol)** defines a common interface. Each app implements it once and each system implements it once, so 15 pieces are enough.
> Every phone used to have a different charging port. With one standard, a single cable works everywhere.

Anthropic published MCP in November 2024, and products from many companies support it today.

## Three roles
- **Host**: the AI app the user works with, such as a chat app or a coding assistant.
- **Client**: the part of the host that handles the connection.
- **Server**: the side that offers abilities, such as a calendar, a database or a file system.

## What a server can offer
- **Tools**: actions the model can call.
- **Resources**: material that can be read.
- **Prompts**: ready-made prompt templates.

## What it looks like underneath
Messages use the **JSON-RPC 2.0** format. Local servers communicate through standard input and output (stdio), remote servers through HTTP.
~~~
→ {"jsonrpc":"2.0","id":1,"method":"tools/list","params":{"_meta":{…}}}
← {"jsonrpc":"2.0","id":1,"result":{"resultType":"complete","tools":[…]}}
→ {"jsonrpc":"2.0","id":2,"method":"tools/call",
   "params":{"name":"add_note","arguments":{"text":"buy milk"},"_meta":{…}}}
~~~

## The protocol keeps evolving
The 2026-07-28 version became **stateless**: there is no handshake first. Instead every request carries the protocol version and client capabilities in ‹_meta›. Versions up to 2025-11-25 first send ‹initialize› to open a session. A server that supports both has the best compatibility, and that is how project 8 is written.

## Safety reminders
- Installing someone’s server means running their code on your computer. Only install what you trust.
- A tool description can itself contain malicious instructions.
- With stdio, debugging messages must not go to standard output, or they will corrupt the protocol messages.
!! MCP only standardises the plug. It does not judge whether what you plug in is safe.`,
      lab: { k: 'steps', title: 'Watch an MCP conversation', ask: 'In an AI app you say: “Make a note: hand in the report on Friday.” Click “Next step” to see what happens behind the scenes.', steps: [
        ['The host starts the server', 'The app runs, as configured: python3 server.py\nAfter that both sides use standard input and output, one JSON message per line.'],
        ['Client: what can you do?', '{"jsonrpc":"2.0","id":1,"method":"tools/list",\n "params":{"_meta":{"io.modelcontextprotocol/protocolVersion":"2026-07-28", …}}}'],
        ['Server: I can do these', '{"jsonrpc":"2.0","id":1,"result":{"resultType":"complete",\n "tools":[{"name":"add_note","description":"Save a note", "inputSchema":{…}}]}}'],
        ['The model decides to use a tool', 'The host gives the list of tools to the model. The model reads your sentence and decides to call add_note.\nThe app asks: “Allow saving a note?” You click Allow.'],
        ['Client: please run it', '{"jsonrpc":"2.0","id":2,"method":"tools/call",\n "params":{"name":"add_note","arguments":{"text":"Hand in the report on Friday"}, …}}'],
        ['Server: done', '{"jsonrpc":"2.0","id":2,"result":{"resultType":"complete",\n "content":[{"type":"text","text":"Saved note number 3"}],"isError":false}}\n\nThe model answers: “Noted: hand in the report on Friday.”'] ] },
      more: 'Project 8: write your own MCP server',
      terms: [['MCP', 'The Model Context Protocol, which lets AI apps connect to tools and data in one standard way.'], ['Host, Client, Server', 'The three roles in MCP: the app, the connector, and the provider of abilities.'], ['JSON-RPC', 'A communication format that expresses “call a method, return a result” in JSON.'], ['stdio', 'Standard input and output, the channel local programs use to pass messages.']],
      q: [
        S('What is the main value of MCP?', ['One interface: write a tool once and many AI apps can use it', 'It gives the model more parameters, so it improves without retraining', 'It provides free computing power so small companies can run large models', 'It guarantees that every connected tool is safe and trustworthy'], 'It turns M × N connections into M + N.'),
        S('In an MCP server using stdio, what happens if you print debugging messages?', ['They mix with the protocol messages and break communication', 'They are written to the system log for later investigation', 'They appear in the user’s chat window', 'Nothing, the client ignores them automatically'], 'Debugging messages belong in standard error (stderr) or a log file.'),
        S('Before you install an MCP server written by a stranger, you should:', ['Look at the source and the code, and limit its permissions', 'Just install it, because the protocol guarantees safety', 'Install it, and call it safe if it runs for a week without trouble', 'Give it administrator rights to avoid errors'], 'It is a program running on your machine.')
      ]
    },
    {
      t: 'Prompt, RAG, fine-tune', hook: 'Change the wording, add material, change the model: each costs more than the one before. Go in order. Most projects never reach the last step.',
      body: R`
## Diagnose first, then prescribe
- The model **does not understand what you want**? Change the prompt.
- The model **lacks knowledge**? Use RAG or tools.
- The model **behaves inconsistently**, and even with plenty of examples it cannot learn the style or format? Consider fine-tuning.

## The three roads compared

| | Prompt engineering | RAG | Fine-tuning |
| What changes | The wording | The material it sees | The model’s parameters |
| Time to effect | Minutes | Days | Days to weeks |
| Needs | A clear idea | Tidy material | Several hundred good examples or more |
| Updating knowledge | Change the prompt | Just replace the material | Train again |
| Suits | The start of almost everything | Private or changing knowledge | Fixed style, special formats, lower latency |

## Fine-tuning on a budget
**LoRA**: freeze the original model and train only a small set of added parameters, often less than 1% of the original. **QLoRA** also quantises the original model, so a single consumer graphics card has a chance of fine-tuning a model with several billion parameters.
~~~
{"messages": [
  {"role": "user", "content": "Will the colour of this shirt run?"},
  {"role": "assistant", "content": "Hi there! For dark clothes we suggest a separate cold wash the first time :)"}
]}
~~~
You need several hundred examples like this, high in quality and consistent in style.

## All three can be combined
Mature products often look like this: a small fine-tuned model sorts requests, RAG supplies knowledge, and a carefully written prompt controls the answer.

## The order for choosing a model
1. First use the strongest model to prove the job **can be done**.
2. Prepare an evaluation so you know how good is good enough.
3. Then try cheaper models and see how much the score drops.
4. Send simple requests to a small model and only hard ones to a large model.
!! Trying to “pour” company documents into a model by fine-tuning is the most common detour. Fine-tuning is better at teaching behaviour than at reliably remembering facts.`,
      lab: { k: 'decide', title: 'Three questions, one plan', ask: 'Answer with your own project in mind.' },
      terms: [['LoRA', 'An efficient fine-tuning method that trains only a few added parameters.'], ['QLoRA', 'LoRA on a quantised model, which saves even more graphics memory.'], ['PEFT', 'The general name for parameter-efficient fine-tuning methods.'], ['Catastrophic forgetting', 'After fine-tuning on a new task, the original abilities drop noticeably.']],
      q: [
        S('A support bot cannot answer questions about a policy published last week. What should you do?', ['Add the new policy to the material it searches', 'Fine-tune the model on the policy so it remembers it firmly', 'Lower the temperature so it answers more carefully', 'Wait for the provider to update the training data'], 'Knowledge is missing. Adding material takes effect at once.'),
        S('Why does LoRA save resources?', ['It freezes the original model and trains only a few added parameters', 'It deletes half of the original parameters and retrains the rest', 'It needs no training data, just a written description', 'It moves training into inference time'], 'The added parameters are tiny and can be swapped at any time.'),
        O('Put the sensible order for choosing an approach for a new project', ['Write a good prompt first', 'Add RAG if knowledge is missing', 'Use an evaluation to find what is still wrong', 'Consider fine-tuning if it still falls short'], 'Start with what is cheap, and let data decide at every step.')
      ]
    }
  ]
}, 'en', 6);
