---
name: new-lesson
description: Add or rewrite one lesson in an existing course of this app - a concept with its 3D model, its journey step, quiz, teach-back and review case, in Vietnamese and English - following the shared standard. Use when asked to add, extend or fix a lesson, concept, chapter step or quiz ("thêm bài", "thêm bài học", "thêm khái niệm", "sửa bài", "viết lại bài này"). For a whole new course use new-course.
---

# Add one lesson

Read [docs/LESSON.md](../../../docs/LESSON.md) in full, then the model lesson `courses/cicd/concepts/rolling-update.js`, then two neighbours of the new lesson in its own course, so the story and the words match.

## 1. Decide it on one page first

Write these seven lines before any code. If one is hard to write, the lesson is not ready.

1. **Trouble:** what breaks in the story at this size of the business, with a number.
2. **Decision:** the question, the right choice, two wrong choices sensible people make, and what each one does to the system.
3. **Everyday comparison**, and the four parts that match. Where does it stop being true?
4. **What people get wrong** after they think they understand it (three things).
5. **Price:** what you pay for it, and when you should not use it.
6. **On the model:** what moves, what the learner can press, what breaks, which numbers change.
7. **Sources:** the primary source of each claim and number.

Check that no other course teaches it (`grep -ril <word> courses/*/concepts/index.js`) and that the course stays at 40 concepts or fewer. At 40, a lesson replaces or deepens another one.

## 2. Write it

A new concept touches all of these. The standard fails when one is missing.

- `concepts/index.js`: a line in `CONCEPTS` in teaching order, and search words in `ALSO`
- `concepts/<id>.js`: the lesson and `demo(k)`
- `journey/`: a step whose `c` is the concept. The steps after it still follow from its `after`. A patch changes only what it names, and `null` removes a block or a link. Blocks stay where they are for the rest of the chapter, so pick a free spot: the test refuses two in one place
- `teach/roots.js`: its root facts in `ROOT`; every new technical word in `HARD` with an easy way to say it
- `review/incidents.js`: a case where it is the answer, and a case where it is a wrong option
- `world/models.js`: only if a new kind of block is needed
- `courses/list.js`: the counts `concepts` and `steps`
- `docs/courses/<id>.md`: sources and the day you checked them

Look through the course's interview problems and lab too: does the new idea change a sample answer?

Rewriting a lesson: change only what is wrong, then check everything that quotes it (steps, incidents, lab numbers, film).

## 3. English

`npm run missing`, write `i18n/todo/<file>.en.txt`, `node tools/i18n.mjs take`. Write it from the meaning, following [i18n/STYLE.md](../../../i18n/STYLE.md). Options of a question keep similar lengths in English too.

## 4. Check it

```bash
npm run build
node tools/build.mjs --check
npm test -- vi <course>
npm test -- en <course>
```

With `npm start` running (any static server on another port works too), for both languages and both sizes:

```bash
node tools/shots.mjs <course> <vi|en> 8080 <concept>
node tools/qa.mjs concepts <course> <vi|en> <phone|desktop> 8080 <folder for pictures> <concept>
node tools/qa.mjs journey <course> <vi|en> <phone|desktop> 8080 <folder for pictures> <concept>
```

**Look at the pictures**: is the trouble visible, is the meaning clear without the text, does a label cover anything, is the English really this sentence? The tools need Google Chrome, `cwebp` and Playwright (`PLAYWRIGHT=<path>` if it is not installed here).

Then run the skill `review-lesson` on what you added. Fix what it finds and repeat until a round finds nothing. Finish with the full `npm test`.

Report: what was added, what the reviewers found and you fixed, what was not checked. The film draws its own scenes from `tools/video/<course>/script.js`, so a new lesson does not break it. It is wrong only if it says or shows something you changed: search the script, and report what you find.
