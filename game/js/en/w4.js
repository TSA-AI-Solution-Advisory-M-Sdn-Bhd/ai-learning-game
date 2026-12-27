addWorld({
  name: 'Chapter 4: Large Language Models', sub: 'Open up a chatbot and see how it works',
  boss: {
    name: 'Hallucination', say: '“I speak so fluently. How could I be making it up?”', win: 'You can now explain the whole path of a large language model, from training to answering. In the next chapter you learn how to talk to it well.',
    qs: [
      S('Why does a large language model sometimes “talk nonsense with a straight face”?', ['Its goal is to continue with likely content, and it has no built-in fact checking', 'It knows the right answer, but adds mistakes on purpose to make the chat more fun', 'Its parameters slowly wear out with use, so it misremembers after a while', 'It searches the web every time, and much of what is online is wrong'], 'Fluent and true are two different things. When you need facts, give it material, have it cite sources, then check.'),
      O('Put the making of a chat model in order', ['Collect and clean massive amounts of text', 'Pretraining: learn to predict the next token', 'Instruction tuning: learn to answer as asked', 'Preference alignment: learn the answers people like better', 'Safety testing and evaluation', 'Release'], 'Details differ from team to team, but the main path is roughly this.'),
      S('A model has 70 billion parameters. With 4 bit quantisation, about how much memory do the weights alone need?', ['About 35 GB', 'About 280 GB', 'About 4 GB', 'About 700 GB'], '70 billion × 0.5 bytes = 35 billion bytes, about 35 GB. Running it also needs room for the KV cache and other overhead.')
    ]
  },
  levels: [
    {
      t: 'Tokens: bricks of text', hook: 'A model has never seen a “letter”. It sees a row of ID numbers. This step decides your bill and explains quite a few odd habits.',
      body: R`
## From text to numbers
A model can only handle numbers, so a **tokenizer** first cuts the text into small pieces. Each piece is a **token**, and a vocabulary table turns it into an ID.
~~~
"I love machine learning"  →  ["I", " love", " machine", " learning"]  →  [40, 3021, 5780, 6975]
~~~
The cuts and numbers above are only an illustration. Every model family has its own vocabulary.

## Why not cut by letters, or by words
- By single letters: the vocabulary is small, but sentences become very long.
- By whole words: the vocabulary is absurdly large, and a new word leaves it helpless.
- The compromise is the **subword**: common words stay whole and rare words are split. For example, ‹unbelievable› can become ‹un› + ‹believ› + ‹able›.

The most common algorithm is **BPE (byte pair encoding)**: at first each character is its own piece, then the **two pieces that appear together most often** are merged, again and again, until the vocabulary is large enough.

## Tokens and your wallet
- Most services **charge by the token**. Input and output are priced separately, and output usually costs more.
- How much a model can read at once is also measured in tokens.
- Rough guide: in English 1 token is about 4 letters. Other languages often need more tokens for the same meaning, depending on the tokenizer. For exact numbers, use the official counting tool.

## The odd habits it explains
- It cannot count the r’s in ‹strawberry›: it sees a few bricks, not single letters.
- It gets long additions wrong: the number was cut into uneven pieces.
- The same meaning in another language may cost a different amount.
> It is as if you only knew the picture card for “apple”. When someone asks how many letters the word has, you first have to remember how it is spelled.`,
      lab: { k: 'bpe', title: 'Build a tokenizer yourself', ask: 'This is the real BPE algorithm, trained live on the text you type. Drag the number of merges and watch common combinations stick together.' },
      more: 'Project 4: a mini language model',
      terms: [['Token', 'The smallest unit of text a model works with. It may be a word, part of a word or a single character.'], ['Tokenizer', 'The tool that cuts text into tokens and turns them into IDs.'], ['Vocabulary', 'The table that matches every token with its ID.'], ['BPE', 'An algorithm that builds a vocabulary by repeatedly merging the most common neighbouring pieces.']],
      q: [
        S('Why do models often miscount how many times a letter appears in a word?', ['They see tokens, not single letters', 'They learned from too little English and have not seen many words', 'The temperature is too low, so answers are not flexible', 'The context window is too short to hold the whole word'], 'Ask it to spell the word out letter by letter first, or to count with code. That is far more reliable.'),
        O('Put the steps of BPE in order', ['Split the text into single characters', 'Count how often neighbouring pieces appear', 'Merge the most common pair', 'Repeat until the vocabulary is large enough'], 'This is what you see when you drag the slider in the lab.'),
        S('What is the most reliable way to estimate the cost of a call?', ['Use the official token counting tool', 'Multiply the number of words by 4, which is exact for every language', 'Look at the file size: 1 KB is 1 token', 'Run it for a month and then look at the bill'], 'Each model has its own tokenizer, so counting words only gives a rough estimate.')
      ]
    },
    {
      t: 'Embeddings', hook: 'An ID number has no meaning in itself. Give each token coordinates, and similar meanings live close together.',
      body: R`
## Word embeddings
IDs 88 and 89 are neighbours, but that does not mean they are similar. So the model gives each token a very long vector, often several hundred to several thousand numbers. This is an **embedding**. The numbers come from training: words that often appear in similar contexts slowly move closer together.
> Think of a city map: fruit live in one district, animals in another, city names in a third. “Cat” and “dog” are neighbours, many streets away from “calculus”.

## Directions have meaning too
The classic example:
~~~
king - man + woman ≈ queen
Paris - France + Japan ≈ Tokyo
~~~
This pattern was famous in early word vectors. It is approximate and does not always hold.

## One word, different meanings
In “Apple released a new phone” and “I ate an apple”, the word means two different things. The early word2vec gave every word one fixed vector and could not tell them apart. In a large language model the vector changes with the context. After layer upon layer of processing, the two “apples” end up in different places.

## Sentences and documents become vectors too
A dedicated **embedding model** can turn a whole passage into one vector. That makes these possible:
- **Semantic search**: ask “how do I get my money back” and find the article called “Refund process”, although they hardly share a word.
- **Recommendations, removing duplicates, clustering**: just compare the distance between vectors.
- **RAG**: the star of chapter 6, which uses this to find material.

## Position information
Attention itself does not know about order, so the model must also be told where each token stands. This is **positional encoding**. The common choice today is **rotary position embedding (RoPE)**.
!! Vectors from different embedding models cannot be compared with each other. If you change the model, the vectors of all documents must be calculated again.`,
      lab: { k: 'embed', title: 'Map of words', ask: 'Click a word and see who is closest. Then try “vector arithmetic”. The coordinates were placed by hand in two dimensions as an illustration. A real model has hundreds or thousands.' },
      terms: [['Embedding', 'Representing tokens, sentences or pictures as vectors, so that similar meanings are close together.'], ['Semantic search', 'Searching by meaning instead of matching the exact words.'], ['Contextual vector', 'The same word has different vectors in different sentences.'], ['Positional encoding', 'Information that tells the model where each token stands in the order.']],
      q: [
        S('A user searches “my computer is so slow, what can I do”, and the system finds “Ways to improve performance”. What made this work?', ['Their semantic vectors are close', 'They contain exactly the same keywords', 'A random recommendation', 'The files have the same size'], 'The words hardly overlap, but the meaning is close.'),
        S('You change the embedding model of your vector store from A to B. What do you need to do?', ['Calculate the vectors of all documents again with B', 'Nothing, vectors are shared between all models', 'Only calculate vectors for documents added from now on', 'Scale the old vectors to the same length and mix them'], 'The two models use different coordinate systems, so comparing across them is meaningless.'),
        S('Where do the numbers in a word vector come from?', ['They are learned during training', 'Linguists fill them in one by one', 'They are calculated from the number of letters', 'They are generated at random and never change'], 'Training moves words from similar contexts to nearby positions.')
      ]
    },
    {
      t: 'Inside a Transformer', hook: 'When you read “it”, you naturally look back to find what “it” refers to. That is what attention does.',
      body: R`
## Self-attention: every word asks the others
Each token prepares three things:
- **Query**: what am I looking for?
- **Key**: what am I, and how can I be found?
- **Value**: once you find me, what information can you take?

Take the dot product of its own Query with the Keys of all tokens to get how related they are. Softmax turns these into weights that add up to 1, and the Values are mixed according to the weights.
~~~
Attention(Q, K, V) = softmax(Q · Kᵀ / √d) · V
~~~
Dividing by √d keeps the dot products from getting too large. Otherwise Softmax becomes too extreme and learning stalls.
> In a library you want to look up “Apple the company” (Query). You read the labels on the spines (Key), leaf longest through the most relevant books, and combine what they say (Value) into your notes.

## Multi-head: several viewpoints at once
In **multi-head attention** many sets of QKV work in parallel. One head follows grammar, another follows what words refer to, another the neighbouring words. In the end their results are joined.

## Causal mask: no peeking
When generating text, a word may only look at the words before it, and the later ones are hidden. Otherwise the model would see the answer during training.

## One Transformer layer
1. Multi-head self-attention: words exchange information.
2. Residual connection plus normalisation.
3. **Feed-forward network**: each position digests on its own. Much of the knowledge is believed to be stored here.
4. Another residual connection plus normalisation.

Some implementations put normalisation before each sublayer. Stack dozens or more than a hundred of these layers, add an output layer that scores every token in the vocabulary, and you have the skeleton of a large language model.

## Three variants

| Type | Character | Examples |
| Encoder only | Reads the full text in both directions, good at understanding | BERT |
| Decoder only | Sees only what came before, good at generating | GPT, Claude, Llama, Qwen, DeepSeek |
| Encoder plus decoder | Reads first, then writes, suits translation | T5, the original Transformer |`,
      lab: { k: 'attn', title: 'Click a word and see what it looks at', ask: 'The stronger the colour, the larger the weight. Compare “it” in the two sentences: the last word changes, and so does what “it” refers to (weights are illustrative).' },
      terms: [['Transformer', 'A network architecture built around self-attention, the foundation of large language models.'], ['Self-attention', 'A mechanism in which each position gathers information from the others according to how related they are.'], ['Query, Key, Value', 'The question, the matching label and the content in attention.'], ['Multi-head attention', 'Several sets of attention in parallel, finding relationships from different angles.'], ['Causal mask', 'Hiding later words during generation, so that only earlier text can be seen.'], ['Feed-forward network', 'The part of a Transformer layer that processes each position separately.']],
      q: [
        S('In attention, what decides “who to look at more”?', ['How well Query and Key match', 'The distance between two words: the closer, the larger the weight', 'The length of the Value vector: the longer, the larger the weight', 'How often the word appears in the training data'], 'The dot product of Q and K goes through Softmax to give the weights.'),
        S('Why does training a generative model use a causal mask?', ['To stop the model from peeking at the answers that follow', 'To halve the calculation and so halve the training cost', 'To hide personal information in sentences and protect privacy', 'To stop the model from remembering things too far back'], 'When predicting word 5, it may only use the first 4.'),
        S('What is the key advantage of the Transformer over the RNN?', ['It processes a whole sequence in parallel and links distant words directly', 'It needs no position information and knows the word order by itself', 'The calculation does not grow with length, so any article is equally fast', 'It has fewer parameters and can easily be trained on a phone'], 'The price: the cost of standard attention grows with the square of the length.')
      ]
    },
    {
      t: 'One token at a time', hook: 'Even the longest answer is guessed one token after another. You can adjust how daring it is.',
      body: R`
## Autoregressive generation
1. Read all the text so far.
2. Give every token in the vocabulary a probability.
3. Choose one by some rule.
4. Add it to the end and go back to step 1, until an “end” marker is chosen or the length limit is reached.

This is why answers appear as a **stream**, and why the model cannot go back and change words it has already written.

## How the next token is chosen
- **Greedy**: always take the most likely one. Stable, but repetitive and stiff.
- **Temperature**: adjusts how uneven the probabilities are. Near 0 it almost always picks first place. The higher it is, the more even and surprising the choice.
- **Top-k**: draw only from the top k.
- **Top-p (nucleus sampling)**: add up from the most likely down until you reach p (such as 0.9), and draw only from those. The number of candidates adapts automatically.

> Low temperature is like reciting the model answer. High temperature is like improvising after two drinks.

## How to set it
- Extracting information, sorting, writing code: low temperature.
- Brainstorming, writing stories: a bit higher.
- Even at temperature 0 it is **not guaranteed** to be identical every time, because parallel hardware introduces tiny differences.
!! Some newer models no longer accept parameters such as temperature or top-p, and offer something like “thinking effort” instead. Read the latest documentation of your model before you write code.

## In-context learning
The parameters do not change, yet the model can pick up a task from a few examples you give it. This is **in-context learning**. It is the basis of prompt engineering, which comes in chapter 5.`,
      lab: { k: 'sample', title: 'Adjust the temperature and draw a word', ask: 'The sentence is “The weather today is really”. Drag temperature and Top-p to see the probabilities change, then draw 20 times.' },
      terms: [['Autoregressive', 'Generating one token at a time, then using it as input to continue.'], ['Temperature', 'A parameter that controls how random the output is.'], ['Top-p', 'Sampling only from the candidates whose combined probability reaches p.'], ['Streaming output', 'Sending the answer while it is being generated, so the user does not wait for all of it.'], ['In-context learning', 'Learning a task just from examples in the prompt, without changing any parameters.']],
      q: [
        S('What happens to the output at a very low temperature?', ['It is more focused and almost always picks the most likely word', 'It is more accurate, because low temperature makes the model check facts', 'It is shorter, because low temperature reduces the length', 'It is more creative, because low temperature evens out the chances'], 'Temperature does not change what the model knows, only how it picks.'),
        S('What does Top-p = 0.9 mean?', ['Add up from the most likely to 90%, and draw only from those candidates', 'Keep only words with a probability above 90% and drop all others', 'There is a 90% chance of picking the most likely word each time', 'Keep the first 90% of the vocabulary and draw from it'], 'The long tail of unlikely words is cut off, which reduces absurd choices.'),
        O('Put the generation of one token in order', ['Read all the text so far', 'Calculate the probability of each candidate', 'Draw one by the rule', 'Add it to the end and continue'], 'This loop repeats hundreds or thousands of times.')
      ]
    },
    {
      t: 'How LLMs are made', hook: 'Read an enormous amount, learn to follow instructions, then learn good judgement. A chat model goes through three furnaces.',
      body: R`
## First furnace: pretraining
With massive text (web pages, books, code and so on) the model does one thing: predict the next token. It sounds simple, but guessing well requires grammar, common sense, logic and even some reasoning.
This step costs the most: thousands or tens of thousands of chips running for weeks or months. The product is a **foundation model**, which only knows how to continue text. Ask “What is the capital of France?” and it may go on with “What is the capital of Germany?”, because it thinks this is a test paper.

## Second furnace: instruction tuning (SFT)
Show it many pairs of “instruction and ideal answer”, and it learns to **answer** instead of continuing.

## Third furnace: preference alignment
There is more than one good answer. How does it learn which one people prefer?
- **RLHF**: people compare two answers and say which is better. A **reward model** is trained on that, and reinforcement learning makes the model aim for a high score.
- **DPO**: skips the reward model and trains directly on pairs of “better” and “worse”. Simpler.
- **RLAIF and constitutional methods**: write down a set of principles and let an AI judge by them, which reduces labelling by people.

## Reasoning models: think before answering
**Reasoning models**, popular since 2024, write out some thinking before they answer. They are trained with reinforcement learning on problems whose answers **can be verified** (maths, code), and only correct work is rewarded. The result: clearly better accuracy on hard problems. The price: slower and more expensive.
Spending more computing at answering time is called **test-time compute**.

## Distillation: a teacher and a student
Train a small model on the output of a large one, and it learns most of the skill at a much lower cost. This is **knowledge distillation**. Check first that the terms of service allow it.
!! Alignment makes a model more helpful and safer, but it does not remove hallucinations, and it can make the model eager to please. When you are wrong, it sometimes agrees with you.`,
      lab: { k: 'tabs', title: 'One question, answers from four stages', ask: 'Question: “A bat and a ball cost RM11 together. The bat costs RM10 more than the ball. How much is the ball?” The answers are examples written to show what is typical at each stage.', tabs: [
        ['Foundation model', '“A notebook and a pen cost RM8 together. The notebook costs RM6 more than the pen. How much is the pen? A cup and…”\n\nIt is continuing a test paper and has not answered you.'],
        ['After instruction tuning', '“The ball costs RM1.”\n\nIt answers now, but by gut feeling, and gets it wrong.'],
        ['After preference alignment', '“What a fun question! The ball is RM1 and the bat is RM10. Would you like another one?”\n\nFriendlier and better presented, but still wrong.'],
        ['Reasoning model', '(Thinking: let the ball be x, so the bat is x + 10. x + x + 10 = 11, so x = 0.5. Check: bat 10.5, total 11, difference 10. Correct.)\n\n“The ball costs RM0.50 and the bat costs RM10.50.”'] ] },
      terms: [['Pretraining', 'The stage where the model learns to predict the next token from massive text.'], ['SFT (instruction tuning)', 'Teaching a model to answer as asked, using pairs of “instruction and answer”.'], ['RLHF', 'A method that improves a model with reinforcement learning based on human preferences.'], ['DPO', 'Training directly on preference pairs, without a separate reward model.'], ['Reasoning model', 'A model that thinks at some length before it answers.'], ['Knowledge distillation', 'Training a small model on the output of a large one.'], ['Reward model', 'A model that has learned to score answers, used in reinforcement learning.']],
      q: [
        S('A foundation model fresh from pretraining is asked a question. What might it do?', ['Write more questions instead of answering', 'Politely say it is an assistant and ask how it can help', 'Refuse to answer, because it has not learned any knowledge yet', 'Search the web automatically and summarise the results'], 'It has learned to continue text, not yet to “answer”.'),
        S('What does “HF” in RLHF stand for?', ['Human feedback', 'High frequency', 'Hardware failure', 'Hyper framework'], 'Human Feedback: people compare which answer is better.'),
        S('Which tasks suit a reasoning model?', ['Multi-step maths, planning, complex code', 'Looking up live information such as the time or weather', 'Changing text to capitals, or returning a fixed greeting', 'Typing suggestions that must appear within milliseconds'], 'Using it for simple tasks is slow and wasteful.')
      ]
    },
    {
      t: 'Scale and savings', hook: 'Parameters, context window, quantisation, MoE: once you know these words you can read the spec sheet of any model.',
      body: R`
## Scaling laws
Research found that when model size, data and computing power grow together, the loss falls in a predictable way. These are the **scaling laws**. They gave people the confidence to invest huge sums. But data quality and training methods matter just as much, and small models keep getting stronger.

## Context window
The **context window** is the limit on how many tokens a model can see at once, including the system prompt, the chat history, your material and its own answer. Today it ranges from tens of thousands to over a million.
A large window does not mean every corner is remembered well. With very long material, what sits in the middle is more easily missed, and cost and waiting time go up.

## KV cache
When generating a new token, the Keys and Values of all earlier tokens need not be calculated again. Storing them is enough. This is the **KV cache**. It makes generation much faster but uses a lot of graphics memory. The **prompt caching** offered by many services builds on it: a beginning that stays the same is cheaper when reused.

## Mixture of experts (MoE)
Split one large model into many “experts” and call on only a few of them for each token. The total number of parameters is large, but few are used each time: strong and economical.
> A hospital has hundreds of doctors. For one visit you only see two or three departments.

## Quantisation
Parameters are normally stored as 16 bit decimals. Squeeze them to 8 or even 4 bits and the size shrinks by half to three quarters, usually with little loss of quality. This is the main reason personal computers can run open models.
~~~
weights ≈ number of parameters × bits per parameter ÷ 8
7 billion parameters at 4 bit: 7 billion × 0.5 bytes ≈ 3.5 GB
~~~

## Open weights and closed models

| | Open weights (many versions of Llama, Qwen, DeepSeek, Mistral) | Through an API (such as GPT, Claude, Gemini) |
| Data | Can stay entirely on your own machine | Sent to the provider, see the terms |
| Cost | You pay for hardware and upkeep | Pay for what you use |
| Ability | Catching up fast, many choices | Usually the leading edge |
| Customising | Deep fine-tuning possible | Limited to what the provider offers |
!! “Open weights” does not mean “use it however you like”. Read the licence before commercial use.`,
      lab: { k: 'mem', title: 'Can my computer run it?', ask: 'Choose the number of parameters and the bits per parameter to estimate how much memory you need.' },
      terms: [['Scaling laws', 'Performance improves in a predictable way as model, data and computing power grow.'], ['Context window', 'The most tokens a model can handle at once.'], ['KV cache', 'Storing Keys and Values already calculated, to speed up generating token by token.'], ['MoE (mixture of experts)', 'A structure that activates only some of its “expert” parameters each time.'], ['Quantisation', 'Storing parameters with fewer bits to reduce size and memory use.'], ['Open weights', 'The model parameters are public, so you can download and run them yourself.']],
      q: [
        S('What is the main benefit of an MoE model?', ['Many parameters in total, but only some are calculated each time', 'All experts calculate every time and then vote on the answer', 'Human experts review in the background, so it is more accurate', 'The large model is split up and stored on users’ computers'], 'It balances ability with running cost.'),
        S('A model with 7 billion parameters is quantised to 4 bits. About how much memory do the weights take?', ['3.5 GB', '28 GB', '70 GB', '0.4 GB'], '7 billion × 0.5 bytes = 3.5 billion bytes.'),
        S('You put a whole book of 500,000 tokens into a large window. What should you watch most?', ['Cost and waiting time go up, and details in the middle may be missed', 'The model remembers the book forever and will quote it to other people', 'The model gains parameters, so the next call needs more graphics memory', 'There is no cost at all, as long as it fits in the window'], 'That it fits does not mean you should put everything in. Chapter 5 covers context engineering.')
      ]
    },
    {
      t: 'Seeing and hearing', hook: 'Pictures, sound and video can all become tokens. Once they are tokens, the same methods work on them.',
      body: R`
## How a picture is read
1. Cut the picture into small squares (patches), for example 14×14 pixels each.
2. Turn each patch into a vector, a kind of “visual token”.
3. Line them up with the text tokens and send them to the model.

So pictures use tokens too, and they cost money. The higher the resolution, the more expensive.

## Matching pictures and text: CLIP
**CLIP** was trained on hundreds of millions of pairs of “picture and caption”. Vectors of matching pairs move closer and the others move apart. This is **contrastive learning**. It lets you search pictures with words and steer image generation with words.

## Sound
- **Speech recognition (ASR)**: speech to text, for example Whisper. The sound is first turned into a **spectrogram**, a chart of frequencies over time.
- **Speech synthesis (TTS)**: text to speech. A few seconds of a voice are enough to imitate it, which also brings a risk of fraud.
- **Real-time voice models**: they listen and speak directly, and keep tone and pauses.

## Video
Video is a stack of pictures plus time. The hard part is consistency: the same person must not be wearing different clothes a second later.

## What you can do with it
- Photograph an invoice and have the expense form filled in.
- Upload a screenshot of a web page and get code.
- Watch a camera feed and notice that someone has fallen.
- Operate a computer: look at the screen and decide where to click.

## Where it often goes wrong with pictures
- Counting many similar objects.
- Exact positions, angles and scale readings.
- Very small or blurred text.
!! When a model reads a screenshot of a table, always spot-check amounts and ID numbers. If you can get the original file, do not use a screenshot.`,
      lab: { k: 'patch', title: 'How many tokens is a picture', ask: 'Change the size of the picture and the patches and see how many pieces you get. Providers use different formulas. This only shows the principle.' },
      terms: [['Multimodal', 'Able to handle several kinds of input or output, such as text, images and sound.'], ['CLIP', 'A model trained by contrastive learning on picture and text pairs, so that both share one vector space.'], ['Contrastive learning', 'A training method that pulls matching samples together and pushes others apart.'], ['ASR and TTS', 'Speech recognition and speech synthesis.'], ['Patch', 'A small square cut from a picture. Each one matches a visual token.']],
      q: [
        S('Why does sending a large high-resolution picture cost more than a small one?', ['It is cut into more visual tokens', 'The model must first be retrained on this picture', 'A large picture needs a larger model to open it', 'Uploading takes longer, and you pay by the second'], 'Use high resolution only when you need the detail. Otherwise shrink it first.'),
        S('What is the training goal of CLIP?', ['To bring the vectors of matching pictures and text close together', 'To draw a picture pixel by pixel from a description', 'To choose one of a thousand labels for every picture', 'To compress pictures while keeping them sharp'], 'This is contrastive learning.'),
        M('When a multimodal model reads a screenshot, what should you check most carefully?', ['Amounts and long ID numbers', 'Very small text', 'The number of similar objects'], ['The general topic of the picture'], 'The general meaning is usually reliable. Precise numbers and counts are where mistakes happen.')
      ]
    }
  ]
}, 'en', 4);
