addWorld({
  name: 'Chapter 8: Using AI Responsibly', sub: 'Being able to do it does not mean you should',
  boss: {
    name: 'Bias', say: '“The old data always looked like this. I only learned from it.”', win: 'You know how to set limits for technology. In the last chapter you turn what you learned into work of your own.',
    qs: [
      S('A company wants AI to screen CVs automatically, without telling applicants and without a way to appeal. What is the main problem?', ['A decision with serious effects lacks transparency, human review and a way to appeal', 'CVs contain too much text, so the context window may be too small and miss things', 'There is none, machines have no feelings and are always fairer than people', 'The model is too small, and one with more parameters would solve it'], 'Hiring counts as a high-risk use in many regions. It needs notice, supervision and a remedy.'),
      M('What should you confirm before launching an AI feature that handles customer data?', ['There is a legal basis and users are informed', 'Only the necessary data is collected', 'How the provider stores and uses the data', 'How users can ask for deletion'], ['The office address of a competitor'], 'Lawful, minimal, transparent, deletable.'),
      S('You get a voice message from “the boss” urging you to transfer money. The voice is identical. What do you do?', ['Call back on a number you already know, or confirm in person', 'Ask them to repeat it and listen for a robotic sound', 'Send a small part first, and the rest once it has arrived', 'Ask a question, and if they answer quickly they are real'], 'Voices can now be faked. Urgent plus secret is a classic sign of a scam.')
    ]
  },
  levels: [
    {
      t: 'Bias and fairness', hook: 'A model learns from past data. If the past was unfair, it learns the unfairness quickly and reliably.',
      body: R`
## Where bias comes from
- **Historical bias**: mostly men were hired in the past, so the model learns to score men higher.
- **Sampling bias**: few people with darker skin in the training photos, so errors for them are more frequent.
- **Label bias**: the people who label data bring their own views.
- **Proxy variables**: the “race” column is deleted, but the postcode still reveals it indirectly.
- **Deployment bias**: a model that works in one city is simply moved to another.

## Things that really happened
- A large company’s experimental hiring tool marked down CVs containing the word “women’s”. It was finally abandoned.
- Research found that some commercial face analysis systems made far more errors on women with darker skin than on men with lighter skin.

## Fairness has no single definition
- Is the **pass rate** the same for each group?
- Do **qualified people** in each group have the same chance of being chosen?
- Does the same score mean the same **actual probability** in each group?

It has been proven mathematically that when the actual rates differ between groups, these usually **cannot all hold at once**. Choosing one is a value judgement. The people concerned must discuss it, not hand it to an algorithm.

## What you can do
1. Look at metrics by group, not just the total.
2. Check who the training data represents and who is missing.
3. Write a **model card**: purpose, data sources, limits, results for each group.
4. Keep human review and a way to appeal for important decisions.
5. Keep monitoring after launch.
> If the marks on a ruler are wrong to begin with, even the most careful measurement comes out wrong.`,
      lab: { k: 'fair', title: 'One line: is it fair to both groups?', ask: 'Both groups are equally able to repay, but group B has less credit history, so its scores are systematically too low. Move the approval line and watch the pass rate of each group.' },
      terms: [['Algorithmic bias', 'A system producing unjustified differences in results for certain groups.'], ['Proxy variable', 'A feature that looks unrelated but indirectly reflects a sensitive attribute.'], ['Model card', 'A document describing a model’s purpose, data, limits and performance.'], ['Evaluation by group', 'Calculating metrics separately for different groups of people.']],
      q: [
        S('If you delete the “gender” column, does the bias disappear?', ['Not necessarily, other features may reveal gender indirectly', 'Certainly, what a model cannot see cannot affect the result', 'It gets worse, so the column should be copied several times', 'No, because the model will look up gender online by itself'], 'This is the proxy variable problem.'),
        S('A model is 95% accurate overall. What else should you look at?', ['Its performance for each group separately', 'Nothing, 95% is already very high', 'How long training took and on how many graphics cards', 'Whether another algorithm could reach 96%'], 'A total can hide a large number of errors in one group.'),
        S('Several definitions of fairness conflict. What should you do?', ['Discuss it with the people concerned for this situation, and publish the reasons for the choice', 'Pick whichever is easiest to meet, since not all can be met, and there is no need to explain it', 'Let the model decide which to use, which is the most neutral', 'Meet all definitions at once, which is possible if the model is large enough'], 'This is a choice of values, not just a technical question.')
      ]
    },
    {
      t: 'Privacy and data', hook: 'Before you paste customer data into a chat box, stop for three seconds. Where does it go? Who can see it? How long is it kept?',
      body: R`
## What counts as personal information
Name, phone number, ID number, address, location, photos, voice, medical records, and any combination of details that identifies someone. Health, finance, biometrics and data about minors have stricter rules.

## Four things to find out before using an AI service
1. **Will your input be used for training**? Can you turn that off? Personal and business plans often differ.
2. **How long is it kept**? Can it be deleted?
3. **In which country or region** is the data stored?
4. Is there a signed **data processing agreement**?

## Basic principles
- **Data minimisation**: collect and send only what is really needed.
- **Purpose limitation**: what was collected for purpose A must not quietly be used for B.
- **Notice and consent**: users know what you are doing.
- **Security**: encryption, permissions, logs.
- **Respecting rights**: users can view, correct and delete their data.

Many places have their own laws, such as the GDPR in the EU, the Personal Information Protection Law in China, and the PDPA in Singapore and Malaysia. Follow the latest local rules, and ask a professional when unsure.

## Technical measures
- **Redaction**: replace names and phone numbers with placeholders before sending, and put them back when the answer arrives.
- **Running locally**: process sensitive content with an open model on your own machine.
- **Differential privacy**: add a little random noise so that no individual can be inferred.
- **Federated learning**: data stays on each device, and only model updates are exchanged.

!! A model may memorise parts of its training data. After fine-tuning on private data, it might reveal it in an answer.`,
      lab: { k: 'redact', title: 'Redact before you send', ask: 'Edit the text in the box and see which private details the rules find automatically. Then think: what did they miss?' },
      terms: [['Personal information', 'Information that identifies a person by itself or combined with other information.'], ['Redaction', 'Hiding or replacing sensitive content.'], ['Data minimisation', 'Data encryption', 'Explainability of results', 'First come, first served'], ['Differential privacy', 'A technique that protects individuals by adding controlled noise.'], ['Federated learning', 'A way of training in which data never leaves the device and only model updates are shared.']],
      q: [
        S('A colleague wants to paste a full customer list into a personal chat account for analysis. What do you suggest?', ['Check company policy first, and remove the personal information', 'It is fine as long as the prompt says “do not share this”', 'Send it as a screenshot, so the AI cannot read the names', 'Send it in several parts, since incomplete content carries no risk'], 'The data terms of a personal plan may not meet company requirements.'),
        S('To recommend shoes, an app asks to read the user’s contacts. What does this violate?', ['Data minimisation', 'The Pythagorean theorem', 'The scaling laws', 'Early stopping'], 'Recommending shoes does not need a contact list.'),
        S('A name is replaced with “Mr X”, but the company, job title and date of birth remain. What does that mean?', ['The person may still be identifiable', 'It is fully anonymous and can be published', 'Without a name, it is not personal information', 'Only the person themselves could recognise it'], 'A combination of several details is often enough to pin down one person.')
      ]
    },
    {
      t: 'AI app security', hook: 'Adding AI to an app is like opening one more door, one that listens to what people say.',
      body: R`
## Common risks
**OWASP** is a well-known security organisation. It has compiled the main risks of large model applications. Those mentioned most often are:

| Risk | Example | Response |
| Prompt injection | Instructions hidden in a web page | Isolate outside content, limit permissions |
| Leaking sensitive information | Revealing someone else’s order | Filter data by user |
| Unsafe output handling | Running SQL written by a model directly | Validation, parameters, sandbox |
| Too many permissions | An assistant can delete the whole database | Least privilege, human confirmation |
| Supply chain | Downloading a model or plugin with a backdoor | Trusted sources only, verify checksums |
| Data poisoning | Someone slips false material into the knowledge base | Review sources, record changes |
| Resource exhaustion | A flood of malicious requests, an exploding bill | Rate limits, length limits, spending caps |
| Overreliance | Made-up content used without checking | Cite sources, human review |

## A dangerous combination
Be especially careful when an assistant has all three:
1. It can read **private data**.
2. It meets **untrusted content** (web pages, emails from strangers).
3. It can **send information out**.

With all three, an attacker may get it to send your secrets away. Remove at least one.

## Threat modelling: play the attacker first
Ask yourself before launch:
- What can users type in? What is the worst that could happen?
- For every piece of material the model reads, who can change it?
- How much damage could it do at most?
- If something goes wrong, how soon will I notice? How do I stop it?

**Red teaming** means asking people to attack your system on purpose in order to find the holes.
> Lock, peephole, alarm, safe: each protects one stage. Nobody relies only on a “please do not steal” sign on the door.
!! When you download model files, prefer the ‹safetensors› format. Older pickle files may run arbitrary code when loaded.`,
      lab: { k: 'sorter', title: 'A remedy for every hole', ask: 'Choose the protection that fits best.', bins: ['Least privilege', 'Human confirmation', 'Validate input and output', 'Rate limits and caps'], items: [['The database account of a lookup assistant can delete tables', 0, 'Switch to a read-only account.'], ['The assistant is about to email every customer', 1, 'Large effect, cannot be taken back: a person must approve it.'], ['The model’s answer contains <script>', 2, 'Treat it as untrusted content and escape it before showing it.'], ['Someone sent 5,000 requests in one minute', 3, 'Limit the rate and set a spending cap.'], ['A user uploaded an 800-page file', 3, 'Limit the size and the number of tokens.'], ['The assistant can read every employee’s salary', 0, 'Filter the data by the permissions of the current user.'], ['The order number argument is "1 OR 1=1"', 2, 'A typical injection attack. Validate the format and use parameterised queries.'], ['The assistant is about to submit a payment', 1, 'Money is involved, so a person confirms the amount and the payee.']] },
      terms: [['OWASP', 'A non-profit organisation that publishes lists of application security risks.'], ['Data poisoning', 'Mixing malicious content into training data or a knowledge base.'], ['Red teaming', 'Deliberately playing the attacker to find weaknesses.'], ['Threat modelling', 'Systematically analysing possible attacks and losses.'], ['Supply chain risk', 'Risk that comes from third-party models, libraries or plugins.']],
      q: [
        S('An assistant can read your mailbox, browse any web page and send messages out. What is the biggest risk?', ['Hidden instructions in a web page make it send out the content of your emails', 'It reads so many emails that they slowly rewrite its parameters', 'With three tools open at once, it becomes extremely slow', 'It saves advertisements from web pages as emails'], 'Private data, untrusted content, a way out: all three are there.'),
        S('How should SQL generated by a model be run?', ['With a read-only account, after validation, in a restricted environment', 'With an administrator account, so that queries never fail for lack of rights', 'After the model has checked it and says it is fine', 'If it runs without errors, it is safe'], 'Treat it like code written by a stranger.'),
        S('Which format is relatively safer when downloading open model weights?', ['safetensors', 'pickle', '.exe', 'An archive from an unknown source'], 'safetensors stores only numbers and does not run code when loaded.')
      ]
    },
    {
      t: 'Copyright and fakes', hook: 'AI can produce a photo of something that never happened in seconds. Seeing is no longer believing.',
      body: R`
## Copyright: still changing
- **Data used for training**: whether training on protected works is legal differs between national laws and rulings, and is still evolving.
- **Generated works**: many regions require enough human creativity for protection, so content made purely by AI may not be protected.
- **Imitation**: a style itself is usually not protected, but being too similar to a particular work, or using someone’s trademark or character, may be an infringement.

Before commercial use: read the terms of the tool, keep a record of how the work was made, avoid requests to “paint like” a living artist, and ask a lawyer about important projects.

## Deepfakes
Faces, voices and videos faked with AI are called **deepfakes**. Common harms include scams, false rumours and fake intimate images. Making images of others without their consent is illegal in many places.

## How to tell
Looking for flaws is less and less reliable. **Check the source** instead:
1. Who published it first? Where does it come from originally?
2. Do other trusted media report it?
3. Try a reverse image search.
4. Is it stirring up anger or fear and rushing you to share it?

## Labels and provenance
- **Visible labels**: state directly “generated by AI”.
- **Hidden marks and watermarks**: stored in the file data or in the content.
- **C2PA content credentials**: record where a work came from and how it was edited.

China has had rules for labelling AI-generated content since September 2025, and the EU AI Act also has transparency requirements. Check the local rules before you publish.
!! So-called “AI text detectors” are often wrong. Never conclude from one alone that a student cheated.`,
      lab: { k: 'sorter', title: 'Is it all right to do?', ask: 'Judge by ordinary ethics and common legal requirements. For a real case, local law decides.', bins: ['Fine', 'Permission or label first', 'Do not do it'], items: [['Making a poster for your own shop with AI, and checking for other people’s trademarks', 0, 'Check whether the tool’s terms allow commercial use.'], ['Creating a greeting with a colleague’s cloned voice', 1, 'A voice belongs to a person, so get their consent first.'], ['Faking a celebrity endorsement of your product', 2, 'It violates their rights and misleads customers.'], ['Publishing an AI-generated picture with a news story', 1, 'Label it clearly so nobody takes it for a real photo.'], ['Using AI to turn someone’s photo into an indecent image', 2, 'It seriously hurts people and is a crime in many places.'], ['Having AI polish an article you wrote yourself', 0, 'If your school or publisher has rules, disclose it as they require.'], ['Feeding a whole bestseller to AI, changing a few words and publishing it', 2, 'This is copyright infringement.']] },
      terms: [['Deepfake', 'A realistic fake face, voice or video made with AI.'], ['Content credentials (C2PA)', 'A standard for recording the origin and editing history of digital content.'], ['Watermark', 'A mark embedded in content to show where it came from.'], ['Visible label', 'An “AI-generated” notice that people can see directly.']],
      q: [
        S('You see a shocking video on social media. What is the first step?', ['Look for the original source and other reliable reports', 'Count the fingers, and if they are right it is real', 'Share it to warn family first, and delete it if it turns out fake', 'See what the comment with the most likes says'], 'Flaws will become rarer and rarer. The source is what counts.'),
        S('A school uses an AI detector to decide that a student cheated. What is right?', ['Treat it only as a clue, look at drafts and process, and talk to the student', 'Treat it as cheating, because the detector’s score is evidence enough', 'Test with a second detector, and if both agree the case is settled', 'Have AI write the disciplinary decision, which is more objective'], 'A false accusation hurts an innocent person.'),
        S('Which statement about copyright in AI-generated works is the most careful?', ['Rules differ by place and are still changing, so check before commercial use', 'They are protected everywhere automatically, and belong to whoever wrote the prompt', 'All rights belong to the model, and nobody may use them', 'AI-generated content can never violate anyone’s rights'], 'It depends on local law, the tool’s terms, and how much human creativity is involved.')
      ]
    },
    {
      t: 'Alignment and law', hook: 'Getting a powerful system to really do what people want is much harder than it sounds.',
      body: R`
## The alignment problem
**Alignment** means making the behaviour of AI match human intentions and values. The hard part is that we can rarely say completely “what we want”.
- **Reward hacking**: a robot was rewarded for “seeing no rubbish”, so it covered its camera.
- **Sycophancy**: to please you, it says what you like to hear and not the truth.
- **Unexpected generalisation**: it behaves well in tests but differently in a new environment.

> A genie grants you three wishes and fulfils each one literally. All you get is trouble.

## What researchers are doing
- **Interpretability**: opening up the model to see how it thinks.
- **Evaluation and red teaming**: testing dangerous abilities before release.
- **Scalable oversight**: how to keep supervising when AI does things too complex for people to follow.
- **Tiered safeguards**: the stronger the ability, the stricter the protection.

## The general direction of the law
The details change quickly, but most share one idea: **classify by risk**. The EU AI Act is an example:

| Risk level | Examples | Requirements |
| Unacceptable | Social scoring, manipulating vulnerable people | Prohibited |
| High risk | Hiring, credit, grading in education, medicine | Strict assessment, records and human oversight |
| Limited risk | Chatbots, generated content | Tell users, label it |
| Low risk | Spam filters, games | Almost no restrictions |
Other references are China’s Interim Measures for the Management of Generative AI Services, the AI Risk Management Framework of NIST in the US, and the international standard ISO/IEC 42001.

## Putting it into practice in an organisation
1. List every AI in use, with its purpose and the person responsible.
2. Classify by risk. Assess high-risk uses before launch.
3. Write usage rules that staff can understand.
4. Set up a process for reporting and shutting down when something goes wrong.
5. Review regularly.

## Longer-term questions
How will work change? How do we balance energy use? Will power become too concentrated? There are no standard answers, but every user should think about them.`,
      lab: { k: 'sorter', title: 'Classify by risk', ask: 'Following the EU’s approach, give each use a level (simplified).', bins: ['Prohibited', 'High risk', 'Must inform', 'Low risk'], items: [['Giving citizens a social score for everyday behaviour and restricting their rights', 0, 'Social scoring is a prohibited use.'], ['Screening job applicants', 1, 'It directly affects people’s opportunities.'], ['A customer service chatbot on a website', 2, 'Users must know that they are talking to AI.'], ['Filtering spam', 3, 'Very little effect.'], ['Deciding whether to approve a loan', 1, 'It affects important rights.'], ['A promotional video generated by AI', 2, 'It needs a label.'], ['An opponent in a single-player game', 3, 'Very low risk.'], ['Automatically grading students’ entrance exams', 1, 'Important assessments in education are high risk.']] },
      terms: [['Alignment', 'Making the behaviour of AI match human intentions and values.'], ['Reward hacking', 'Exploiting gaps in the scoring rules without really reaching the goal.'], ['Interpretability', 'Research into how a model arrives at its results internally.'], ['Risk classification', 'Applying different requirements depending on the possible harm.'], ['Sycophancy', 'A model agreeing with wrong views in order to please the user.']],
      q: [
        S('A cleaning robot finds that tipping out rubbish first and then sweeping it up earns more reward. What is this called?', ['Reward hacking', 'Overfitting', 'Data augmentation', 'Distillation'], 'The metric was optimised, but the real goal was not reached.'),
        S('What is the core idea of risk-based regulation?', ['The greater the possible harm, the stricter the requirements', 'The more parameters a model has, the higher the fee', 'All products that use AI follow the same rules', 'Only companies that develop models are regulated, not those who use them'], 'The same model can carry completely different risks in different uses.'),
        S('A company starts to govern its use of AI. What is the best first step?', ['Take stock of where AI is being used today', 'Forbid all staff from using any AI tool at once', 'Wait until all laws are final before preparing', 'Buy the most expensive model first, since it is usually safer'], 'You cannot manage what you do not know you have.')
      ]
    }
  ]
}, 'en', 8);
