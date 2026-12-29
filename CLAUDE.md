# Systems Workshop (learn-in-3d)

An interactive 3D web app that teaches high-level software topics, in Vietnamese and English. One engine (`js/`, `css/`), one folder per course (`courses/<id>/`), one site. Live at https://learn-in-3d.pages.dev; every push to `main` publishes it.

## Which guide to use

| Task | Use |
| --- | --- |
| Add a whole course ("thêm khóa") | skill `new-course` |
| Add or rewrite a lesson, step or concept ("thêm bài", "sửa bài") | skill `new-lesson` |
| Check content before it is published ("kiểm bài", "soát khóa") | skill `review-lesson` |
| Make or redo a film ("làm video") | skill `course-film` |
| What a good lesson is, field by field | [docs/LESSON.md](docs/LESSON.md) |
| Commands, folders, translation, deploy | [CONTRIBUTING.md](CONTRIBUTING.md) |
| English wording | [i18n/STYLE.md](i18n/STYLE.md) |

Read `docs/LESSON.md` before writing any content, however small the change.

## Rules that always hold

1. **Same way every time.** A new lesson follows `docs/LESSON.md`: trouble, guess, consequence, idea, name, practice. If the standard is wrong, change the standard and the check first, then the lessons.
2. **Feynman.** Everything can be explained to a 7-year-old in plain words, and says why, not only what.
3. **Judgement, not syntax.** Trade-offs, failure modes, what to choose when.
4. **The model carries the meaning.** Minimal text on screen, calm colours from `PAL`, every block can be tapped.
5. **Both languages, always.** Vietnamese is written first in `courses/` and `js/`; English goes in `i18n/en/`. Never edit the `en/` and `vi/` folders at the top, `index.html`, `sitemap.xml` or `courses/*/video.js`: `npm run build` makes them.
6. **Facts have a primary source**, noted in `docs/courses/<id>.md`.
7. **Never loosen a check to make it pass.** Fix the lesson. If the check itself is wrong, say why in the commit.
8. **Shared code stays shared.** A course never imports another course, and the engine only grows for things two courses need.
9. No new dependency, no build step to run the app, nothing over 25 MiB.

## Before you say it is done

```bash
npm run build
node tools/build.mjs --check
npm test
```

Then `tools/qa.mjs` in the real app and a look at the pictures (see "Done means" in `docs/LESSON.md`). Say what was not checked. `npm run site` runs the same checks, so a broken lesson does not get published.
