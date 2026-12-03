# Saans: Calm Prep

**Breathe first. Then begin.** A calm study companion for **DSA, LLD and HLD** interview preparation, by Vidyavantik.

Saans (Hindi for *breath*) helps students prepare steadily instead of anxiously: a short breathing practice before study, focused sessions with breath pauses, honest reflections, and spaced revisits so problems are actually remembered.

## What's new: built to stand out

Free tools give problems and explanations. Saans focuses on what makes people fail interviews: forgetting, freezing, and unpractised rounds.

1. **Re-solve until it sticks.** Every solved problem comes back for a from-scratch re-solve (blank editor) after 3, 7, 21 and 60 days. A clean re-solve moves it up the ladder; needing help sends it back to 3 days. Solving early doesn't count, because spacing is the point. Patterns turn "solid" only after a problem in them is re-solved cold.
2. **Hints in steps, with an independence score.** Each problem has a three-step hint ladder (nudge, direction, approach). Every hint and wrong submission lowers the attempt's independence score (0–100), which drives pattern strength instead of a solved count.
3. **Calm under pressure.** A four-level pressure ladder (untimed → timed → timed and spoken → full mock), unlocked by three calm wins. A tension check before and after every timed attempt, charted over time. A breathing reset before mocks, and a four-step "my mind went blank" routine (breathe, restate, brute force, smallest example) in every problem.
4. **Spoken practice with a rubric.** Levels 3 and 4 ask you to explain your approach out loud (voice dictation where available, or typing), then score you on clarifying, approach, code quality, testing and communication: by yourself, or by Claude when Saans runs as a Claude artifact.
5. **LLD labs with change requests.** Parking lot, library and cache: one program through three stages; each new requirement arrives after you pass the last, and earlier tests keep running. Optional design review by Claude.
6. **Machine coding rounds.** 90-minute, Flipkart-style rounds (expense sharing, snake and ladder, key-value store with transactions) with hidden test scripts and an evaluator rubric (structure, extensibility, edge cases, readability).
7. **HLD studio.** Requirements, an estimation checker (guess first, then check within 2×), a diagram drawn from `A -> B` flows, and three pushback questions per design with what strong answers mention. With Claude, it asks follow-ups on your own design and grades your answer.
8. **Your stories.** A STAR story bank with coverage across ten question areas, timed spoken practice with instant checks (I vs we, numbers, length, ending on a result) and likely follow-ups, and project deep-dive questions from your resume.
9. **A plan and readiness by round.** Pick the company type, level, date and daily hours; take a 45-minute placement check (two timed problems and eight quick questions); get a week-by-week plan, "today's three things", and a readiness score per round with the reason behind it.
10. **Engineering beyond interviews.** Debugging drills (fix failing code in JS or Python), code review practice (flag lines, compare with a senior's notes), concurrency questions, real SQL on an in-browser SQLite database, and spaced CS-basics cards (OS, DBMS, networks, LLD, HLD).

Claude features (rubric scoring, HLD follow-ups, design reviews, story and project questions) appear only when Saans runs as a Claude artifact; everything else works anywhere.

## Core features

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

It's a static site with no build step: `index.html`, `app.js` (core and practice judge), `studio.js` (mock ladder, labs, machine coding, HLD, stories, engineering, plan) and `content.js` (hints, labs, rounds, questions).

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

Serve it over HTTP (ES workers and SQLite need it). Host on GitHub Pages (public repo), Firebase Hosting, Netlify or any static host.

## Wellbeing note

The breathing exercises are for relaxation and focus, not medical treatment. If you feel dizzy, stop and breathe normally. For persistent anxiety, talk to someone you trust or call **Tele-MANAS (14416)**, India's free mental health helpline.

## Roadmap

- Server-side judge (Judge0) for C++ and Java, hidden tests on the server, and shared problems submitted by users with review

- Student accounts and sync across devices (Firebase)
- Mentor/teacher view of a cohort's readiness (with student consent)
- Hindi interface
- More labs, machine coding rounds and HLD designs
- C++ and Java via a server-side judge

---
Saans by Vidyavantik · Garhwa, Jharkhand
