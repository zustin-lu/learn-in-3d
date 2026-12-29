# The lesson standard

Every lesson in this app is made the same way, so a visitor who finished one course already knows how to use the next one. This page is that way. `npm test` checks everything marked ✔ for every course in both languages; the rest is checked by the reviewers in [review-lesson](../.claude/skills/review-lesson/SKILL.md).

Look at these before you write: the lesson `courses/cicd/concepts/rolling-update.js` and the course `courses/api-security/`.

## 1. What earns a place

The app teaches judgement: when to use something, what it costs, how it fails, what a senior is asked in an interview. A topic belongs here when all four are true.

1. An engineer still has to decide it when AI writes the code.
2. It can go wrong in a way you can **see** on a model.
3. It has a real trade-off, so "it depends" can be answered with "on what".
4. No other lesson in the app teaches it. If one does, mention it in one line and move on. A one-line mention somewhere else does not count as teaching it.

Not here: syntax, framework how-to, product tours, definitions with no decision behind them.

## 2. The order of learning

The same order everywhere: in a journey step, in a concept, in a film.

1. **Something goes wrong**, and the learner sees it on the model.
2. **The learner guesses** before anything is explained.
3. **The guess has a consequence.** Right or wrong, the model changes and shows why.
4. **The idea**, in everyday words, with one comparison from daily life.
5. **The technical word**, only now, as a name for an idea they already have.
6. **They use it**: play with the model, answer, and explain it back.

Never the other way round. If a sentence needs a word the learner has not met, the sentence comes too early.

## 3. The Feynman method

The test of understanding is explaining it to a child. Na is 7, curious, and has never heard of a server.

- **Plain first.** `plain` tells the whole idea in one breath with things Na can touch: a shop, a queue, a key, a notebook. No technical word at all ✔.
- **No leaps.** Say why it works, not only what to do. Read each sentence and ask "why?" If the next sentence does not answer, one is missing.
- **The comparison has to work like the real thing.** Where the comparison breaks, change it. Four pairs in `map` show which part is which. One comparison per concept, and it matches the course's story.
- **`kid` is the trap.** Na asks why. One answer is simple and right, one is right but all jargon ("toàn tên gọi"), one is simple and wrong. The three have about the same length ✔.
- **`gaps` are the three questions people get wrong** after they think they understand. Each answer points at the button on the model that shows it, and that button exists ✔.
- **Down to the root.** Each concept follows from one or two of the course's ten root facts (`teach/roots.js`), so it can be worked out again instead of remembered.

## 4. The parts and their sizes

Sizes are characters of Vietnamese; English may be a quarter longer. "Aim" is where the three published courses sit. "Max" fails the test ✔.

### Course ✔

8 chapters, 36 to 40 concepts, 12 interview problems, one film per language. One story, one business, growing about tenfold every chapter or two. Each chapter opens with something breaking because of that growth. Chapters hold 3 to 6 steps; from chapter 2 on, a night shift comes after them.

### Concept: `concepts/<id>.js`

| Field | What it does | Aim | Max |
| --- | --- | --- | --- |
| `gist` (in `index.js`) | The idea in one sentence, no jargon | 60 | 90 |
| `real` | The everyday thing it is like | 15 | 30 |
| `map` | 4 pairs: everyday part, technical part | 20 each | 44 |
| `plain` | The story for Na | 35 words | 48 words |
| `kid` | Na's question; answers in this order: right, jargon, wrong. Each has Na's reaction | same length | 1.3× apart |
| `gaps` | 3 follow-up questions, answer, where to see it | 20 words | 32 words |
| `when` | 3 signs that you need it | 45 | 100 |
| `cost` | 3 prices you pay. Never "none" | 45 | 100 |
| `numbers` | 2 to 4 numbers still worth knowing in five years: a size, a limit, a rule of thumb. Marked as estimates when they are. Not one product's default setting | | |
| `say` | What you would say in an interview, in the first person | 150 | 330 |
| `deep` | 3 harder questions a senior is asked, with answers | 85 / 180 | 85 / 350 |
| `quiz` | 3 situations, 3 options each, why | 75 / 35 / 120 | 140 / 60 / 235 |

**A fair quiz.** It asks for a decision in a situation, not a definition. Wrong options are things a sensible person would try. The right one is not the longest by more than a third ✔, not always in the same place ✔, not the only careful-sounding one, and no wrong option can be defended with a good argument. `why` also says what is wrong with the tempting one.

### The model: `demo(k)`

It returns `{ fit, stats, controls, hello, on, tick? }` ✔ and must pass this: **with the sound off and the text hidden, you can still see what the thing does.**

- The model is the comparison from `real`. If the text says tasting tables, there are tables on the stage.
- Every control visibly changes something. One control lets the learner break it.
- Two to four live numbers (`stats`), which move because of the learner.
- Every block can be tapped and explains itself with `k.explain` in at most 90 characters ✔.
- `hello` is one sentence that says what to press first.
- `k.note` tells what just happened and why, not what the learner should feel.
- The camera looks from the front: x goes right, z comes toward you. Spread things along x, because a row behind another row is hidden.
- Move things with `k.run`, `k.send`, `k.stream`, `k.move`; pressing a button twice quickly must not break it.

### Journey step: `journey/`

`top` is the diagram when trouble starts, `after` is the diagram once fixed, `p` is a patch that shows a consequence.

| Field | What it does | Aim | Max |
| --- | --- | --- | --- |
| `t` | The trouble, as a short title | 23 | 36 |
| `say` | What happened, with a number or a name | 120 | 175 |
| `ask` | The decision to make | 40 | 70 |
| `pick` | 3 options, 1 right. Every wrong one has a patch `p` ✔ | 35 | 62 |
| `r` | Why, for each option. Wrong ones start with what is good about them | 85 | 170 |
| `win` | What changed and the technical word, now | 110 | 230 |
| `like` | The everyday comparison | 80 | 125 |
| `try` | 1 or 2 things to poke at afterwards, best when one breaks it again | | |

`m` and `m2` are the four gauges before and after. They must follow from the story, and the next step starts near where this one ended. Blocks never overlap ✔. The three options obey the fair quiz rules ✔.

### Night shift (`boss: 1`)

4 incidents at the end of chapters 2 to 8, one scene each in `SCENES` ✔. Only concepts already taught ✔. The symptom is what a person on call would see, never the name of the answer.

### Review: `review/incidents.js`

One symptom, two measurements, 4 concepts, why. Every concept is the right answer at least once and a wrong option at least once ✔, or it gives itself away by appearing. The text never names the answer ✔.

### Interview: `interview/`

12 problems, from one block to the whole system. 7 questions to ask first, of which 4 matter ✔. The sample board scores 100 and an empty one 0 ✔. **At least two other valid designs per problem score 75 or more**: write them in `grade.test.mjs`. Also test the drawings that look complete but have a hole.

### Lab: `lab/`

A small simulator with missions. The arithmetic lives in `sim.js`, without any drawing, and `sim.test.mjs` proves each mission can be won, cannot be won by doing nothing, and gives the numbers the lessons quote.

## 5. Words

The Vietnamese is the source. It sounds like a friend explaining over a drink: `bạn`, short sentences, active voice, small concrete nouns. The English is written from the meaning, following [i18n/STYLE.md](../i18n/STYLE.md).

- One idea per sentence. If you need "which" twice, cut it in two.
- No long dash, no semicolon, no emoji ✔. An exclamation mark only when a person in the story speaks ✔.
- No filler ("thực ra", "có thể nói"), no hype, no "simply" or "just".
- Use the same word for the same thing through the whole course. Put the course's words in the tables of `STYLE.md`.
- As little text as possible on the 3D screen. If the model shows it, do not write it.
- Prices are in dollars in English and in đồng or dollars in Vietnamese.

## 6. Facts

- Check every claim against a primary source: the RFC, the standard, the vendor's documentation, the original paper. A blog post only leads you to the source.
- Do the arithmetic again. Numbers in the text, on the model and in the lab must agree.
- Say "about" for estimates. Where experts disagree, say so and say on what it depends.
- Write the source of each number and of anything with a date (versions, limits, prices, law) in `docs/courses/<id>.md`: a heading per concept with the day you checked it, then a table `Claim | Source`, then what is your own judgement. The first three courses were published before this rule and have no such file: start it when you touch one of their lessons.

## 7. How it looks

- Colours come from `PAL` in `js/three/stage.js`. Calm grey-green, cream and soft yellow. No vivid colour ✔, no strong blue: people look at this for an hour.
- Red means broken, amber means under strain, green means healthy. Do not use them for decoration.
- A block in `world/models.js` shows its **job**, not just its object: a queue has things waiting in it, a rate limiter lets some through and holds the rest. Someone who sees it without a label should guess close. Its `what` is one line.
- About 2,000 triangles per block, 4,000 at most (`tools/models.mjs` fails above that). Repeat with `k.many`, share geometry, build from `js/three/parts.js` first.
- Text on a sign is short, translated, and never covers the thing it names. Check the phone angle too.
- New engine features only when a second course can use them, in their own commit.

## 8. Done means

All of it, in both languages, in one pass with no change after it:

1. `npm run build`, then `node tools/build.mjs --check` and `npm test` pass.
2. `tools/qa.mjs` reports 0 problems for `concepts`, `journey`, `pages` and `perf`, on `phone` and `desktop`. 99% of frames take under 8.3 ms.
3. Someone looked at the picture of every new lesson, step and block, on both sizes.
4. The four reviewers of [review-lesson](../.claude/skills/review-lesson/SKILL.md) found nothing in their last round.
5. Thumbnails, `cover.jpg` and the film exist in both languages.

## 9. Mistakes already made here

- The right answer was the longest one in a third of the questions. Lengthen the wrong ones with a real reason, do not only shorten the right one.
- A concept was never used as a wrong option, so seeing it gave the answer away.
- English tests were reading the Vietnamese files. Tests import `course/...` and `app/...`, never a fixed path.
- Text painted on a 3D sign stayed in Vietnamese. Look at the English pictures, not only the word list.
- Two concepts became the same word in English.
- A label covered the block it named, and a floating button covered a control on the phone.
- Everything `npm test` can see was right, and the lesson was still off: three shops hid behind each other, a label ran off the phone, the text spoke of tables and the model showed shops. Look at the pictures.
- Correct but different designs scored badly in the interview.
- Deep answers grew course after course until nobody would read them. Stay near the aim, not near the maximum.
- The film voice was slowed down to give time to think. Speak at normal speed and leave silence instead.
