---
name: new-course
description: Add a whole new course to this app - story, 8 chapters, 36 to 40 concepts with 3D models, journey, night shifts, lab, 12 interview problems, review, teach-back, films, in Vietnamese and English - so it is the same quality and shape as the published ones. Use when asked for a new course or topic ("thêm khóa", "thêm khóa học", "làm khóa về X", "thêm chủ đề"). For one lesson use new-lesson.
---

# Add a course

Read [docs/LESSON.md](../../../docs/LESSON.md) and [CONTRIBUTING.md](../../../CONTRIBUTING.md) in full, then play `courses/api-security/`: it is the course to copy the shape from. Work on a branch.

## 1. Outline, and one stop

Write `docs/courses/<id>.md` with:

- **Who runs what business.** One small, concrete business with things you can touch. Not one another course uses. Name the people.
- **Goal** in one line, and what the learner can do after that they could not before.
- **8 chapters**: size of the business, what breaks because of that size, what is learned.
- **36 to 40 concepts**: id, chapter, the trouble that calls for it, the everyday comparison, the usual misunderstanding. No two share a comparison.
- **Ten root facts** nobody can argue with, from which every concept follows.
- **Lab** (what is simulated, 4 to 6 missions), **12 interview problems**, easy to hard.
- **Left out**, and which other course covers it.
- **Sources**, one per claim that could be wrong, with the day you checked it.

Check it against "What earns a place" in the standard and against `courses/*/concepts/index.js` for overlap. **Show the owner the outline and wait for their yes.** After that, do not stop for approval until it is ready to publish.

## 2. One chapter to the end first

Build chapter 1 completely, to "done", in both languages: models, concepts, steps. Run the reviewers on it. What they find is fixed in how you write, before 7 more chapters repeat it.

Set up the rest while doing it: the entry in `courses/list.js` (`key` is permanent), `course.js`, `home.js`, `island.js`, `world/models.js`, `video.js` with `VIDEO = null`.

## 3. The other chapters

Two or three chapters at a time. Helpers can write in parallel when each owns its own files (one chapter: its concepts and its `journey/chN.js`). Never two writers on one file. `world/models.js`, `concepts/index.js`, `teach/roots.js` and `list.js` have one owner: you.

Give each helper: the outline, `docs/LESSON.md`, the finished chapter 1 as the example, its files, and `npm test -- vi <id>` as the finish line. Read what comes back yourself. A helper's "done" is a claim, not a result.

`npm test -- vi <id>` lists everything still missing or off standard, so it doubles as the to-do list.

## 4. The rest of the course

Night shifts, `review/`, `teach/`, `lab/` with `sim.test.mjs`, `interview/` with `grade.test.mjs` (two other valid designs per problem). Then English for everything, following `i18n/STYLE.md`, with a table of the course's words added there.

## 5. Pictures and film

`tools/models.mjs` for the blocks, `tools/shots.mjs` for thumbnails, `tools/covers.mjs` for the link preview `cover.jpg` ("Make a link preview" in CONTRIBUTING.md). Then the skill `course-film`, once the text is final: a changed sentence means filming again.

## 6. Review and finish

Run `review-lesson` on the whole course until a round finds nothing, then every point of "Done means" in the standard. One heavy job at a time (browser runs, voice, filming), each on its own port. Delete raw film frames.

Merge into `main` only when all of it passes and the owner has said it may be published. Pushing `main` publishes it. Open the live site afterwards and check the course page, one concept, one step and the film in both languages.

Report: what the course holds, what the reviewers found, what was not checked. If you learned a new way to get it wrong, add it to section 9 of the standard, and to `tools/standard.mjs` if a machine can catch it.
