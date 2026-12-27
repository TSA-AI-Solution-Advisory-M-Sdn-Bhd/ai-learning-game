addWorld({
  name: 'Chapter 3: Deep Learning', sub: 'Layers of neurons that learn to see and hear',
  boss: {
    name: 'Black Box', say: '“I have millions of parameters. Can you explain what I am computing?”', win: 'You can now see through neural networks: neurons, backpropagation, convolution, recurrence, diffusion. The next chapter goes inside a large language model.',
    qs: [
      S('What happens if you remove every activation function from a neural network?', ['However many layers it has, it equals a single linear transformation', 'Training gets faster and more accurate, because one calculation is gone', 'All gradients become 0 and the parameters cannot update', 'The output can only be 0 or 1, never a decimal'], 'Stacking linear transformations gives another linear transformation. The non-linearity comes from activation functions.'),
      S('You want to spot surface defects on parts but have only 800 photos. What is the most sensible start?', ['Fine-tune a model already trained on a large set of pictures', 'Train a huge network from scratch, because more parameters need less data', 'Train on these 800 photos for thousands of epochs until the error is 0', 'Have a large language model write rules that describe each defect'], 'This is transfer learning: basic knowledge of edges and textures can be reused directly.'),
      M('Which statements are right?', ['Backpropagation calculates the gradient of every parameter', 'A kernel shares the same weights across the whole picture', 'A diffusion model recovers an image from noise step by step'], ['An RNN can process all the words of a sentence at once', 'The larger the learning rate, the better the training'], 'An RNN has to read one word at a time. That is exactly the problem the Transformer solves.')
    ]
  },
  levels: [
    {
      t: 'One neuron', hook: 'The smallest part of a neural network does only three things: multiply the inputs by weights, add them up, and pass the sum through a switch.',
      body: R`
## Taking it apart
~~~
z = w1 × x1 + w2 × x2 + b      weighted sum first
output = activation(z)         then a switch
~~~
- **Input x**: for example “how hungry am I” and “how close to home”.
- **Weight w**: how important each factor is. A negative number works against it.
- **Bias b**: how high the bar is.
- **Activation function**: decides how much signal comes out at the end.
> Should you go out to eat? How hungry you are matters a lot (large weight), rain works against it (negative weight), and you are lazy anyway (negative bias). If the total clears the bar, you go.

## Why we need activation functions
Multiplication and addition can only draw straight lines, while most patterns in real life are curved. Activation functions add the ability to “bend”. Stack enough layers and you can build shapes as complex as you like.

| Function | What it looks like | Where it is used |
| ReLU | Negatives become 0, positives stay | The usual default for hidden layers |
| Sigmoid | Squeezed between 0 and 1 | Outputting the probability of “yes” |
| Tanh | Squeezed between -1 and 1 | Early recurrent networks |
| Softmax | Turns a group of numbers into probabilities that add up to 1 | Output layer for many classes, choosing words in language models |
| GELU, SwiGLU | Smooth versions of ReLU | Common in large language models |

## What a single neuron cannot do
One neuron can only draw one straight line. With **XOR**, meaning “output 1 only when the two inputs differ”, no straight line can separate the points. In 1969 this limit was pointed out and it cooled the first wave of enthusiasm. The solution is simple: add another layer.`,
      lab: { k: 'neuron', title: 'Tune a neuron by hand', ask: 'Gold points must fall in the bright area and blue points in the dark area. Adjust the weights and the bias. Finish AND first, then try XOR and see why it cannot be done.' },
      terms: [['Neuron', 'A unit that adds up its weighted inputs and passes the sum through an activation function.'], ['Weight', 'How important each input is.'], ['Bias', 'A number that shifts the bar for firing.'], ['Activation function', 'A function that adds non-linearity to a network, such as ReLU.'], ['Softmax', 'Turns a group of scores into probabilities that add up to 1.']],
      q: [
        S('The input is ‹x = [2, 3]›, the weights are ‹[1, -1]›, the bias is 0 and the activation is ReLU. What is the output?', ['0', '-1', '5', '1'], '2×1 + 3×(-1) = -1, and ReLU turns negatives into 0.'),
        S('What turns the scores of 10 classes into probabilities that add up to 1?', ['Softmax', 'ReLU', 'Mean squared error', 'One-hot encoding'], 'Softmax usually sits in the last layer when there are many classes.'),
        S('Why can a single neuron not solve XOR?', ['It can only divide with one straight line', 'XOR outputs 0 sometimes and 1 at other times, so it has no pattern', 'Weights cannot be negative, so it cannot express “different”', 'There are only four training examples, which is too few to learn from'], 'Add a hidden layer and it can draw two lines, then combine them.')
      ]
    },
    {
      t: 'Backprop', hook: 'With millions of parameters, how do you know which way to move each one? Start from the result and trace responsibility back, layer by layer.',
      body: R`
## What a network looks like
The **input layer** receives the data, several **hidden layers** in the middle refine the information, and the **output layer** gives the answer. When there are many hidden layers, we call it “deep” learning.
Running the data from front to back is the **forward pass**. It gives a prediction, and comparing that with the correct answer gives the loss.

## Tracing responsibility back
**Backpropagation** uses the **chain rule** from calculus: the effect of one weight on the final error equals the effects of every stretch along the way multiplied together. It starts at the output layer, and earlier layers reuse what later layers have already worked out. So a single trip back gives all the gradients.
> A dish is too salty. First ask the chef how much salt went in, then the helper how salty the marinade was, then the buyer which soy sauce it was. Each takes their share of the blame and adjusts a little next time.

## One complete training run
~~~
for epoch in many epochs:
    for batch in training set:
        prediction = network(batch)        # forward pass
        loss = compare(prediction, answer)
        gradient = backpropagate(loss)
        parameters = parameters - learning rate × gradient
~~~
In real work, frameworks such as PyTorch do **automatic differentiation**, so you only write the forward part. But writing it once by hand clears up many questions, and that is what project 3 does.

## The trouble with many layers
- **Vanishing gradients**: multiply many numbers below 1 and almost nothing reaches the front, so the first layers cannot learn.
- **Exploding gradients**: multiply many numbers above 1 and the result becomes absurdly large.

Common remedies: activation functions such as ReLU, sensible starting values, normalisation layers, gradient clipping, and **residual connections**. A residual connection opens a direct lane for the signal, which makes networks with hundreds of layers trainable.`,
      lab: { k: 'nn', title: 'Watch a small network learn live', ask: 'This network really is training in your browser. Pick a pattern, click “Start training” and watch the boundary bend bit by bit. Cut the hidden neurons to 1 or 2, then try the spiral.' },
      more: 'Project 3: a neural network from scratch',
      terms: [['Forward pass', 'Data is computed from the input layer to the output layer to get a prediction.'], ['Backpropagation', 'Using the chain rule to calculate the gradient of every parameter from back to front.'], ['Hidden layer', 'A layer between the input layer and the output layer.'], ['Vanishing gradient', 'After being multiplied through many layers the gradient approaches 0, and the front layers cannot learn.'], ['Residual connection', 'A path that lets the input skip some layers and be added directly, which makes deep networks easy to train.'], ['Automatic differentiation', 'A framework feature that calculates gradients for you.']],
      q: [
        O('Put one training iteration in order', ['Forward pass to get a prediction', 'Calculate the loss', 'Backpropagation to get the gradients', 'The optimizer updates the parameters'], 'In project 3 you write these four steps yourself.'),
        S('Which mathematical tool does backpropagation rely on?', ['The chain rule', 'Pythagoras’ theorem', 'Permutations and combinations', 'Rounding'], 'The effects along the way are multiplied together, one stretch at a time.'),
        S('What problem do residual connections mainly help with?', ['Deep networks are hard to train', 'There is too little training data, so the model overfits', 'Pictures have different sizes and do not fit in one batch', 'When labels are wrong, the model learns the wrong thing'], 'The gradient can travel back to the front layers along the direct lane.')
      ]
    },
    {
      t: 'The craft of training', hook: 'With the same network, one person trains it well and another gets nowhere. The difference is often in these few knobs.',
      body: R`
## Parameters and hyperparameters
**Parameters** are learned automatically during training. **Hyperparameters** are set by you before training: learning rate, batch size, number of layers, width of each layer, number of epochs. Always look at the validation set when you tune them.

## Optimizers: different ways down the hill
- **SGD**: look at a small batch and take one step downhill. Simple, but it swings from side to side in a long, narrow valley.
- **Momentum**: carries speed, rolls over small dips and swings less.
- **Adam**: adjusts the step size for each parameter separately. It converges fast and is a common default. Large models often use an improved version, **AdamW**.

## The learning rate does not have to stay fixed
A common approach is to **warm up** first (rise from a very small value) and then come down slowly. Steady at the start, fine work at the end.

## Parts that make training more stable
- **Normalisation**: brings the values in each layer back into a suitable range. Image networks often use BatchNorm, and Transformers often use LayerNorm or RMSNorm.
- **Dropout**: switches off some neurons at random in training. In inference all of them are on.
- **Gradient clipping**: cuts the gradient when it is too large, so one step cannot fly off.

## Checklist when training does not move
1. Take just 10 items and see whether the network can memorise them completely. If not, the code probably has a bug.
2. Look at the loss curve: if it does not move, the learning rate may be too small; if it jumps around, it may be too large.
3. Check that inputs are standardised and that labels match the right items.
4. Change one knob at a time and write down the result.

## Transfer learning: standing on others’ shoulders
Training from scratch is expensive. It is more common to take a **pretrained** model and **fine-tune** it with a small amount of your own data.
!! The most common waste for beginners is tuning the learning rate before looking at the data. Half an hour looking at 100 items with your own eyes is often worth more than a whole day of tuning.`,
      lab: { k: 'optim', title: 'A race between three optimizers', ask: 'The same long, narrow valley and the same starting point. See how SGD, momentum and Adam each reach the centre.' },
      terms: [['Hyperparameter', 'An option set by people before training, such as the learning rate or the number of layers.'], ['Optimizer', 'A method of updating parameters from the gradient, such as SGD or Adam.'], ['Normalisation layer', 'A structure that keeps the values of each layer in a stable range.'], ['Dropout', 'Switching off some neurons at random during training to reduce overfitting.'], ['Transfer learning', 'Using the ability learned in one task for another task.'], ['Fine-tuning', 'Continuing to train a pretrained model with your own data.']],
      q: [
        S('Which of these is a hyperparameter?', ['The learning rate', 'The weight of a neuron after training', 'The value of the loss', 'One of the training samples'], 'Weights are learned. The learning rate is set by you.'),
        S('A network cannot even memorise 10 items. What should you suspect first?', ['A bug in the code or the data processing', 'Too little data, so collect tens of thousands more before starting', 'The model overfits, so add stronger regularisation', 'The task is too easy, so the network sees no need to learn'], 'Overfitting a tiny sample on purpose is the cheapest way to find bugs.'),
        S('What should happen to Dropout during inference?', ['Turn it off so that all neurons work', 'Keep the same rate as in training, or the results will not match', 'Set it to 100% for the fastest inference', 'Turn it on only when the input is a picture'], 'Forgetting to switch to inference mode is a very common bug.')
      ]
    },
    {
      t: 'Convolution: seeing', hook: 'A picture is a big grid of numbers. A convolutional network slides a small window across it, seeing edges first, then outlines, then objects.',
      body: R`
## A picture as the machine sees it
A 224×224 colour photo is 224 × 224 × 3 = 150,528 numbers. Each one is the brightness of a pixel in the red, green or blue channel.
If every pixel were connected to every neuron, the number of parameters would explode. And if the cat moved a little to the right, the network would no longer recognise it.

## The kernel: a small sliding window
A **kernel** is usually only 3×3. It slides over the picture one square at a time. At each place it multiplies the numbers in the window by its own weights and adds them up, which gives a new picture called a **feature map**.
- Some kernels respond to vertical lines and some to horizontal ones. Training learns the kernels it needs.
- One kernel scans the whole picture and **shares its weights**, so there are few parameters, and a cat is recognised on the left as well as on the right.
> Like moving a transparent card printed with a “vertical line” slowly over a photo. When it matches, a light comes on.

## Building up layer by layer
1. First layers: edges, colours, textures.
2. Middle layers: eyes, wheels, windows.
3. Last layers: whole faces, whole cars.

**Pooling** merges neighbouring squares, for example by keeping the largest value. The picture gets smaller and the field of view larger. Fully connected layers at the end output the class.

## Common vision tasks

| Task | What it answers | Example |
| Image classification | What is this | Cat or dog |
| Object detection | What is there, and where | YOLO drawing boxes around people and cars |
| Semantic segmentation | What does each pixel belong to | Cutting out a background, medical images |
| Face recognition | Who is this | Unlocking a phone |
| OCR | What does the text say | Scanning invoices |

Well-known networks are LeNet, AlexNet, VGG and ResNet. The **Vision Transformer (ViT)** is popular today too, but on small devices convolutional networks are still efficient.`,
      lab: { k: 'conv', title: 'Draw something and see what the kernel sees', ask: 'Draw a pattern in the squares under “Your pattern”, change the kernel, and see where the feature map lights up.' },
      terms: [['Pixels and channels', 'A pixel is the smallest square of an image. A colour picture has a red, a green and a blue channel.'], ['Kernel', 'A small window of weights that slides over a picture and detects one local pattern.'], ['Feature map', 'The result of a kernel scanning the whole picture.'], ['Pooling', 'An operation that merges neighbouring areas and shrinks the size.'], ['Object detection', 'Finding which objects are in a picture and where they are.'], ['ViT', 'A vision model that cuts a picture into small patches and processes them with a Transformer.']],
      q: [
        S('What is the biggest benefit of a kernel sharing its weights across the picture?', ['Few parameters, and objects are recognised wherever they are', 'The picture becomes sharper, with clearer edges and colours', 'No training data is needed, because kernels can be copied from a formula', 'Each position learns its own special way of detecting'], 'The same “vertical line detector” works everywhere.'),
        S('You want to know where each car is in a picture. Which task do you choose?', ['Object detection', 'Image classification', 'Clustering', 'House price regression'], 'Classification only tells you “there is a car”. Detection gives you the boxes.'),
        O('What does a convolutional network usually learn, from the first layers to the last?', ['Edges and colours', 'Textures and simple shapes', 'Parts such as eyes and wheels', 'Whole faces and whole cars'], 'From simple to complex, combined layer by layer.')
      ]
    },
    {
      t: 'RNN to attention', hook: 'A sentence has an order. Early networks read one word at a time, and by the end they had forgotten the beginning.',
      body: R`
## Sequence data
Text, speech, share prices and heart traces all have an order. An ordinary network does not know about order: “dog bites man” and “man bites dog” look much the same to it.

## RNN: reading on with a memory
A **recurrent neural network (RNN)** updates a **hidden state** after every word and carries it to the next step. The hidden state is like a small note in your pocket that records what has been read so far.

It has two weaknesses:
- **Forgetful**: the note is small and is rewritten at every step, so information from the start of a long sentence soon fades.
- **Slow**: each word must wait for the one before it, so the GPU cannot work in parallel.

## LSTM and GRU: adding switches
An **LSTM** adds “gates”: the forget gate decides what to drop, the input gate what to remember, and the output gate what to use now. The **GRU** is a simpler version. They clearly reduce forgetting, but they are still slow.

## Encoder and decoder
For translation, an **encoder** reads the whole original and squeezes it into one vector. A **decoder** then writes the translation from that vector. The problem: however long the original is, it has to fit into the same single vector.

## Attention: looking back at the original
In 2014 researchers let the decoder look back at every position of the original each time it writes a word, and decide where to focus. This is the **attention mechanism**.
> Before, you read the whole article, closed the book and translated from memory. Now the book lies open next to you, and you look at the sentence you are translating.

The Transformer of 2017 went further: if attention works so well, drop the recurrence and use only attention. All words are processed at once and training became dramatically faster. That is where the age of large language models began.`,
      lab: { k: 'memory', title: 'See how memory fades', ask: 'The first word of the sentence is the key information. Drag the sentence length and compare how much RNN, LSTM and attention still remember at the end (a simplified model).' },
      terms: [['Sequence data', 'Data with an order, such as text and speech.'], ['RNN', 'A network that reads a sequence step by step and updates a hidden state.'], ['LSTM', 'A recurrent network that uses gates to control remembering and forgetting.'], ['Encoder and decoder', 'The first compresses the input into a representation, and the second generates the output from it.'], ['Attention mechanism', 'When handling each position, it decides dynamically which other positions to focus on.']],
      q: [
        S('What is the basic reason RNNs are slow to train?', ['They must compute step by step in order, which is hard to parallelise', 'They have far more parameters than a Transformer, so each update takes long', 'People first have to mark the grammar of every sentence', 'They can only run on a CPU, not on a GPU'], 'A Transformer processes all words at once, so it is much faster.'),
        S('What do the “gates” in an LSTM do?', ['Control what to remember, what to forget and what to output', 'Decide whether a sentence is used for training, to filter dirty data', 'Cut long sentences into pieces for different GPUs', 'Check whether a user is allowed to use the model'], 'How far each gate opens is learned too.'),
        S('Which bottleneck of early translation models did attention remove?', ['The whole sentence was squeezed into one vector of fixed size', 'Two languages have dictionaries of different sizes, so words do not match one to one', 'A translation could only be written from the last word backwards', 'The training data had no punctuation, so sentences could not be separated'], 'With attention, each word can refer directly to any position in the original.')
      ]
    },
    {
      t: 'Models that create', hook: 'AI drawing is not cutting and pasting. A diffusion model learns how to turn a cloud of noise into a picture, step by step.',
      body: R`
## Three generations of methods
- **VAE (variational autoencoder)**: compresses a picture into a small space, then restores it. Pick any point in that space and you can restore a new picture. Stable, but rather blurry.
- **GAN (generative adversarial network)**: a **generator** makes fakes and a **discriminator** catches them. They compete, and the fakes become more and more real. Sharp pictures, but training is hard to keep stable.
- **Diffusion model**: one of the main methods for generating images and video today.

## How a diffusion model learns
1. **Add noise**: take a real picture and sprinkle noise on it step by step until only static is left. Nothing has to be learned here.
2. **Learn to remove noise**: the network looks at the noisy picture and guesses which noise was added.
3. **Generate**: start from random static and repeat “guess the noise, remove a little”. After a few dozen steps a brand new picture appears.
> A sculptor looks at a block of stone and says: “The statue is already in there. I only take away what is too much.”

## How words steer the picture
In training, pictures are paired with their descriptions, so the network can use the text vector while removing noise. To follow the description more closely, raise the **guidance scale (CFG)**. Too high and the picture becomes stiff and distorted.
**Latent diffusion** compresses the picture first, removes noise in the small space and then enlarges it again, which saves a lot of computing.

## Settings you will meet

| Setting | What it does |
| Steps | How many times noise is removed. Too few is rough, too many wastes time |
| Seed | The random starting point. With the same seed and settings you can largely reproduce a result |
| Guidance scale | How closely it follows the description |
| Negative prompt | What you do not want to see |

Another road is **autoregressive** generation: cut the image into tokens and generate it piece by piece, like writing. Many multimodal models use this or a mix. Sound and video generation follow broadly similar ideas.
!! Generated pictures can violate someone’s likeness, a trademark or copyright, and can be used to spread lies. Chapter 8 covers this.`,
      lab: { k: 'diffuse', title: 'From static to a picture', ask: 'Drag the slider to see noise being added and removed. This shows the principle. A real model has to guess the noise itself.' },
      terms: [['Diffusion model', 'A model that learns to remove noise step by step and generates content from random noise.'], ['GAN', 'A generation method in which a generator and a discriminator compete.'], ['VAE', 'A generative model that compresses data into a latent space and restores it.'], ['Latent space', 'The internal space of compressed representations.'], ['Random seed', 'The number that decides the random starting point, used to reproduce results.'], ['Guidance scale', 'Controls how closely the result follows the text description.']],
      q: [
        O('Put the steps of generating a picture with a diffusion model in order', ['Take some random noise', 'The network estimates the noise in it', 'Remove part of the noise', 'Repeat for many steps', 'Get a clear image'], 'The text description guides every step of noise removal.'),
        S('What is the discriminator in a GAN responsible for?', ['Telling real pictures from those made by the generator', 'Adding a watermark to generated pictures so they can be traced', 'Compressing pictures into small ones in latent space', 'Telling the generator what to draw from the text description'], 'The two compete, which pushes the generator to make better and better fakes.'),
        S('You want almost the same picture again from the same description. What must stay fixed?', ['The random seed and the other settings', 'The same prompt is enough', 'The file format and file name of the picture', 'The same computer and the same monitor'], 'A different seed means different starting noise.')
      ]
    }
  ]
}, 'en', 3);
