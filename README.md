# Systems Workshop: learn in 3D

Interactive courses on how software systems work. You build one yourself on a 3D model, watch it break, pick a fix, and only then get the explanation.

**Open the app:** https://learn-in-3d.pages.dev
**Languages:** English and Vietnamese, for everything: text, 3D signs and videos.

![Choosing a course](docs/courses.webp)

**A** Continue where you stopped · **B** English or Vietnamese

## The courses

| Course | The story | What you learn |
| --- | --- | --- |
| [System design](https://learn-in-3d.pages.dev/en/system-design/) | A tea shop's website grows from 10 to 100 million customers. | Caching, load balancing, replication, sharding, queues, CAP, multi-region and more: 36 concepts, 39 steps. |
| [CI/CD](https://learn-in-3d.pages.dev/en/cicd/) | A bakery's app team grows from 1 to 300 people. | Git, pipelines, tests, artifacts, containers, canary and blue-green releases, supply chain, GitOps: 36 concepts, 43 steps. |
| [APIs and security](https://learn-in-3d.pages.dev/en/api-security/) | A locker rental company opens its API to a million customers, and to attackers. | REST, idempotency, webhooks, GraphQL, gRPC, OAuth, access control, common attacks, zero trust: 38 concepts, 46 steps. |

Free, no account, nothing to install. A chapter takes about 10 to 15 minutes. Each course also has a narrated video of the whole journey, in both languages, for the big picture before you start or a recap afterwards.

## Why it exists

Most material gives the answer first: "use a cache", "add a load balancer". It is easy to read and hard to recall later, because you never met the problem the tool solves. Here the order is turned around:

1. **Motivation**: customers arrive, numbers move.
2. **Problem**: a block turns red. You see where and why.
3. **Your guess**: pick a fix. A wrong pick changes the model too, so you see what it breaks.
4. **The fix**: the new block appears, with an everyday comparison and a short explanation.
5. **Recall**: one question, without looking. Wrong answers come back later.

![The journey: a running system with a problem to solve](docs/journey.webp)

**A** Live numbers · **B** The block with the problem · **C** Your guess comes first

## What every course has

| Section | What you do there |
| --- | --- |
| **Journey** | 8 chapters. Build the system step by step. Most chapters end with a night shift: a mix of incidents to diagnose. |
| **Handbook** | Every concept with its own 3D model to play with, trade-offs, typical numbers, a teach-back tab, interview questions and a quiz. |
| **Lab** | Build freely and break things on purpose. Missions with a goal and a budget. |
| **Interview room** | 12 design problems in the five steps of a real interview, with a whiteboard that checks your drawing. |
| **Review** | Spaced repetition, follow-up questions, incident cases, speaking practice, a mock test and the numbers worth remembering. |

![A concept with its 3D model](docs/concept.webp)

**A** Change things and watch · **B** Learn it, teach it, get quizzed

![The interview room: a graded whiteboard](docs/interview.webp)

**A** Building blocks · **B** The five steps of a real interview · **C** What your drawing leaves open

## Teach it back: the Feynman loop

Knowing the word "sharding" is not the same as understanding it. Every concept has a **Teach it** tab built on the four steps of the Feynman technique:

1. **Learn** it by playing with the model.
2. **Tell** it to Na, a curious 7-year-old, in your own words. First rate how well you think you understand it.
3. **Find the gaps.** Na asks about every technical word you used, then three follow-up questions people often get wrong. What you miss is shown on the 3D model.
4. **Tell it again, shorter.** Then compare with one possible answer and rate yourself again.

The gaps come back in Review the next day. Each concept also has a *why do we need it* box that traces it back to ten root facts, so you can work the idea out instead of memorising it.

![Teaching a concept back to a seven-year-old](docs/teach.webp)

**A** The four Feynman steps · **B** A hard word gets asked back

Explaining to yourself is well supported by research ([meta-analysis of 64 studies](https://bps.org.uk/research-digest/self-explanation-powerful-learning-technique-according-meta-analysis-64-studies)). The four-step technique as a whole has not been tested in a large trial, only its parts.

## Good to know

- The app opens in your language, based on your browser settings and time zone. The VI / EN switch at the top changes it, and your choice is remembered.
- Progress is saved in your browser, on that device only.
- Traffic, latency and cost figures are rounded estimates made to teach proportions. Do not use them for capacity planning.
- It works on phones, tablets and desktops, with mouse, touch or keyboard. It needs a browser with WebGL; without it, the text and questions still work.

## Run it locally

There is no build step to run the app. Any static file server works:

```bash
npm start
```

Then open http://localhost:8080. Everything the app needs is in this folder; only the font comes from Google Fonts, and a system font takes over without it.

## How it is built

Plain ES modules, [three.js](https://threejs.org) for 3D and [Preact](https://preactjs.com) with htm for the interface. Every model is drawn in code, so there are no 3D files to download.

```
js/          the engine every course shares: 3D stage, journey, handbook, lab, interview, review, video
courses/     one folder per course: its concepts, models, chapters, problems, thumbnails and videos
i18n/en/     the English translation tables
en/  vi/     the pages of each language, generated from the above
tools/       build, translation, tests, thumbnails and the video pipeline
```

All courses run on the same engine, so a new course is a folder of content plus one line in a list. Every lesson follows [one standard](docs/LESSON.md), which the tests check. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to add a course, translate it, and make its video.

To stay smooth, the app uses one shared renderer, draws repeated objects in batches and lowers the resolution when a device cannot keep up. In headless Chrome on a Mac, 99% of frames took under 4 ms on every screen measured, with the CPU slowed down four times for the phone-sized run. A 120 fps screen allows 8.3 ms.
