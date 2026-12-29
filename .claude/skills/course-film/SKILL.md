---
name: course-film
description: Make or remake the narrated film of a course in this app, in Vietnamese and English, drawn by the same 3D code as the lessons. Use when asked for a course video, or when a change to the lessons made the film wrong ("làm video", "quay lại phim", "làm lại video khóa").
---

# Make a course film

The steps and commands are in "Make a course film" in [CONTRIBUTING.md](../../../CONTRIBUTING.md). Copy the shape of `tools/video/api-security/`. This page is what makes the film good.

## The story

- It follows the journey: one business, from small to large, one trouble after another. Same order as a lesson: trouble, a moment to think, fix, why.
- 6.5 to 8.5 minutes. Not every concept: the ones that carry the story. Leave out the rest.
- One idea per sentence. Everyday words first, the technical word after, and it is shown on screen when it is said.
- As few words on screen as possible: labels of one to three words, one line of caption.
- The last minute explains the whole course to a 7-year-old.

## The voice

- Offline voices only: VieNeu-TTS "Ngọc Huyền" for Vietnamese, Kokoro `af_heart` for English.
- **Never change the speed of the voice.** Time to think is silence: 0.6 to 0.9 seconds between sentences, 1.5 to 2.5 seconds after a trouble appears and after a fix.
- Listen to every clip. Redo the ones that are fast, slow or misread. Write names and numbers the way they are said, in `say.<lang>.json`.
- The English is its own script, not a translation read aloud.

## The picture

- Something moves on every sentence, and it is the thing being said.
- Run `drive.mjs <port> scan` until no label overlaps or leaves the frame, then look at stills of every beat in both languages.

## Finish

- Watch both films from start to end once, with sound.
- `courses/<id>/video/<lang>/` holds the segments, subtitles in both languages, chapters and poster. No file over 25 MiB.
- Open the film page in the app, on a phone size too: play, seek, switch subtitles, change chapter.
- Delete the raw frames in `tools/video/out/`. Keep the narration clips until the course is published.
