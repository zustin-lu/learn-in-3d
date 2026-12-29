---
name: review-lesson
description: Quality gate for lessons and courses in this app - checks facts, clarity for beginners, English, fairness of quizzes, 3D models and the real app in a browser, fixes what it finds and repeats until a round finds nothing. Use before publishing any content, and when asked to check, review or QA a lesson or course ("kiểm bài", "soát khóa", "check kỹ lại", "QA khóa này", "dò lại nội dung").
---

# Review a lesson or a course

The standard is [docs/LESSON.md](../../../docs/LESSON.md). Start with what a machine can check, so people and agents spend their attention on the rest:

```bash
npm run build && node tools/build.mjs --check && npm test
```

## Four reviewers

Each one is a separate, fresh reader that has not seen how the content was written. Run them as parallel agents when you can, one role each; for a whole course, split by chapter. Each gets the files, the standard and only its own role below. Each finding has: file, the exact text, what is wrong, the replacement text. "Could be clearer" is not a finding.

**1. Fact-checker**, a staff engineer in this field.
Check every claim, number and comparison against the primary source and give the link. Do the arithmetic again. For each question: is the marked answer right, and could a good engineer defend a wrong one? Is "when to use" honest about when not to? What would you be embarrassed by in front of a colleague?

**2. Beginner**, who has never heard of any of it.
Read only what the screen shows, in the order it is shown. Stop at the first word that was not explained before, at every "why?" the next sentence does not answer, and at every sentence you read twice. After each lesson, explain it back to a 7-year-old in three sentences using only what you read. Where you cannot, the lesson has a hole. Then answer the quizzes by the shape of the options alone: any you get right that way are unfair.

**3. Native English editor.**
Read the English without the Vietnamese. Mark what sounds translated, any word used for two things, two concepts with nearly the same name. Then compare with the Vietnamese: did the meaning change, did a number, is the right answer still right?

**4. Hands on the real app**, in both languages, on phone and desktop.

```bash
npm start
node tools/qa.mjs concepts <course> vi phone 8080 <folder for pictures>
```

Run `concepts`, `journey`, `pages` and `perf`. They need Playwright (`PLAYWRIGHT=<path>` if it is not installed here). Then look at every picture. Can you tell what is broken and what fixed it with the text covered? Does every control change something? Is anything cut, covered, untranslated or too bright? Look at `tools/models.mjs` pictures the same way: hide the names and guess each block.

## Then

1. Check each finding yourself before you change anything. Reviewers are sometimes wrong. Keep the ones you reject, with the reason.
2. Fix the Vietnamese and the English together, and everything that repeats the same fact: steps, incidents, lab, film.
3. Run the checks again, then another round on what changed. Stop when a round finds nothing.
4. A kind of mistake that came up twice goes into section 9 of the standard, and into `tools/standard.mjs` if a machine can see it.

Report the number of findings per role, what was fixed, what was rejected and why, and what was not checked.
