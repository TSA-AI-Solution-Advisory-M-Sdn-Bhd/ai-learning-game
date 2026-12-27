addWorld({
  name: 'Chapter 1: Meet AI', sub: 'What it is, where it came from, what it can do',
  boss: {
    name: 'Hype', say: '“I know everything and I am never wrong. Believe me?”', win: 'You can now explain what AI is, where it came from and what it can do. Next, see how a machine actually “learns”.',
    qs: [
      S('Your boss says: “We work out monthly bonuses with an Excel formula. That is AI.” What is the most accurate reply?', ['People wrote those rules by hand. Nothing is learned from data, so it is generally not machine learning', 'Yes, any program that calculates a result without manual work can be called machine learning', 'No, only programs that chat or draw count as AI, and nothing else does', 'Yes, because the spreadsheet stores data, and using data is machine learning'], 'To tell whether it is machine learning, ask whether people wrote the pattern in or the program learned it from data.'),
      S('Which sentence describes how these ideas fit inside each other?', ['Deep learning is a kind of machine learning, and machine learning is one way of doing AI', 'Machine learning is a kind of deep learning, and deep learning is a kind of generative AI', 'AI and machine learning are two unrelated fields that often appear together', 'Generative AI covers all of AI, and the other names are out of date'], 'From large to small: AI ⊃ machine learning ⊃ deep learning. Most generative AI today is built on deep learning.'),
      M('Which tasks are good candidates for machine learning?', ['Finding cracked parts among tens of thousands of photos', 'Predicting next week’s sales from past orders', 'Recognising what was said in a recording'], ['Converting Celsius to Fahrenheit', 'Calculating tax at a fixed rate'], 'When the rules are clear and the formula is fixed, plain code is more accurate and cheaper. Machine learning is for cases where the rules are hard to state but examples are plentiful.')
    ]
  },
  levels: [
    {
      t: 'What is AI', hook: 'There is no magic in AI. It is a kind of program that does things which used to need human judgement.',
      body: R`
## Two ways to write a program
In a traditional program, people write the rules. To catch spam messages you might write: “If the word ‘prize’ appears, it is spam.” The scammer changes it to “pr*ze”, the rule stops working, and you have to keep patching.
The other way is to give the machine thousands of messages already labelled “spam” or “normal” and let it find the pattern itself. This is **machine learning**, and it is how nearly all AI works today.

| | Rules by people | Machine learning |
| Who finds the pattern | The programmer | An algorithm, from data |
| What it needs | Clear logic | Enough good examples |
| Good at | Tax, sorting, checking a balance | Seeing, hearing, understanding text, predicting |
| When it goes wrong | You can point to the line | You often change the data or train again |

> When you teach a child about cats, you do not recite “a cat has four legs and two pointed ears…”. You point at many cats and say “that is a cat”. After enough of them, the child recognises cats they have never seen.

## Three things hold AI up
- **Data**: the study material. If the material is biased, what is learned is biased too.
- **Algorithms and models**: the method for drawing patterns from the material, and the result. A model is essentially a huge pile of numbers called **parameters**.
- **Computing power**: hardware that can do enormous amounts of calculation, mainly chips such as GPUs.

## Training and inference are different things
**Training** is the learning process. It is usually expensive and slow, done once and used for a long time. **Inference** is using the trained model to answer new questions. Every time you talk to a chatbot, it is doing inference. Most models have fixed parameters after training, so they do not get smarter just because you chatted once.
!! “It talked to me today and now it remembers me.” Usually the product saved some notes and shows them to the model next time. The model’s parameters did not change.`,
      lab: { k: 'rule', title: 'You against the machine: whose rule is better', ask: 'Each dot is a fruit, and the horizontal axis is its weight. Drag the line to separate oranges from pomelos. Then let the machine find the line from the data.' },
      terms: [['Artificial intelligence (AI)', 'The general name for technology that lets machines do tasks which usually need human intelligence.'], ['Machine learning', 'Instead of writing the rules, you let a program learn the patterns from data.'], ['Model', 'What learning produces: a function with many parameters that turns an input into an output.'], ['Parameters', 'The adjustable numbers inside a model. Training means adjusting them.'], ['Training and inference', 'Training learns the patterns. Inference applies them to new input.']],
      q: [
        S('What is the most basic difference between machine learning and traditional programming?', ['An algorithm learns the patterns from data, instead of people writing them one by one', 'Machine learning needs no code at all, you only put data into the computer', 'Machine learning is always faster, more accurate and cheaper than traditional programming', 'Traditional programs can only handle numbers, and only machine learning can handle text'], 'Machine learning still needs code and still makes mistakes. The difference is where the patterns come from.'),
        S('You chat with a chatbot for an hour. What happens to its parameters?', ['Usually nothing, because the whole hour was inference', 'They update with every sentence, so it understands you better and better', 'The longer you chat, the more parameters it has', 'They are reset to zero each time you close the window'], 'Everyday chatting is inference. Parameters only change during training.'),
        M('Which three things hold up modern AI?', ['Data', 'Algorithms and models', 'Computing power'], ['The look of a robot', 'A colourful interface'], 'You need all three. Looks and interfaces are only packaging.')
      ]
    },
    {
      t: 'A short history', hook: 'In more than seventy years AI has been through two winters. If you know why it went cold and why it warmed up again, hype will not carry you away so easily.',
      body: R`
## Four stages
1. **Beginnings (1950s)**: in 1950 Turing asked “Can machines think?” and designed what we now call the Turing test. The Dartmouth workshop in 1956 put the name “artificial intelligence” to use. In 1958 came the perceptron, the ancestor of neural networks.
2. **The age of rules (1960s to 1980s)**: people wrote expert knowledge as rules and built **expert systems**. They worked in narrow areas, but the rules piled up until nobody could maintain them. Hopes were dashed and the money left. Those were the two “AI winters”.
3. **The age of machine learning (1990 to 2010)**: attention turned to statistics and data. In 1997 Deep Blue beat the world chess champion, mainly through search and hand-designed evaluation, not learning. Spam filters and recommendation systems entered daily life.
4. **The age of deep learning (2012 to now)**: in 2012 AlexNet won an image recognition contest by a wide margin, proving that “deep networks + big data + GPUs” works. In 2016 AlphaGo beat Lee Sedol. In 2017 the paper Attention Is All You Need introduced the **Transformer**. GPT-3 showed the power of scale in 2020, and ChatGPT brought it to the public at the end of 2022. Since then the focus has been on models that reason and agents that get things done.

## Why did it take until 2012
The idea of neural networks is old, and backpropagation was already popularised in 1986. Two things were missing: the mass of data the internet brought, and the cheap computing power GPUs brought. Once all three were in place, the old idea showed its strength.
> The seed had been there for a long time. The soil and rain only arrived around 2012.

## What history teaches
- A good demo does not mean it is reliable every day.
- Progress often comes from more data and computing power, not only from cleverer hand-written rules.
- Every wave of excitement overestimates the short term. To judge a technology, see whether it does your task well, again and again.`,
      lab: { k: 'tabs', title: 'Timeline: open each turning point', ask: 'For each one, look at a single thing: which problem of the previous stage did it solve?', tabs: [
        ['1950', 'Turing proposes the imitation game.\nIt replaces the vague question “can a machine think?” with one you can test: “can people tell the difference?”'],
        ['1956', 'The Dartmouth workshop.\nResearchers meet under the name “artificial intelligence” for the first time and are optimistic about quick progress.'],
        ['1980s', 'Expert systems rise and fall.\nThe experience of doctors and engineers becomes thousands of rules. The problem: rules contradict each other, and nothing works in a situation nobody wrote down.'],
        ['1997', 'Deep Blue beats Kasparov.\nOn a board with closed rules, massive search can beat people. The problem: give it another task and it can do nothing.'],
        ['2012', 'AlexNet wins.\nNobody designs features such as “ears” or “wheels” by hand. The network learns them from pictures.'],
        ['2017', 'The Transformer appears.\nIt looks at every word of a sentence at once, and training can run massively in parallel. This paves the way for large language models.'],
        ['2022', 'ChatGPT is released.\nSimilar technology already existed. The key was extra training to follow instructions and hold a conversation, so ordinary people could use it directly for the first time.'],
        ['Since 2024', 'Reasoning models and agents.\nModels take time to think before they answer, and call tools to complete tasks with many steps.'] ] },
      terms: [['Turing test', 'If people in a conversation cannot tell whether they are talking to a machine or a person, the machine passes.'], ['Expert system', 'Early AI that wrote expert knowledge as many “if… then…” rules.'], ['AI winter', 'A period when hopes were dashed and funding and interest dropped sharply.'], ['AlexNet', 'The deep network that won the 2012 image recognition contest by a wide margin, often seen as the start of the deep learning boom.']],
      q: [
        O('Put these events in order of time', ['Turing proposes the imitation game', 'The Dartmouth workshop names “artificial intelligence”', 'Deep Blue beats the world chess champion', 'AlexNet wins the image recognition contest', 'The Transformer paper is published', 'ChatGPT is released'], '1950, 1956, 1997, 2012, 2017, 2022.'),
        S('Neural networks were proposed long ago. Why did they only take off around 2012?', ['Only then was there enough data and GPU computing power', 'The mathematics of neural networks was only proven correct in 2012', 'No researcher had thought of using many layers before', 'The first computer able to run programs only appeared in 2012'], 'The results came once the idea, the data and the computing power were all there.'),
        S('What was the main reason expert systems declined?', ['The rules kept growing, became hard to maintain, and could not handle situations nobody wrote down', 'They needed too much training data, which the internet of that time did not have', 'Their answers were random and different every time, so nobody dared to use them', 'They could only process pictures, not text or numbers'], 'The ceiling of hand-written rules is exactly what machine learning set out to break.')
      ]
    },
    {
      t: 'How the ideas fit', hook: 'AI, machine learning, deep learning, generative AI, large models: the news mixes them up. In fact they are circles inside circles.',
      body: R`
## From the outside in
- **Artificial intelligence**: the largest circle. It includes chess programs with hand-written rules as well as models that chat.
- **Machine learning**: the part of AI that “learns patterns from data”.
- **Deep learning**: machine learning that uses **neural networks with many layers**.
- **Generative AI**: models that produce new content (text, pictures, sound, video, code). Nearly all mainstream generative models today are deep learning.
- **Large language models (LLMs)**: large deep learning models that process and generate text, the most common kind of generative AI.

> Think of “vehicles ⊃ cars ⊃ electric cars”. Saying “an electric car is a vehicle” is right. Saying “a vehicle is an electric car” is wrong.

## Discriminative and generative
A **discriminative** model makes a judgement: is this email spam? Is there a problem in this scan? The output is usually a category or a number. A **generative** model creates: it writes an email or draws a picture.
Both matter. Much of the AI that earns money in companies is discriminative, such as fraud control, recommendations, quality inspection and sales forecasts.

## A few more common words
- **AGI (artificial general intelligence)**: an imagined AI that reaches human level in all kinds of tasks. There is no agreed definition and no agreed date.
- **Foundation model**: a large general model trained on massive data that can be used for many tasks.
- **Agent**: a system that decides its own steps, calls tools and finishes the job, usually with a large language model at its core.
!! Do not let buzzwords choose your solution. To predict next week’s sales, a traditional model of a few dozen KB is often more accurate, faster and cheaper than a large language model.`,
      lab: { k: 'sorter', title: 'Put it in the innermost circle', ask: 'Put each example in the smallest circle it belongs to.', bins: ['AI with hand-written rules', 'Machine learning (not deep)', 'Deep learning (makes a judgement)', 'Generative AI'], items: [['A medical Q&A system whose every rule was written by people', 0, 'The rules are all written by people. It is AI, but not machine learning.'], ['A decision tree that predicts whether customers will cancel', 1, 'It learns from data but uses no neural network.'], ['A network with many layers that decides whether a photo contains a cat', 2, 'It uses deep learning, and the output is a judgement.'], ['Drawing a poster from a text description', 3, 'It produces a new picture.'], ['A tic-tac-toe program that follows a fixed strategy', 0, 'People wrote the strategy.'], ['A large language model writing a poem', 3, 'It produces new text.'], ['Estimating house prices with linear regression', 1, 'A classic machine learning method.'], ['Unlocking a phone with your face', 2, 'A deep network usually extracts the features of a face, then decides whether it is you.']] },
      terms: [['Deep learning', 'Machine learning that uses neural networks with many layers.'], ['Generative AI', 'AI that can produce new text, pictures, sound, video or code.'], ['Discriminative model', 'A model that classifies or predicts something about its input.'], ['Large language model (LLM)', 'A large neural network trained on massive amounts of text that can understand and generate language.'], ['Foundation model', 'A large general model that can be adapted to many tasks.'], ['AGI', 'An imagined AI with human-level ability in everything. There is no agreed definition yet.']],
      q: [
        O('Order these from the widest to the narrowest', ['Artificial intelligence', 'Machine learning', 'Deep learning', 'Large language models'], 'Each sits inside the one before, and the further in, the more specific.'),
        S('A bank decides whether a card payment is fraud. Which kind is this?', ['Discriminative: it outputs a judgement', 'Generative: it creates new content', 'Neither, AI cannot be used for this', 'AGI'], 'It outputs “yes” or “no”, and a probability.'),
        S('Which statement about generative AI is right?', ['It is one part of AI, and much useful AI is not generative', 'It has replaced every other kind of AI, such as recommendation, prediction and recognition', 'It needs no training data, because it creates all the content itself', 'It can only generate text, and pictures and sound need other technology'], 'Recommendation, fraud control, forecasting and quality inspection are mostly discriminative.')
      ]
    },
    {
      t: 'Strengths and limits', hook: 'The first step in using AI well is knowing what you can safely hand over and what you must keep an eye on.',
      body: R`
## What it is good at
- Finding patterns in many examples: recognising pictures, dictation, translation, recommendations, spotting anomalies.
- Working with language: summarising, rewriting, sorting, answering questions, first drafts of code.
- Repeating the same judgement without getting tired.

## What it is not good at
- **Guaranteeing facts**. A language model continues with whatever “looks plausible”. It can be fluent and wrong. This is called a **hallucination**.
- **Knowing what happened after training**. A model has a knowledge cutoff date, unless you give it material or let it go online.
- **Giving the same answer every time**. Ask the same question twice and the wording may differ.
- **Taking responsibility**. When something goes wrong, the people and organisations using it are responsible.

## A practical way to decide
For any task, ask three questions:
1. **What happens if it is wrong?** A mistake in a draft notice is easily fixed. A mistake in a drug dose can kill.
2. **Can you check quickly whether it is right?** Code can be tested, and someone who knows the language can read a translation. Things you cannot check are the most dangerous.
3. **Is there a simpler way?** If one formula solves it, do not call in a model.

| Cost of a mistake | Easy to check | Hard to check |
| Low | Use it freely | Fine, with spot checks |
| High | Use it, but a person must review | Do not let AI decide alone |

> Treat AI as an intern who has read an enormous amount and works very fast, but now and then says something wrong with a straight face. You give it work, and you also check the results.
!! A confident tone does not mean the content is right. How sure the model sounds and whether it is correct are not necessarily related.`,
      lab: { k: 'sorter', title: 'How should AI take this on', ask: 'Choose a way of using AI for each task, based on the cost of a mistake and how hard it is to check.', bins: ['Use it freely', 'Use it, but a person must review', 'Do not let AI decide alone', 'No AI needed'], items: [['Think of ten games for a party with friends', 0, 'A bad idea costs nothing. Just pick another one.'], ['Draft a contract that will be signed', 1, 'A draft saves time, but someone who knows the law must read every clause.'], ['Decide whether a patient should have surgery', 2, 'The stakes are extremely high. AI can inform at most; the decision belongs to the doctor and the patient.'], ['Add up 200 numbers', 3, 'A calculator or spreadsheet is fast and exact.'], ['Summarise a recording of an internal meeting', 0, 'Go ahead. For important decisions, listen to the recording again.'], ['Generate payment code that will go live', 1, 'It must be tested and reviewed.'], ['Automatically reject loan applications', 2, 'This affects other people’s rights. A person must be able to step in, explain it and hear appeals.']] },
      terms: [['Hallucination', 'The model generates content that is fluent but not true.'], ['Knowledge cutoff', 'The point in time where the training data ends. The model itself knows nothing after it.'], ['Human in the loop', 'A person reviews or approves at key points.']],
      q: [
        S('A language model quotes a law you have never heard of, complete with its number. What is the best thing to do?', ['Check the original text at an official source', 'It has a number, so it must be real', 'Ask again, and trust it if both answers match', 'Put it straight into the contract'], 'A model can make up a law in perfect format. Repeating it does not verify it.'),
        S('Why might a model give two different answers to the same question?', ['Generation usually includes random sampling', 'It retrained itself on your question between the two attempts', 'It remembers answering before, so it changes the wording on purpose', 'When the server is busy it skips part of the calculation'], 'The model gives a probability distribution and draws from it. Chapter 4 explains this in detail.'),
        M('When should a person review the result?', ['A mistake would be costly', 'It affects other people’s rights', 'It will be officially published'], ['You want some ideas for your own trip'], 'The higher the cost and the wider the effect, the less you can skip the review.')
      ]
    },
    {
      t: 'Maths you need', hook: 'You do not have to solve exercises. Four intuitions are enough: vectors, matrices, probability and derivatives. Every later level uses them.',
      body: R`
## Vectors: a row of numbers
A machine only knows numbers, so everything has to become numbers first. A house can be written as ‹[area 89, rooms 3, floor 12]›. That is a **vector**. Think of it as a point in space, or an arrow. Then “are these two things alike?” becomes “do these two arrows point the same way?”
The **dot product** multiplies two vectors position by position and adds up the results. The more they point the same way, the larger it is. Take away the effect of length and you get **cosine similarity**, from -1 (opposite) to 1 (same direction). Search, recommendations and attention in large models all rest on this.

## Matrices: many numbers at once
A **matrix** is a table of numbers. Multiplying a matrix by a vector transforms the vector: it rotates, stretches or mixes it. One layer of a neural network is mainly one matrix multiplication. GPUs matter because they do enormous numbers of multiplications and additions at the same time.

## Probability: scoring uncertainty
A model rarely says “it is definitely”. It says “92% cat”. At every step a language model gives each candidate word a probability.
**Conditional probability** asks: given that we know A, how likely is B? After “The weather today is very”, the word “nice” is far more likely than “table”.

## Derivatives: which way makes things better
A **derivative** tells you whether the result goes up or down when you turn a knob a tiny bit, and by how much. With many knobs, line up the derivative of each one and you have the **gradient**. Training a model means looking at the gradient again and again, and turning each knob a little in the direction that makes the error smaller.
> Walking down a hill blindfolded: feel with your foot which side is lower, take a small step that way, then feel again.

With these four you can follow every level from here on.`,
      lab: { k: 'vec', title: 'Drag the arrows and watch the similarity', ask: 'Drag the tips of the two arrows. Notice that cosine similarity stays the same when only the length changes.' },
      terms: [['Vector', 'An ordered row of numbers, which you can see as a point or an arrow in space.'], ['Matrix', 'A table of numbers. Multiplying it by a vector transforms the vector.'], ['Dot product', 'Multiply two vectors position by position and add the results. It measures whether they point the same way.'], ['Cosine similarity', 'How alike two vectors are in direction, ignoring length. It runs from -1 to 1.'], ['Gradient', 'The derivatives of all parameters lined up. It points where the error rises fastest.']],
      q: [
        S('The cosine similarity of two vectors is close to 1. What does that tell you?', ['They point in almost the same direction', 'They must have the same length', 'They are at right angles', 'One of them is the zero vector'], 'At right angles it is 0, and opposite it is -1. Length does not affect cosine similarity.'),
        S('Work out the dot product of the vectors ‹[1, 2, 3]› and ‹[2, 0, 1]›', ['5', '6', '9', '3'], '1×2 + 2×0 + 3×1 = 5.'),
        S('What does the gradient tell us during training?', ['How the error changes when each parameter is moved one way or the other', 'How many training examples are wrong and need relabelling by hand', 'The highest accuracy the model can finally reach', 'How many more epochs are needed before training ends'], 'Move the parameters against the gradient and the error goes down.')
      ]
    }
  ]
}, 'en', 1);
