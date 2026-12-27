addWorld({
  name: 'Chapter 2: Machine Learning', sub: 'How machines learn patterns from data',
  boss: {
    name: 'Overfit', say: '“I get full marks on every practice question. A new one? Not my problem.”', win: 'You now know the whole routine of machine learning: prepare data, choose a method, lower the loss, prevent overfitting, pick a metric. Next come neural networks.',
    qs: [
      S('A model is 99% accurate on the training set but only 62% on the test set. What is most likely?', ['Overfitting: it memorised the training data', 'Underfitting: the model is too simple to learn the pattern', 'The learning rate is too small: training is not finished yet', 'The test set is too large: more questions naturally mean lower scores'], 'A high training score with a low test score is the classic sign of overfitting.'),
      S('10 people out of 1000 are ill. The model tells everyone “not ill” and is 99% accurate. What is wrong?', ['The data is very imbalanced, and accuracy hides a recall of 0', 'Nothing, 99% accuracy is already better than most doctors', 'The model is overfitting, so train it for fewer epochs', 'The threshold is too low and should be raised'], 'It did not find a single patient. With imbalanced data, look at recall and precision.'),
      O('Put the usual steps of a machine learning project in order', ['Decide what to predict', 'Collect and clean the data', 'Split into training, validation and test sets', 'Train, and adjust using the validation set', 'Do the final evaluation on the test set', 'Launch and keep monitoring'], 'The test set is saved for the end and used only for the final evaluation.')
    ]
  },
  levels: [
    {
      t: 'Data is the textbook', hook: 'Data sets the ceiling for a model. In this level you learn to prepare the textbook, and why one exam paper must stay hidden.',
      body: R`
## Samples, features, labels
You want to predict house prices and have a table. Each row is a house, called a **sample**. Area, floor and location are **features**, the input. The sale price is the **label**, the answer the model should learn to predict.

| Area | Rooms | To the station (m) | Price (thousand) |
| 89 | 3 | 400 | 520 |
| 60 | 2 | 1200 | 310 |

## Cleaning: dirty data makes poor students
- **Missing values**: some houses have no floor filled in. You can use the average, mark it as “unknown”, or delete the row.
- **Outliers**: an area of 8900 is probably a missing decimal point.
- **Duplicates**: the same house was entered twice.
- **Different scales**: areas are in the tens and distances in the thousands. Large numbers pull many algorithms off course, so we often use **standardisation** to bring the columns into a similar range.
- **Categories to numbers**: “faces south” and “faces north” must be encoded. **One-hot encoding** is common: one column per category, 1 for yes and 0 for no.

## Why split into three
- **Training set** (often 70% to 80%): the textbook and exercises.
- **Validation set** (10% to 15%): the mock exam, used to compare approaches and adjust settings.
- **Test set** (10% to 15%): the real exam, locked away and used only once at the end.
> If the exam has exactly the same questions as the exercises, full marks do not prove that anything was learned.

With little data you can use **cross-validation**: cut the data into 5 parts, let each part take a turn as the exam, and average the 5 scores.
!! **Data leakage** is the most hidden mistake: training includes “information you should not know at exam time”. For example, you predict whether a patient will be admitted, but one feature is “ward number”. When a score is absurdly high, suspect leakage first. If data has a time order, use the past to predict the future and do not shuffle it.`,
      lab: { k: 'sorter', title: 'Check this table', ask: 'The task is to predict “will this customer cancel next month?” What should happen to each column?', bins: ['Use as a feature', 'Use as the label', 'Leakage, delete it', 'Useless, delete it'], items: [['Logins in the last 30 days', 0, 'Known at prediction time, and probably related.'], ['Cancelled next month or not', 1, 'This is the answer you want to predict.'], ['Reason for cancelling', 2, 'Filled in only after cancelling, so you cannot know it when predicting.'], ['Customer ID', 3, 'Just a random number, which the model might memorise.'], ['Type of plan', 0, 'Usable once it is encoded.'], ['Date the refund was processed', 2, 'Only customers who cancelled have one, so it gives the answer away.'], ['Contacts with support', 0, 'Many complaints often mean a customer is about to leave.']] },
      terms: [['Feature', 'Input information that describes a sample.'], ['Label', 'The correct answer you want the model to predict.'], ['Training, validation and test sets', 'Data used for learning, for adjusting the approach, and for the final evaluation.'], ['Cross-validation', 'Parts of the data take turns as the exam, and the scores are averaged.'], ['Data leakage', 'Training used information that you could not know when making a real prediction.'], ['Standardisation', 'Scaling features of different sizes into a similar range.'], ['One-hot encoding', 'Representing a category with several columns of 0 and 1.']],
      q: [
        S('Why should you not adjust the model against the test set again and again?', ['You end up fitting that exam paper, and the score no longer shows its real ability', 'The test set is usually small, and using it repeatedly slowly damages the data in it', 'The test set has no labels, so no score can be calculated from it', 'Training would take much longer and cost too much'], 'Making changes while watching the test set means learning it indirectly.'),
        S('To predict tomorrow’s share price, you shuffle all the dates and then split the data. What is the problem?', ['The future is used to predict the past, which is leakage', 'Nothing, a random shuffle is always the fairest way to split', 'There will be less price data, so the model underfits', 'The dates are out of order, so the program will crash'], 'With data in time order, train on the earlier part and test on the later part.'),
        S('A colour can be “red, green or blue”. What is the best way to give it to a model?', ['One-hot encode it as three columns of 0 and 1', 'Write 1, 2, 3, because blue is bigger than red', 'Delete the column', 'Keep the words, the model will understand'], 'With 1, 2, 3, many models would wrongly think the colours have an order of size.')
      ]
    },
    {
      t: 'Three ways to learn', hook: 'With a teacher who marks your work, by finding patterns yourself, or by reward and punishment. Machine learning mostly takes one of these three roads.',
      body: R`
## Supervised learning: there are model answers
Every sample has a label, and the model learns to get from the input to the answer.
- **Regression**: the answer is a number, such as a price, a temperature or sales.
- **Classification**: the answer is a category, such as spam or normal, cat, dog or bird.

## Unsupervised learning: no answers, find the structure
- **Clustering**: put similar samples into piles. For example, divide customers into groups and plan something for each.
- **Dimensionality reduction**: squeeze hundreds of columns into a few while keeping as much information as possible, which helps with plotting and speed. PCA is a common method.
- **Anomaly detection**: find the one that is different from the rest.

## Reinforcement learning: learning from rewards
An **agent** acts in an **environment**, gets a **reward** or a penalty, and slowly learns how to earn more. It is used for board games, video games and robot control, and in the later stages of training large language models.
The key problem is **exploration versus exploitation**: keep using the good method you know, or risk trying a new one?
> Supervised learning is an exercise book with answers. Unsupervised learning is sorting a box of unlabelled photos. Reinforcement learning is learning to ride a bicycle: nobody tells you how to use each muscle, but when you fall you know something was wrong.

## Self-supervised learning: setting your own questions
Hide one word of a sentence and let the model guess it. The answer is in the original text, so nobody has to label anything. This is how large language models learn from massive text “for free”.

## How clustering works: K-means
1. Place K centres anywhere.
2. Assign each sample to its nearest centre.
3. Move each centre to the average position of its pile.
4. Repeat steps 2 and 3 until nothing changes.`,
      lab: { k: 'kmeans', title: 'K-means clustering, step by step', ask: 'Click “One step” and watch assigning and moving take turns. Then try another K or new points.' },
      terms: [['Supervised learning', 'Learning the link from input to answer from labelled data.'], ['Unsupervised learning', 'Finding structure in the data itself, with no labels.'], ['Reinforcement learning', 'Learning by interacting with an environment and adjusting behaviour to the rewards.'], ['Self-supervised learning', 'Building questions and answers from the data itself, with no labelling by people.'], ['Regression and classification', 'Predicting a number is regression. Predicting a category is classification.'], ['Clustering', 'Automatically grouping similar samples into piles.'], ['K-means', 'A classic clustering algorithm that repeats “assign, then move the centres”.']],
      q: [
        S('Predicting tomorrow’s temperature in degrees from past data is:', ['Regression, a kind of supervised learning', 'Classification, a kind of supervised learning', 'Clustering', 'Reinforcement learning'], 'There are past answers, and the answer is a continuous number.'),
        S('An online shop wants to divide its users into groups but does not know in advance which groups exist. What should it use?', ['Clustering', 'Classification', 'Regression', 'Translation'], 'There are no ready-made labels, so the groups have to be found in the data.'),
        S('Why does pretraining a large language model not need people to label every item?', ['The next word is in the text itself, so the answer comes for free', 'It only learns grammar rules, and grammar books already contain the answers', 'Its everyday users do the labelling while they chat', 'It first asks another AI to label all the text'], 'This is self-supervised learning.'),
        O('Put the steps of K-means in order', ['Place K centres', 'Assign each point to the nearest centre', 'Move each centre to the average of its group', 'Repeat until nothing changes'], 'Assigning and moving alternate until everything is stable.')
      ]
    },
    {
      t: 'Gradient descent', hook: 'Every model is trained with the same loop: guess, see how wrong it is, and adjust a little towards being less wrong.',
      body: R`
## The simplest model: a straight line
Suppose price is roughly proportional to area: ‹price = w × area + b›. ‹w› is the slope, called the **weight**. ‹b› is the starting point, called the **bias**. Training means finding a good w and b.

## Loss: turning “how wrong” into a number
For each house, subtract the real price from the predicted price, square it, and take the average. This is the **mean squared error (MSE)**. Squaring does two things: positive and negative errors cannot cancel out, and big mistakes are punished more.
Classification usually uses **cross-entropy**: the more confident you are in a wrong answer, the harder the punishment.

## Gradient descent: downhill blindfolded
Think of the loss as a valley, with w and b as the place where you stand. At each step:
1. Work out the slope where you are, the **gradient**.
2. Take a small step downhill.
3. Repeat until it is nearly flat.

~~~
w = w - learning rate × derivative of loss with respect to w
b = b - learning rate × derivative of loss with respect to b
~~~

## Learning rate: how big a step
- Too small: progress is slow and training never seems to end.
- Too large: you step across the valley, swing back and forth, or even climb higher and higher. That is called **diverging**.
- Just right: it goes down steadily.
> The learning rate is like the tap of a shower. Turn it too hard and it is boiling one moment and freezing the next. Turn it too gently and the hot water takes forever.

## Three ways to feed the data
Using all the data at every step is too slow, and using one item at a time is too shaky. In practice we use a **mini-batch**, such as 32 items at a time. Going through all the data once is called an **epoch**.`,
      lab: { k: 'gd', title: 'Tune the learning rate yourself', ask: 'The ball should roll to the bottom of the valley. Start with a small learning rate and raise it slowly. Find where it begins to swing, and where it flies away.' },
      more: 'Project 1: linear regression from scratch',
      terms: [['Loss function', 'A function that measures how wrong the predictions are. Training tries to make it smaller.'], ['Mean squared error', 'The average of the squared errors, common in regression.'], ['Cross-entropy', 'A common loss for classification. Confident wrong answers are punished heavily.'], ['Gradient descent', 'Adjusting parameters step by step against the gradient so that the loss falls.'], ['Learning rate', 'The size of each adjustment.'], ['epoch', 'One complete pass through the whole training set.'], ['batch', 'The small group of samples used for each parameter update.']],
      q: [
        S('During training the loss jumps up and down and finally becomes infinite. What do you try first?', ['Lower the learning rate', 'Raise the learning rate', 'Delete the test set', 'Get a new monitor'], 'Steps that are too large and jump across the valley are the most common cause of divergence.'),
        S('Why does mean squared error square the errors?', ['To stop positive and negative from cancelling, and to punish big mistakes more', 'To make the loss larger, so that training looks more effective', 'Because data such as prices and temperatures follows a square law', 'To make the calculation faster and save a lot of memory'], 'Without squaring, an error of +10 and one of -10 would cancel out to 0.'),
        O('Put the actions of the training loop in order', ['Predict with the current parameters', 'Calculate the loss', 'Calculate the gradient', 'Update the parameters'], 'Repeat these four steps thousands of times: that is training.'),
        S('The training set has 3200 items and the batch size is 32. How many parameter updates are in one epoch?', ['100', '32', '3200', '1'], '3200 ÷ 32 = 100.')
      ]
    },
    {
      t: 'Classic algorithms', hook: 'On tables of data these “old” algorithms still do most of the work: quick to train, cheap, and easier to explain.',
      body: R`
## Six everyday tools

| Algorithm | The idea in one line | Good for | Watch out |
| Linear regression | Draw the straight line closest to all points | Predicting numbers, explaining effects | Misses curved relationships |
| Logistic regression | Squeeze a line’s result into a probability from 0 to 1 | The first choice for two classes | It says “regression” but does classification |
| K-nearest neighbours (KNN) | See what the K most similar neighbours are | Small data, quick trials | Slow on large data, standardise first |
| Decision tree | A chain of “yes or no” questions | Cases where you must explain why | A single tree overfits easily |
| Random forest | Many slightly different trees vote | Solid results with little tuning | Harder to explain than one tree |
| Gradient boosted trees | One tree after another, each fixing earlier mistakes | Very strong on tables | Needs tuning; examples are XGBoost and LightGBM |

Two more: a **support vector machine (SVM)** finds the boundary that is farthest from both sides, and **naive Bayes** classifies text by how likely each word is, very quickly.

## How a decision tree decides
~~~
Fewer than 3 logins in the last 30 days?
├─ Yes → Complained last month?
│        ├─ Yes → very likely to cancel
│        └─ No  → may cancel
└─ No  → very likely to stay
~~~
It automatically picks the question that separates the two groups best and puts it at the top.

## Ensembles: many heads are better than one
Random forests and gradient boosting are both **ensemble learning**. Every single model makes mistakes, but if they make different ones, combining them cancels many of those out.

## How to choose
1. First build the simplest possible **baseline**, such as “always guess the average”.
2. Then try a linear model and see how far a simple relationship gets you.
3. Next, try a random forest or gradient boosting.
4. Consider deep learning first only for pictures, sound and long text.
!! Without a baseline you cannot tell whether 85 points is high or low.`,
      lab: { k: 'knn', title: 'Draw a boundary: K-nearest neighbours', ask: 'Click the canvas to add samples. Raise K from 1 and watch the jagged boundary become smooth.' },
      more: 'Project 2: spam message classifier',
      terms: [['Logistic regression', 'A linear classification model that outputs a probability.'], ['Decision tree', 'A model that decides through a chain of questions.'], ['Random forest', 'An ensemble in which many decision trees vote.'], ['Gradient boosting', 'An ensemble that trains new trees one by one to correct earlier mistakes.'], ['K-nearest neighbours', 'Deciding by the K most similar samples.'], ['Baseline', 'The simplest approach, used for comparison.']],
      q: [
        S('What is logistic regression mainly used for?', ['Classification, giving the probability of belonging to a class', 'Regression, as the name says, to predict continuous values such as house prices', 'Clustering, to sort unlabelled data into groups', 'Dimensionality reduction, to squeeze many features into two or three'], 'The name is misleading. It is the most common baseline for two classes.'),
        S('In K-nearest neighbours, what often happens when K is 1?', ['The boundary is jagged and single noisy points pull it off course', 'The boundary becomes too smooth and ignores every detail', 'Every point is put in the largest class', 'The model needs much longer training to converge'], 'With one neighbour, even a noisy point claims its own patch. With K too large, local detail is lost.'),
        S('You have a customer table with 50,000 rows and want to predict cancellations. What is a sensible order?', ['A baseline and logistic regression first, then gradient boosted trees', 'Train a large language model straight away, because it can do anything', 'Build a neural network with more than ten layers, because more layers are more accurate', 'Build the interface first and think about the model later'], 'On tables, tree models are often both fast and strong.')
      ]
    },
    {
      t: 'Overfit or underfit', hook: 'Learn too rigidly or too shallowly and you fail the exam either way. This level is about the balance.',
      body: R`
## Two ways to fail
- **Underfitting**: the model is too simple to catch even the pattern in the training data. The training score is low, and so is the test score.
- **Overfitting**: the model memorises the training data, noise included. The training score is very high and the test score is low.
> The underfitting student did not listen in class. The overfitting student knows every answer in the exercise book by heart, but is lost as soon as the numbers change.

What we really want is **generalisation**: doing well on data the model has never seen.

## Bias and variance
High **bias** means the assumptions are too rigid, and the model is always wrong in the same direction. High **variance** means it is too sensitive, and different training data gives very different results. A more complex model has lower bias and higher variance, so look for the balance in between.

## How to prevent overfitting
1. **More data**: the most effective, and often the most expensive.
2. **Data augmentation**: flip, crop or brighten pictures so that one does the work of several.
3. **A simpler model**: fewer layers, or a limit on tree depth.
4. **Regularisation**: add a penalty to the loss so that weights cannot grow too large. **L2** makes weights smaller in general. **L1** pushes unimportant weights to 0, which selects features automatically.
5. **Early stopping**: stop training when the validation score no longer improves.
6. **Dropout**: switch off some neurons at random during training, so the network cannot rely on just a few.

## How to diagnose

| Training error | Validation error | Diagnosis | Next step |
| High | High | Underfitting | Stronger model, more features, longer training |
| Low | High | Overfitting | More data, regularisation, early stopping |
| Low | Low | Just right | Confirm with the test set |`,
      lab: { k: 'poly', title: 'Adjust complexity and find the sweet spot', ask: 'Blue points are training data, gold points are data it has never seen. Raise the degree of the curve: training error keeps falling, while new-data error falls and then rises.' },
      terms: [['Overfitting', 'Learning the noise in the training data as well, and doing badly on new data.'], ['Underfitting', 'The model is so simple that it misses the pattern even in the training data.'], ['Generalisation', 'The ability to do well on data it has never seen.'], ['Regularisation', 'Ways of limiting model complexity, such as penalising large weights.'], ['Early stopping', 'Ending training when the validation score stops improving.'], ['Data augmentation', 'Adding data by making sensible changes to existing samples.']],
      q: [
        S('Training error and validation error are both high. What should you do?', ['Use a more expressive model, or add useful features', 'Use stronger regularisation or more Dropout', 'Reduce the training data so the model can memorise it', 'Stop training early so the error does not grow'], 'This is underfitting. Regularisation and early stopping would make it worse.'),
        M('Which of these help against overfitting?', ['More training data', 'Regularisation', 'Early stopping', 'Data augmentation'], ['Adding the test set to the training set', 'Adding layers without limit'], 'Adding the test set to training only fools yourself. The model does not really improve.'),
        S('After epoch 20, training error keeps falling but validation error starts to rise. What is best?', ['Keep the model from around epoch 20', 'Train on until the training error reaches 0', 'Add the validation set to training so that both lines fall', 'Raise the learning rate to push the model through this stage'], 'This is early stopping: take the moment with the best validation score.')
      ]
    },
    {
      t: 'The right metric', hook: 'With the wrong ruler, even the best model is measured badly. Think first: which is worse, a miss or a false alarm?',
      body: R`
## The confusion matrix
With two classes there are only four outcomes:

| | Actually yes | Actually no |
| Model says yes | True positive TP | False positive FP (false alarm) |
| Model says no | False negative FN (a miss) | True negative TN |

## Four common metrics
- **Accuracy** = (TP + TN) ÷ everything. Simple, but misleading when the classes are imbalanced.
- **Precision** = TP ÷ (TP + FP). Of those the model called “yes”, how many really are?
- **Recall** = TP ÷ (TP + FN). Of all the real “yes” cases, how many were found?
- **F1** = the harmonic mean of precision and recall. It is high only when both are high.
> Fishing: precision is how much of your net is fish rather than rubbish. Recall is how many of the fish in the lake you caught.

## Precision and recall pull against each other
The model gives a probability, and you set a **threshold**: only above it counts as “yes”. Raise it and there are fewer false alarms but more misses. Lower it and the reverse happens.
- First cancer screening: a miss is very costly, so **recall** matters most.
- Deleting spam automatically: losing an important email is costly, so **precision** matters most.

The **ROC curve** draws the performance at every threshold in one chart. The area under it is the **AUC**: 0.5 is pure guessing and 1 is perfect.

## What to use for regression
- **MAE**: how far off you are on average, in the same unit as the answer, easy to explain.
- **RMSE**: the square root of the mean squared error, more sensitive to big mistakes.
- **R²**: how much of the variation the model explains. 1 is best, and 0 equals always guessing the average.
!! A metric must match the business. If accuracy rises by 2% but complaints do not fall, nothing has really improved yet.`,
      lab: { k: 'threshold', title: 'Move the threshold and watch the four boxes', ask: 'Imagine a disease screening: everything right of the line is called “may be ill”. Try to reach 100% recall and see how many false alarms it costs.' },
      terms: [['Confusion matrix', 'Predictions compared with reality in four boxes: TP, FP, FN and TN.'], ['Precision', 'The share of cases called “yes” that really are.'], ['Recall', 'The share of all real “yes” cases that were found.'], ['F1 score', 'The harmonic mean of precision and recall.'], ['Threshold', 'The line that turns a probability into “yes” or “no”.'], ['AUC', 'The area under the ROC curve, a measure of how well the model separates the classes overall.']],
      q: [
        S('Airport security looks for dangerous items. Which metric must be high above all?', ['Recall', 'Precision', 'MAE', 'Training speed'], 'Missing one dangerous item costs far more than opening a few extra bags.'),
        S('A model calls 50 emails spam, and 45 of them really are. There are 90 spam emails in total. What are precision and recall?', ['Precision 90%, recall 50%', 'Precision 50%, recall 90%', 'Both 90%', 'Both 50%'], '45 ÷ 50 = 90%, 45 ÷ 90 = 50%.'),
        S('You raise the threshold for “yes” from 0.5 to 0.9. What usually happens?', ['Fewer false alarms, more misses', 'More false alarms, fewer misses', 'Fewer of both', 'No change'], 'The bar is higher, so only cases the model is very sure about count as “yes”.')
      ]
    }
  ]
}, 'en', 2);
