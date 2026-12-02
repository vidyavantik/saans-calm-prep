# Saans: Calm Prep

**Breathe first. Then begin.** A calm study companion for **DSA, LLD and HLD** interview preparation, by Vidyavantik.

Saans (Hindi for *breath*) helps students prepare steadily instead of anxiously: a short breathing practice before study, focused sessions with breath pauses, honest reflections, and spaced revisits so problems are actually remembered.

## Features

- **Breathing orb:** guided *cyclic sighing* (two breaths in, one long breath out) or *slow 4–6* breathing, for 1, 3 or 5 minutes. A floating "Breathe 1 min" button stays in reach while studying.
- **Focus sessions:** pick DSA, LLD or HLD, set one intention, choose 25/40/50 minutes. Each session starts with a one-minute settling breath and can pause for three breaths every 20 or 30 minutes. It ends with a two-line reflection and a calm rating.
- **DSA log:** log problems from any list (NeetCode, Striver, LeetCode, etc.) with pattern, outcome, main mistake and the key idea in your own words.
- **Spaced revisits:** problems come back after 1, 3 or 7+ days depending on how the last attempt went.
- **Pattern strength:** 17 DSA patterns with strength from your latest attempts.
- **Practice judge (LeetCode-style):** 20 classic problems across the main patterns, each with a statement, examples, constraints and a hint.
  - Write code in **JavaScript or Python**, **Run** it on the sample tests, then **Submit** against all tests, including large hidden ones that catch slow solutions.
  - Verdicts: Accepted, Wrong Answer, Runtime Error, Time Limit Exceeded, Compile Error. The first failing test is shown with input, expected output, your output and anything you printed.
  - Try your own input, keep your code per problem and language, and see your submission history.
  - Accepted problems go straight into the DSA log with a revisit date (sooner if you opened the hint).
  - After two misses in a row, Saans suggests three slow breaths before trying again.
  - **Add your own problem** with a statement, function name and JSON test cases; it works with Run and Submit too.
- **LLD and HLD frameworks:** 10 classic problems each. Tick the steps you can explain aloud (requirements, classes, patterns… / estimates, APIs, data model, deep dives, trade-offs), rate confidence 1–5, keep notes.
- **Insights:** readiness for DSA/LLD/HLD, focus and breathing minutes this week, calm trend after sessions, weakest patterns and most common mistakes. Compared only with your own past.
- **Private by design:** all data stays in the browser (localStorage). Copy a backup or restore from a file.

## How the judge works

Code runs **in the student's browser**, so there is no server to pay for:
- JavaScript runs in a Web Worker with a time limit per test (2.5 s).
- Python runs in a Web Worker using [Pyodide](https://pyodide.org) (CPython compiled to WebAssembly), loaded once from the jsDelivr CDN (about 10 MB, then cached). Time limit 8 s per test.
- Expected answers come from reference solutions in the page; large hidden tests are generated with a fixed seed.

Limits of this approach: the tests live in the page, so a determined student could read them, and C++/Java are not supported. For a public platform with leaderboards, add a server-side judge (for example self-hosted [Judge0](https://github.com/judge0/judge0) on a small VM) and keep hidden tests on the server.

## Run it

It's a single static file with no build step.

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

Or just open `index.html` in a browser. Host on GitHub Pages (public repo), Firebase Hosting, Netlify or any static host.

## Wellbeing note

The breathing exercises are for relaxation and focus, not medical treatment. If you feel dizzy, stop and breathe normally. For persistent anxiety, talk to someone you trust or call **Tele-MANAS (14416)**, India's free mental health helpline.

## Roadmap

- Server-side judge (Judge0) for C++ and Java, hidden tests on the server, and shared problems submitted by users with review

- Student accounts and sync across devices (Firebase)
- Mock interview timer with a breath check-in before and after
- Mentor/teacher view of a cohort's readiness (with student consent)
- Hindi interface
- Gentle daily plan suggestions from weak patterns and due revisits

---
Saans by Vidyavantik · Garhwa, Jharkhand
