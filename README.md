# Xưởng hệ thống (System Workshop)

Learn software system design by building one, in 3D, and be ready for the whiteboard interview.

You run a small online tea shop. It starts as one web page and grows from 10 to 100 million customers. Every time it grows, something breaks. You look at the model, pick a fix, see what your choice does, and only then get the explanation.

**Live app:** https://xuong-he-thong.pages.dev
**Language:** the app is in Vietnamese, with the English term next to every concept. This README is in English.

![The journey: a running system in 3D with a problem to solve](docs/journey.png)

**A** Live numbers · **B** The block with the problem · **C** Your guess, before any explanation

## Why it exists

Most system design material gives the answer first: "use a cache", "add a load balancer". It is easy to read and hard to recall in an interview, because you never met the problem the tool solves.

This app turns the order around:

1. **Motivation**: customers arrive, numbers move.
2. **Problem**: a block turns red. You see where and why.
3. **Your guess**: pick a fix. A wrong pick changes the model too, so you see what it breaks.
4. **The fix**: the new block appears, with a real-life comparison and a short explanation.
5. **Recall**: one question, without looking. Wrong answers come back later.

## Teach it back: the Feynman loop

Knowing the word "sharding" is not the same as understanding it. Every concept has a **Dạy lại** (Teach back) tab built on the four steps of the Feynman technique:

1. **Learn** it by playing with the model.
2. **Tell** it to Na, a curious 7-year-old, in your own words. Rate how well you think you understand it first.
3. **Find the gaps.** Na asks about every technical word you used, then three follow-up questions that people often get wrong. What you miss is shown on the 3D model.
4. **Tell it again, shorter.** Two or three plain sentences. Then compare with one possible answer and rate yourself again.

The gaps you had come back in Review the next day, asked by Na. Each concept also has a *why does it have to exist* box that traces it back to ten root facts (one machine has a limit, distance costs time, any machine can die), so you can work the idea out instead of memorising it.

![Teaching a concept back to a seven-year-old](docs/teach.png)

**A** The four Feynman steps · **B** A hard word gets asked back · **C** Then she digs for gaps

What the research says: explaining to yourself is well supported ([meta-analysis of 64 studies](https://bps.org.uk/research-digest/self-explanation-powerful-learning-technique-according-meta-analysis-64-studies)). The four-step technique as a whole has not been tested in a large trial, only its parts.

## What is inside

| Section | What you do there |
| --- | --- |
| **Hành trình** (Journey) | 8 chapters, 44 steps. Build the system from one server to many regions. Chapters 2 to 8 end with a night shift: a mix of incidents to diagnose. |
| **Sổ tay** (Handbook) | 36 concepts, each with its own 3D model to play with, the trade-offs, typical numbers, a teach-back tab, interview follow-up questions and a quiz. |
| **Lab** | Build freely, raise the traffic and break things: kill a server, kill the database, slow down payments. Six missions with a goal and a budget. |
| **Phòng phỏng vấn** (Interview room) | 12 classic problems (URL shortener, news feed, chat, ticket sales and more) in the five steps of a real interview, with a whiteboard that checks your drawing. |
| **Ôn tập** (Review) | Spaced repetition cards, follow-up questions from Na, 36 incident cases, speaking practice, a mock test and the numbers worth remembering. |

Topics covered: client and server, databases, DNS, vertical and horizontal scaling, load balancing, stateless services, autoscaling, indexing, caching and invalidation, replication, sharding, SQL and NoSQL, object storage, CDN, message queues, pub/sub, idempotency, API gateway, rate limiting, timeout, retry, circuit breaker, transactions, failover and backup, CAP, quorum, distributed locks, saga, microservices, search, realtime, observability, deployment and multi-region.

## How to use it

1. Open the app and press **Bắt đầu** (Start). Nothing to install, no account.
2. Follow the journey in order. Tap any block in the model to see what it does. Drag to rotate, scroll or pinch to zoom.
3. At a red block, choose a fix before reading on. Guessing wrong is part of the exercise.
4. When a concept is new, open **Xem mô hình** (See the model) and play with its controls.
5. Then open **Dạy lại** (Teach back) and explain it to Na before moving on. Two minutes is enough.
6. Come back on another day and open **Ôn tập**. It shows the cards that are due and the ones you got wrong.
7. When you reach chapter 5 or so, try an easy problem in the interview room. Say your answers out loud before opening the sample ones.

A chapter takes about 10 to 15 minutes. Progress is saved in your browser, on that device only.

![A concept model: caching with its controls, explanation and tabs](docs/concept.png)

**A** Change things and watch the model · **B** What it does, in one line

![The interview room: a graded whiteboard](docs/interview.png)

**A** Building blocks · **B** Five steps of a real interview · **C** What your drawing leaves open

## Good to know

- Traffic, latency and cost figures are rounded estimates made to teach proportions. Do not use them for capacity planning.
- It needs a browser with WebGL. Without it, the text and questions still work.
- Works on phones, tablets and desktops, with mouse, touch or keyboard.

## Run it locally

There is no build step. Any static file server works:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Everything the app needs is in this folder; only the font comes from Google Fonts, and a system font takes over without it.

Run the checks with Node 22 or later:

```bash
for f in js/*.test.mjs js/*/*.test.mjs; do node "$f" || break; done
```

## How it is built

Plain ES modules, [three.js](https://threejs.org) for 3D and [Preact](https://preactjs.com) with htm for the interface. Every model is drawn in code, so there are no 3D files to download.

```
index.html        entry point and import map
css/              styles, one file per area
js/three/         renderer, camera, shared materials and the scene kit
js/world/         building blocks (server, database, cache...) and the live system model
js/journey/       chapters, steps, incident scenes
js/concepts/      36 concept models with their text and quizzes
js/teach/         teach-back steps, root facts, hard-word finder
js/lab/           load simulator and missions
js/interview/     problems, whiteboard and grading
js/review/        spaced repetition and incident cases
vendor/           three.js, Preact and htm
```

To stay smooth, the app uses one shared renderer, draws repeated objects in batches and lowers the resolution when a device cannot keep up. In headless Chrome on a Mac, once the resolution has settled (the first three seconds), 99% of frames took 6 ms or less on the heaviest screen and about 2 ms elsewhere, with the CPU slowed down four times for the phone-sized run. A 120 fps screen allows 8.3 ms.
