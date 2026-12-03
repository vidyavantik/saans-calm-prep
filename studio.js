/* Saans studio: Mock ladder, LLD labs, machine coding, HLD studio, Stories, Engineering, Plan and readiness.
   Loaded before app.js; everything here reads the shared API (window.SAANS) at call time. */
(() => {
const SA = window.SAANS = window.SAANS || {views: {}, after: {}};
SA.views = SA.views || {}; SA.after = SA.after || {};
const C = window.SAANS_CONTENT || {};
const $ = s => document.querySelector(s);
const E = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const ST = () => { const s = SA.S; s.studio = s.studio || {}; return s.studio; };
const bucket = (k, d) => { const st = ST(); if (st[k] == null) st[k] = d; return st[k]; };
const save = () => SA.save();
const pct = x => Math.round(Math.max(0, Math.min(1, x)) * 100);
const words = s => (String(s || "").match(/\S+/g) || []).length;
const seg = (act, items, cur, extra = "") => `<div class="seg" role="group">${items.map(([v, l]) => `<button type="button" data-st="${act}" data-v="${E(v)}" ${extra} aria-pressed="${String(cur) === String(v)}">${E(l)}</button>`).join("")}</div>`;
const sub = (key, tabs, cur) => `<div class="subtabs" role="tablist">${tabs.map(([v, l]) => `<button type="button" role="tab" data-st="tab" data-k="${key}" data-v="${v}" aria-selected="${cur === v}">${E(l)}</button>`).join("")}</div>`;
const micBtn = target => `<button class="btn small" data-mic="${target}" data-st="mic" data-needs="dict"${SA.DICT ? "" : " hidden"}>Speak</button>`;
const aiBtn = (act, label, extra = "") => `<button class="btn" data-st="${act}" data-needs="ai"${SA.AI ? "" : " hidden"} ${extra}>${label}</button>`;
const statusTag = v => v >= 75 ? `<span class="tag ok">Ready</span>` : v >= 45 ? `<span class="tag mid">Getting there</span>` : `<span class="tag weak">Not yet</span>`;
function aiErr(err) { return err && err.code === "not_granted" ? "Claude isn't allowed on this page. The rest works without it." : err && err.code === "rate_limited" ? "Too many requests just now. Try again in a minute." : "Couldn't reach Claude right now."; }

/* ======================= reference solutions ======================= */
const LAB_REF = {
 parking(lines) {
  const out = []; let spots = {S: [], M: [], L: [], E: []}, cars = new Map(), pass = new Set(), earned = 0;
  const RATE = {BIKE: 10, CAR: 20, TRUCK: 50, EV: 20}, FIT = {BIKE: ["S", "M", "L"], CAR: ["M", "L"], TRUCK: ["L"], EV: ["E", "M", "L"]};
  for (const ln of lines) { const t = ln.trim().split(/\s+/), c = t[0];
   if (c === "CREATE") { const n = t.slice(1).map(Number); spots = {S: Array(n[0] || 0).fill(null), M: Array(n[1] || 0).fill(null), L: Array(n[2] || 0).fill(null), E: Array(n[3] || 0).fill(null)}; cars = new Map(); out.push("CREATED"); }
   else if (c === "PARK") { const [, pl, ty] = t; if (cars.has(pl)) { out.push("ALREADY PARKED"); continue; } let got = null; for (const k of FIT[ty] || []) { const i = spots[k].indexOf(null); if (i >= 0) { spots[k][i] = pl; got = [k, i]; break; } } if (!got) { out.push("FULL"); continue; } cars.set(pl, {ty, k: got[0], i: got[1]}); out.push(got[0] + (got[1] + 1)); }
   else if (c === "LEAVE") { const v = cars.get(t[1]); if (!v) { out.push("NOT FOUND"); continue; } const h = Math.max(1, +t[2]); const fee = (pass.has(t[1]) ? 0 : RATE[v.ty] * h) + (v.k === "E" ? 15 * h : 0); spots[v.k][v.i] = null; cars.delete(t[1]); earned += fee; out.push("FEE " + fee); }
   else if (c === "STATUS") { const f = k => spots[k].filter(x => x === null).length + "/" + spots[k].length; out.push(`S ${f("S")} M ${f("M")} L ${f("L")}` + (spots.E.length ? ` E ${f("E")}` : "")); }
   else if (c === "PASS") { pass.add(t[1]); out.push("PASS ADDED"); }
   else if (c === "EARNINGS") out.push("EARNED " + earned);
  }
  return out;
 },
 library(lines) {
  const out = [], books = new Map(), loans = new Map(), tier = new Map(), queue = new Map();
  const T = {BASIC: {lim: 2, days: 14, rate: 5}, PREMIUM: {lim: 5, days: 28, rate: 2}};
  const B = id => { if (!books.has(id)) books.set(id, {free: 0, holds: []}); return books.get(id); };
  const L = m => { if (!loans.has(m)) loans.set(m, new Map()); return loans.get(m); };
  for (const ln of lines) { const t = ln.trim().split(/\s+/), c = t[0];
   if (c === "ADD") { B(t[1]).free += +t[2]; out.push("ADDED"); }
   else if (c === "MEMBER") { tier.set(t[1], t[2]); out.push("REGISTERED"); }
   else if (c === "BORROW") { const [, m, b, d] = t, ml = L(m), tr = T[tier.get(m) || "BASIC"] || T.BASIC, bk = B(b);
    if (ml.has(b)) out.push("ALREADY HAS"); else if (ml.size >= tr.lim) out.push("LIMIT");
    else { const hi = bk.holds.indexOf(m); if (hi >= 0) bk.holds.splice(hi, 1); else if (bk.free > 0) bk.free--; else { out.push("UNAVAILABLE"); continue; } ml.set(b, {due: +d + tr.days, rate: tr.rate}); out.push("OK"); } }
   else if (c === "RETURN") { const [, m, b, d] = t, ml = L(m), x = ml.get(b); if (!x) { out.push("NOT BORROWED"); continue; } ml.delete(b); out.push("FINE " + Math.max(0, +d - x.due) * x.rate); const q = queue.get(b) || [], bk = B(b); if (q.length) bk.holds.push(q.shift()); else bk.free++; }
   else if (c === "AVAILABLE") out.push(String(books.has(t[1]) ? books.get(t[1]).free : 0));
   else if (c === "RESERVE") { const [, m, b] = t, bk = B(b); if (!queue.has(b)) queue.set(b, []); const q = queue.get(b); if (bk.free > 0) out.push("AVAILABLE NOW"); else if (q.includes(m)) out.push("ALREADY RESERVED"); else { q.push(m); out.push("RESERVED"); } }
  }
  return out;
 },
 cache(lines) {
  const out = []; let cap = 0, now = 0, tick = 0, pol = "LRU", hits = 0, miss = 0, ev = 0, m = new Map();
  const purge = () => { for (const [k, e] of m) if (e.exp != null && now >= e.exp) m.delete(k); };
  for (const ln of lines) { const t = ln.trim().split(/\s+/), c = t[0]; purge();
   if (c === "CAP") { cap = +t[1]; m = new Map(); out.push("OK"); }
   else if (c === "TIME") { now = Math.max(now, +t[1]); out.push("OK"); }
   else if (c === "PUT") { const [, k, v, ttl] = t, exp = ttl != null ? now + +ttl : null; tick++;
    if (m.has(k)) { const e = m.get(k); Object.assign(e, {v, exp, last: tick}); e.uses++; out.push("OK"); }
    else { let msg = "OK"; if (cap > 0 && m.size >= cap) { let vk = null, ve = null; for (const [kk, e] of m) if (!ve || (pol === "LFU" ? (e.uses < ve.uses || (e.uses === ve.uses && e.last < ve.last)) : e.last < ve.last)) { vk = kk; ve = e; } m.delete(vk); ev++; msg = "OK EVICTED " + vk; } if (cap > 0) m.set(k, {v, exp, uses: 1, last: tick}); out.push(msg); } }
   else if (c === "GET") { const e = m.get(t[1]); if (e) { hits++; e.uses++; e.last = ++tick; out.push(e.v); } else { miss++; out.push("MISS"); } }
   else if (c === "SIZE") out.push(String(m.size));
   else if (c === "STATS") out.push(`HITS ${hits} MISSES ${miss} EVICTIONS ${ev}`);
   else if (c === "POLICY") { pol = t[1] === "LFU" ? "LFU" : "LRU"; out.push("OK"); }
  }
  return out;
 }
};
const MC_REF = {
 splitwise(lines) {
  const out = [], bal = new Map();
  const add = (d, c, p) => { if (d === c || !p) return; const [x, y, s] = d < c ? [d, c, 1] : [c, d, -1]; const k = x + "|" + y; bal.set(k, (bal.get(k) || 0) + s * p); };
  const paise = s => Math.round(parseFloat(s) * 100), fmt = p => p % 100 === 0 ? String(p / 100) : (p / 100).toFixed(2);
  const show = u => { const rows = []; for (const [k, v] of bal) { if (!v) continue; const [x, y] = k.split("|"); const r = v > 0 ? [x, y, v] : [y, x, -v]; if (!u || r[0] === u || r[1] === u) rows.push(r); } rows.sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0); if (!rows.length) out.push("No balances"); else rows.forEach(r => out.push(`${r[0]} owes ${r[1]}: ${fmt(r[2])}`)); };
  for (const ln of lines) { const t = ln.trim().split(/\s+/);
   if (t[0] === "SHOW") show(t[1]);
   else if (t[0] === "EXPENSE") { const payer = t[1], amt = paise(t[2]), n = +t[3], us = t.slice(4, 4 + n), type = t[4 + n], vals = t.slice(5 + n); let sh;
    if (type === "EQUAL") { const b = Math.floor(amt / n), r = amt - b * n; sh = us.map((_, i) => b + (i < r ? 1 : 0)); }
    else if (type === "EXACT") { sh = vals.map(paise); if (sh.length !== n || sh.reduce((a, b) => a + b, 0) !== amt) { out.push("INVALID"); continue; } }
    else if (type === "PERCENT") { const ps = vals.map(Number); if (ps.length !== n || Math.abs(ps.reduce((a, b) => a + b, 0) - 100) > 1e-9) { out.push("INVALID"); continue; } sh = ps.map(p => Math.round(amt * p / 100)); sh[0] += amt - sh.reduce((a, b) => a + b, 0); }
    else { out.push("INVALID"); continue; }
    us.forEach((u, i) => add(u, payer, sh[i])); }
  }
  return out;
 },
 snakes(lines) {
  const out = [], jump = new Map(), players = [], pos = new Map(); let turn = 0, over = false;
  for (const ln of lines) { const t = ln.trim().split(/\s+/);
   if (t[0] === "SNAKE" || t[0] === "LADDER") jump.set(+t[1], +t[2]);
   else if (t[0] === "PLAYER") { players.push(t[1]); pos.set(t[1], 0); }
   else if (t[0] === "ROLL") { if (over || !players.length) { out.push("GAME OVER"); continue; } const name = players[turn % players.length]; turn++; const a = pos.get(name), n = +t[1]; let b = a + n; if (b > 100) b = a; let g = 0; while (jump.has(b) && g++ < 100) b = jump.get(b); pos.set(name, b); out.push(`${name} rolled a ${n} and moved from ${a} to ${b}`); if (b === 100) { out.push(`${name} wins the game`); over = true; } }
  }
  return out;
 },
 kvstore(lines) {
  const out = [], data = new Map(), cnt = new Map(), tx = [];
  const raw = (k, v) => { const old = data.has(k) ? data.get(k) : null; if (old !== null) cnt.set(old, cnt.get(old) - 1); if (v === null) data.delete(k); else { data.set(k, v); cnt.set(v, (cnt.get(v) || 0) + 1); } };
  const setv = (k, v) => { if (tx.length) { const top = tx[tx.length - 1]; if (!top.has(k)) top.set(k, data.has(k) ? data.get(k) : null); } raw(k, v); };
  for (const ln of lines) { const t = ln.trim().split(/\s+/);
   if (t[0] === "SET") setv(t[1], t[2]);
   else if (t[0] === "GET") out.push(data.has(t[1]) ? data.get(t[1]) : "NULL");
   else if (t[0] === "DELETE") { if (data.has(t[1])) setv(t[1], null); }
   else if (t[0] === "COUNT") out.push(String(cnt.get(t[1]) || 0));
   else if (t[0] === "BEGIN") tx.push(new Map());
   else if (t[0] === "ROLLBACK") { if (!tx.length) out.push("NO TRANSACTION"); else for (const [k, v] of tx.pop()) raw(k, v); }
   else if (t[0] === "COMMIT") { if (!tx.length) out.push("NO TRANSACTION"); else tx.length = 0; }
  }
  return out;
 }
};
const DEBUG_REF = {
 "lower-bound": (a, t) => { let lo = 0, hi = a.length; while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] < t) lo = m + 1; else hi = m; } return lo; },
 "merge-meetings": ms => { const s = ms.map(x => [...x]).sort((p, q) => p[0] - q[0]), o = []; for (const [a, b] of s) { if (o.length && a <= o[o.length - 1][1]) o[o.length - 1][1] = Math.max(o[o.length - 1][1], b); else o.push([a, b]); } return o; },
 "lru-run": (cap, ops) => { const m = new Map(), o = []; for (const op of ops) { if (op[0] === "get") { if (m.has(op[1])) { const v = m.get(op[1]); m.delete(op[1]); m.set(op[1], v); o.push(v); } else o.push(-1); } else { if (m.has(op[1])) m.delete(op[1]); else if (m.size >= cap) m.delete(m.keys().next().value); m.set(op[1], op[2]); } } return o; },
 "top-words": (text, k) => { const c = new Map(); for (const w of String(text).toLowerCase().match(/[a-z]+/g) || []) c.set(w, (c.get(w) || 0) + 1); return [...c.keys()].sort((a, b) => c.get(b) - c.get(a) || (a < b ? -1 : 1)).slice(0, k); }
};

/* ======================= shared code runner (command programs) ======================= */
const STARTER = {
 javascript: "// Read every command and return the output lines, in order.\n// Keep parsing separate from the logic, so change requests stay small.\nfunction main(lines) {\n  const out = [];\n  for (const line of lines) {\n    const [cmd, ...args] = line.trim().split(/\\s+/);\n    // handle each command here\n  }\n  return out;\n}\n",
 python: "# Read every command and return the output lines, in order.\n# Keep parsing separate from the logic, so change requests stay small.\ndef main(lines):\n    out = []\n    for line in lines:\n        cmd, *args = line.split()\n        # handle each command here\n    return out\n"
};
const progOf = id => ({id: "prog-" + id, title: id, fn: "main", py: "main", params: ["lines"], cmp: "exact"});
function langPick(id) { const l = SA.PR.lang; return `<label for="${id}" class="row" style="gap:8px;font-weight:600">Language<select id="${id}" data-st="lang" style="width:auto"><option value="javascript"${l === "javascript" ? " selected" : ""}>JavaScript</option><option value="python"${l === "python" ? " selected" : ""}>Python 3</option></select></label>`; }
function lineDiff(exp, got) {
 if (!Array.isArray(got)) return `<pre class="ex">Your main() returned ${E(SA.showV(got))}, not a list of lines.</pre>`;
 const n = Math.max(exp.length, got.length); let first = -1; for (let i = 0; i < n; i++) if (String(exp[i]) !== String(got[i])) { first = i; break; }
 if (first < 0) return "";
 const from = Math.max(0, first - 2), to = Math.min(n, first + 4);
 const rows = []; for (let i = from; i < to; i++) { const ok = String(exp[i]) === String(got[i]); rows.push(`<tr class="${ok ? "" : "diffbad"}"><td class="muted">${i + 1}</td><td>${E(exp[i] ?? "—")}</td><td>${E(got[i] ?? "—")}</td></tr>`); }
 return `<div class="scroll"><table class="difft"><thead><tr><th>#</th><th>Expected</th><th>Your output</th></tr></thead><tbody>${rows.join("")}</tbody></table></div>`;
}
async function runProgram(id, code, scripts, ref, outEl, label) {
 const p = progOf(id), lang = SA.PR.lang, tests = scripts.map(s => [s]), exp = scripts.map(s => ref(s));
 outEl.innerHTML = `<p class="muted">Running ${scripts.length} script${scripts.length > 1 ? "s" : ""}…</p>`;
 const res = await SA.judge(p, lang, code, tests, msg => { outEl.innerHTML = `<p class="muted">${E(msg)}</p>`; });
 const o = SA.judgeOutcome(p, tests, exp, res);
 let html = `<div class="verdict ${o.v === "Accepted" ? "ok" : "bad"}"><b>${o.v === "Accepted" ? "All passing" : E(o.v)}</b><span>${o.passed} of ${o.total} ${label || "scripts"}</span></div>`;
 if (res.ce) html += `<pre class="ex">${E(res.ce)}</pre>`;
 else if (o.first >= 0) { const r = res.results[o.first]; html += `<p class="small" style="margin:6px 0 0">First failing script: #${o.first + 1} (${scripts[o.first].length} commands)</p>` + (!r ? `<p class="small muted">Stopped: it took too long.</p>` : r.ok ? lineDiff(exp[o.first], r.got) : `<pre class="ex">Error: ${E(r.error)}</pre>`) + (r && r.logs ? `<pre class="ex">Printed:\n${E(String(r.logs).slice(0, 600))}</pre>` : ""); }
 outEl.innerHTML = html;
 return o;
}

/* ======================= MOCK: pressure ladder ======================= */
const LEVELS = [
 {n: 1, mode: "free", title: "Untimed", text: "Solve calmly with hints available. Build the habit of a clean first solve."},
 {n: 2, mode: "timed", title: "Timed", text: "A clock is on: 15 minutes for Easy, 25 for Medium. Hints still allowed."},
 {n: 3, mode: "talk", title: "Timed and spoken", text: "Say your approach out loud while you work, like an interviewer is listening. Scored on a rubric."},
 {n: 4, mode: "mock", title: "Full mock", text: "Breathe first, then a timed, spoken round with no hints, and interviewer-style feedback at the end."}
];
const calmWin = a => a.v === "Accepted" && (a.post == null || a.post <= 3);
function ladderState() {
 const A = SA.S.attempts || [];
 return LEVELS.map((L, i) => { const wins = A.filter(a => a.mode === L.mode && calmWin(a)).length; return {...L, wins: Math.min(3, wins), done: wins >= 3}; });
}
function curLevel(L) { L = L || ladderState(); let hi = 0; L.forEach(x => { if (x.done) hi = x.n; }); return (L.find(x => x.n > hi && !x.done) || L[3]).n; }
function suggestProblem() {
 const P = SA.PROBS, S = SA.S;
 const due = S.problems.filter(e => e.next <= SA.today()).map(e => SA.practiceFor(e.name)).find(Boolean);
 if (due) return due.id;
 const st = SA.patternStats(), weak = st.filter(s => s.count && s.strength < .7).map(s => s.name);
 const unsolved = P.filter(p => !SA.PR.solved[p.id]);
 return (unsolved.find(p => weak.includes(p.pattern)) || unsolved[0] || P[0]).id;
}
function tensionChart(list) {
 const data = list.filter(a => a.pre && a.post).slice(-12);
 if (data.length < 2) return `<p class="muted" style="margin:0">After two timed attempts with a before and after check, you'll see how your tension changes here.</p>`;
 const W = 560, H = 190, l = 92, r = 14, t = 12, b = 30, x = i => l + i * (W - l - r) / (data.length - 1), y = v => t + (v - 1) * (H - t - b) / 4;
 const lines = data.map((a, i) => `<line x1="${x(i)}" x2="${x(i)}" y1="${y(a.pre)}" y2="${y(a.post)}" stroke="var(--line)" stroke-width="3"/>`).join("");
 const dots = data.map((a, i) => `<circle cx="${x(i)}" cy="${y(a.pre)}" r="5" fill="var(--coral)"><title>Before: ${SA.TENSE[a.pre - 1]}</title></circle><circle cx="${x(i)}" cy="${y(a.post)}" r="5" fill="var(--sage)"><title>After: ${SA.TENSE[a.post - 1]}</title></circle>`).join("");
 const grid = [1, 3, 5].map(v => `<line x1="${l}" x2="${W - r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-dasharray="3 4"/><text x="${l - 8}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="var(--muted)">${SA.TENSE[v - 1]}</text>`).join("");
 const avg = k => (data.reduce((s, a) => s + a[k], 0) / data.length).toFixed(1);
 return `<div class="scroll"><svg viewBox="0 0 ${W} ${H}" class="tchart" role="img" aria-label="Tension before and after each timed attempt">${grid}${lines}${dots}<text x="${l}" y="${H - 8}" font-size="12" fill="var(--muted)">${SA.nice(data[0].date)}</text><text x="${W - r}" y="${H - 8}" font-size="12" fill="var(--muted)" text-anchor="end">${SA.nice(data[data.length - 1].date)}</text></svg></div>
 <p class="small" style="margin:0"><span class="dot" style="background:var(--coral)"></span> Before ${avg("pre")} &nbsp; <span class="dot" style="background:var(--sage)"></span> After ${avg("post")} <span class="muted">(1 calm, 5 very tense)</span></p>`;
}
SA.views.mock = () => {
 const L = ladderState(), cur = curLevel(L), pick = ST().mockPick || suggestProblem(), A = (SA.S.attempts || []).slice().reverse();
 const resets = (SA.S.attempts || []).filter(a => a.blank), after = resets.filter(a => a.v === "Accepted").length;
 return `${SA.exampleBar()}<div class="head" style="margin-top:${SA.S.example ? "18px" : "0"}"><div><h2>Practise under gentle pressure</h2><p class="muted" style="margin:4px 0 0">Raise the pressure one step at a time. Move up after three calm wins: accepted, and no more than a bit tense afterwards.</p></div>
  <label for="mk-pick" class="row" style="gap:8px;font-weight:600">Problem<select id="mk-pick" data-st="mockpick" style="width:auto">${SA.allProbs().map(p => `<option value="${E(p.id)}"${p.id === pick ? " selected" : ""}>${E(p.title)}${SA.PR.solved[p.id] ? " ✓" : ""}</option>`).join("")}</select></label></div>
 <div class="ladder">${L.map(x => { const state = x.n === cur ? "cur" : x.done || x.n < cur ? "done" : "next"; return `<article class="card lstep ${state}"><div class="head"><span class="lnum">Level ${x.n}</span>${x.n === cur ? `<span class="tag mid">You are here</span>` : x.done ? `<span class="tag ok">Done</span>` : x.n < cur ? `<span class="tag ok">Passed</span>` : ""}</div><h3>${x.title}</h3><p class="small muted" style="margin:0">${x.text}</p>
  <div class="row" style="justify-content:space-between"><span class="pips" aria-label="${x.wins} of 3 calm wins">${[0, 1, 2].map(i => `<i class="${i < x.wins ? "on" : ""}"></i>`).join("")}</span><button class="btn ${x.n === cur ? "primary" : ""}" data-st="mockgo" data-mode="${x.mode}">${x.n > cur ? "Try early" : "Start"}</button></div></article>`; }).join("")}</div>
 <div class="grid2" style="margin-top:24px">
  <section class="card"><h3>Tension before and after</h3>${tensionChart(SA.S.attempts || [])}<p class="small muted" style="margin:0">The goal isn't zero nerves. It's a smaller gap between before and after, and a fast recovery.</p></section>
  <section class="card"><h3>When your mind went blank</h3><p class="big" style="margin:0">${resets.length}</p><p class="small muted" style="margin:0">${resets.length ? `times you used the four-step reset. You still solved the problem ${after} of those times.` : "The reset (breathe, say it in one line, brute force, smallest example) is one tap away in every problem."}</p>
   <h3 style="margin-top:6px">Recent rounds</h3>${A.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Date</th><th>Problem</th><th>Level</th><th>Result</th><th>Before → after</th><th>Rubric</th></tr></thead><tbody>${A.slice(0, 8).map(a => { const rv = a.rubric ? Object.values(a.rubric.scores) : null; return `<tr><td data-l="Date">${SA.nice(a.date)}</td><td data-l="Problem">${E(a.title)}</td><td data-l="Level">${E((SA.MODE[a.mode] || {}).label || a.mode)}</td><td data-l="Result"><span class="${a.v === "Accepted" ? "okt" : "badt"}">${E(a.v)}</span>${a.v === "Accepted" ? ` · ${a.ind}` : ""}</td><td data-l="Before → after">${a.pre ? a.pre : "—"} → ${a.post ? a.post : "—"}</td><td data-l="Rubric">${rv ? (rv.reduce((s, v) => s + v, 0) / rv.length).toFixed(1) + "/4" : "—"}</td></tr>`; }).join("")}</tbody></table></div>` : `<p class="muted" style="margin:0">No rounds yet.</p>`}</section>
 </div>`;
};

/* ======================= LLD: labs, machine coding, concept cards ======================= */
const labS = id => { const L = bucket("labs", {}); return L[id] || (L[id] = {code: {}, passed: 0, view: 0, review: ""}); };
const mcS = id => { const M = bucket("mc", {}); return M[id] || (M[id] = {code: {}, start: null, end: null, best: 0, runs: 0, result: null}); };
SA.views.lld = () => {
 const st = ST(), tab = st.lldTab || "labs";
 let body = "";
 if (tab === "labs") body = st.labOpen ? vLab(C.LABS.find(l => l.id === st.labOpen)) : vLabList();
 else if (tab === "mc") body = st.mcOpen ? vMC(C.MC.find(m => m.id === st.mcOpen)) : vMCList();
 else body = SA.vDesign("lld", true);
 return `${SA.exampleBar()}<div class="head" style="margin:${SA.S.example ? "18px" : "0"} 0 14px"><h2>Low-level design</h2>${sub("lldTab", [["labs", "Labs with change requests"], ["mc", "Machine coding rounds"], ["cards", "Concept cards"]], tab)}</div>${body}`;
};
function vLabList() {
 return `<p class="muted" style="margin:0 0 14px">Each lab is one program. Write it, pass the tests, and then a change request arrives, just like in an LLD interview. Your old tests keep running, so a design that absorbs change wins.</p>
 <div class="dcards">${C.LABS.map(l => { const s = labS(l.id); return `<article class="card"><div class="head"><h3>${E(l.title)}</h3><span class="tag ${s.passed >= l.stages.length ? "ok" : s.passed ? "mid" : ""}">${s.passed} of ${l.stages.length} stages</span></div><p class="small muted" style="margin:0">${E(l.blurb)}</p>
  <div class="stagebar">${l.stages.map((_, i) => `<i class="${i < s.passed ? "on" : ""}"></i>`).join("")}</div><button class="btn primary" data-st="labopen" data-id="${l.id}">${s.passed ? "Continue" : "Start lab"}</button></article>`; }).join("")}</div>`;
}
function cmdTable(cmds) { return `<div class="scroll"><table class="cmdt"><tbody>${cmds.map(([c, d]) => `<tr><td><code>${E(c)}</code></td><td>${E(d)}</td></tr>`).join("")}</tbody></table></div>`; }
function vLab(lab) {
 const s = labS(lab.id), lang = SA.PR.lang, unlocked = Math.min(s.passed, lab.stages.length - 1), v = Math.min(s.view, unlocked), stg = lab.stages[v];
 const sampleOut = LAB_REF[lab.id](stg.sample);
 return `<div class="row" style="justify-content:space-between;margin-bottom:12px"><button class="btn small" data-st="labback">← All labs</button><div class="stagebar big">${lab.stages.map((x, i) => `<button class="${i < s.passed ? "on" : ""}" data-st="labview" data-i="${i}" ${i > unlocked ? "disabled" : ""} aria-pressed="${i === v}">Stage ${i + 1}${i < s.passed ? " ✓" : i > unlocked ? " · locked" : ""}</button>`).join("")}</div></div>
 <div class="pv">
  <section class="card stmt">${v > 0 ? `<span class="tag mid">Change request</span>` : ""}<h2 style="font-size:24px">${E(lab.title)}: ${E(stg.title)}</h2>
   ${stg.brief.map(x => `<p>${E(x)}</p>`).join("")}
   <b>Commands</b>${cmdTable(stg.cmds)}
   <div class="grid2" style="gap:12px"><div><b>Sample input</b><pre class="ex">${E(stg.sample.join("\n"))}</pre></div><div><b>Sample output</b><pre class="ex">${E(sampleOut.join("\n"))}</pre></div></div>
   ${v < s.passed ? `<div class="note"><b>Design check.</b> Did this stage need edits in many places, or mostly new code? If a new vehicle type, tier or policy meant touching every function, that's what interviewers notice.</div>` : ""}
   ${s.passed > 0 ? `<div class="row">${aiBtn("labreview", "Ask Claude to review my design")}</div><div id="labrev">${s.review ? `<div class="note">${E(s.review).replace(/\n/g, "<br>")}</div>` : ""}</div>` : ""}
  </section>
  <section class="card ide">
   <div class="row" style="justify-content:space-between">${langPick("lab-lang")}<span class="muted small">Same program through every stage</span></div>
   <label for="lab-code" class="sr-only">Your code</label><textarea id="lab-code" class="code" data-ed="lab" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off">${E(s.code[lang] ?? STARTER[lang])}</textarea>
   <div class="row"><button class="btn" data-st="labrun">Run sample</button><button class="btn primary" data-st="labsubmit">Submit stage ${v + 1}</button></div>
   <div id="lab-out" aria-live="polite"><p class="muted small" style="margin:0">Submit runs the tests for stage ${v + 1} and every earlier stage.</p></div>
  </section></div>`;
}
function vMCList() {
 return `<p class="muted" style="margin:0 0 14px">A full 90-minute round: build a small working program from a spec, the way Flipkart, Swiggy, Razorpay and similar companies test. You're scored on hidden test scripts and on how your code is organised.</p>
 <div class="dcards">${C.MC.map(m => { const s = mcS(m.id); return `<article class="card"><div class="head"><h3>${E(m.title)}</h3>${s.result ? `<span class="tag ${s.result.functional >= 75 ? "ok" : "mid"}">Best ${s.best}%</span>` : s.start && !s.end ? `<span class="tag mid">In progress</span>` : ""}</div><p class="small muted" style="margin:0">${E(m.company)}</p><button class="btn primary" data-st="mcopen" data-id="${m.id}">${s.start && !s.end ? "Continue round" : s.result ? "Try again" : "Open round"}</button></article>`; }).join("")}</div>`;
}
const MC_RUB = [["modular", "Structure", "Clear classes or modules; parsing separate from logic"], ["extend", "Extensibility", "A new type or rule means adding code, not editing everywhere"], ["edge", "Edge cases", "Bad input and corner cases handled without crashing"], ["read", "Readability", "Good names, small functions, easy to walk an interviewer through"]];
function vMC(m) {
 const s = mcS(m.id), lang = SA.PR.lang, running = s.start && !s.end, sampleOut = MC_REF[m.id](m.sample);
 const spec = `<section class="card stmt"><h2 style="font-size:24px">${E(m.title)}</h2>${m.brief.map(x => `<p>${E(x)}</p>`).join("")}<b>Commands</b>${cmdTable(m.cmds)}
   <div class="grid2" style="gap:12px"><div><b>Must have</b><ul class="cons">${m.must.map(x => `<li>${E(x)}</li>`).join("")}</ul></div><div><b>Good to have</b><ul class="cons">${m.good.map(x => `<li>${E(x)}</li>`).join("")}</ul></div></div>
   <div class="grid2" style="gap:12px"><div><b>Sample input</b><pre class="ex">${E(m.sample.join("\n"))}</pre></div><div><b>Sample output</b><pre class="ex">${E(sampleOut.join("\n"))}</pre></div></div></section>`;
 if (!s.start || (s.end && !running && st_mcRetry(m))) return `<div class="row" style="margin-bottom:12px"><button class="btn small" data-st="mcback">← All rounds</button></div>
  <div class="pv">${spec}<section class="card"><h3>How this round works</h3><ul class="cons"><li>90 minutes on the clock. Read the whole spec first; spend about 10 minutes on your design before coding.</li><li>Run the sample whenever you like. Submit runs ${m.tests.length} hidden scripts; you can submit as often as you want.</li><li>Finish the round to score structure, extensibility, edge cases and readability, the way an evaluator would.</li><li>If you get stuck, take three breaths. A working simple version beats an unfinished clever one.</li></ul>
   ${s.result ? `<div class="note">Last round: ${s.result.functional}% of hidden scripts, structure ${s.result.avg}/4, in ${s.result.mins} minutes.</div>` : ""}
   <button class="btn primary" data-st="mcstart">Breathe, then start the 90 minutes</button><div class="mini-wrap" id="minibox" hidden><div class="mini" id="mini"></div><span id="minitxt">Breathe in</span></div></section></div>`;
 const left = s.end ? 0 : 90 * 60000 - (Date.now() - s.start);
 return `<div class="row" style="justify-content:space-between;margin-bottom:12px"><button class="btn small" data-st="mcback">← All rounds</button>
  <div class="modebar"><span class="tag mid">Machine coding</span>${running ? `<span class="ptimer ${left < 0 ? "over" : ""}" id="mctimer">${left < 0 ? "+" + SA.mmss(-left) : SA.mmss(left)}</span>` : `<span class="tag ok">Finished</span>`}<span class="muted small">Best so far <b style="color:var(--ink)" id="mcbest">${s.best}%</b></span>${running ? `<button class="btn small" data-st="mcfinish">Finish round</button>` : ""}</div></div>
 <div class="pv">${spec}
  <section class="card ide"><div class="row" style="justify-content:space-between">${langPick("mc-lang")}<span class="muted small">Write main(lines) and any classes you need</span></div>
   <label for="mc-code" class="sr-only">Your code</label><textarea id="mc-code" class="code" data-ed="mc" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off">${E(s.code[lang] ?? STARTER[lang])}</textarea>
   <div class="row"><button class="btn" data-st="mcrun">Run sample</button><button class="btn primary" data-st="mcsubmit">Submit hidden scripts</button></div>
   <div id="mc-out" aria-live="polite">${s.end ? mcResultHTML(m, s) : `<p class="muted small" style="margin:0">Your code is saved as you type.</p>`}</div>
  </section></div>`;
}
const st_mcRetry = m => { const s = mcS(m.id); return s.end && s.retry; };
function mcResultHTML(m, s) {
 if (!s.result || !s.result.rub) return `<div class="card rubric"><div class="head"><h3>Score your structure</h3><span class="small muted">Functional score: ${s.best}% of hidden scripts</span></div>
  <div class="rgrid">${MC_RUB.map(([k, l, d]) => `<div class="rrow"><div><b>${l}</b><span class="small muted">${d}</span></div><div class="seg" data-mk="${k}">${["Needs work", "Okay", "Good", "Strong"].map((x, i) => `<button type="button" data-st="mcrate" data-v="${i + 1}" aria-pressed="false">${x}</button>`).join("")}</div></div>`).join("")}</div>
  <div class="row"><button class="btn primary" data-st="mcsaverub">Save score</button>${aiBtn("mcai", "Get an evaluator review from Claude")}</div><div id="mcai"></div></div>`;
 const r = s.result;
 return `<div class="card rubric"><div class="head"><h3>Round result</h3><span class="small muted">${r.by === "claude" ? "Structure scored by Claude" : "Structure scored by you"} · ${r.mins} min</span></div>
  <div class="bars">${SA.bar("Hidden scripts", r.functional / 100)}${MC_RUB.map(([k, l]) => SA.bar(l, (r.rub[k] || 0) / 4)).join("")}</div>${r.notes ? `<p style="margin:0">${E(r.notes)}</p>` : ""}<button class="btn" data-st="mcretry">Start a fresh round</button></div>`;
}

/* ======================= HLD studio ======================= */
const hldS = item => { const H = bucket("hld", {}); return H[item] || (H[item] = {req: "", est: null, guess: {}, flows: "", ans: {}, ticks: {}, ai: []}); };
function estCalc(e) {
 const w = e.dau * 1e6 * e.writes / 86400, r = w * e.ratio, tb = e.dau * 1e6 * e.writes * e.kb * 365 / 1e9;
 return {w, r, peak: (w + r) * 3, tbYear: tb, tbTotal: tb * e.years, mbps: r * e.kb / 1000};
}
const nfmt = v => v >= 1e6 ? (v / 1e6).toFixed(1) + "M" : v >= 1e3 ? (v / 1e3).toFixed(1) + "K" : v >= 10 ? Math.round(v).toLocaleString("en-IN") : v.toFixed(v >= 1 ? 1 : 2);
function verdict(g, a) { if (!(g > 0) || !(a > 0)) return ""; const k = g / a; return k >= .5 && k <= 2 ? `<span class="okt">Close enough</span>` : k >= .1 && k <= 10 ? `<span class="tag mid">Same ballpark, recheck</span>` : `<span class="badt">Off by ${k > 1 ? Math.round(k) : Math.round(1 / k)}×</span>`; }
function diagram(text) {
 const nodes = [], idx = new Map(), edges = [];
 const N = n => { n = n.trim().slice(0, 40); if (!n) return -1; if (!idx.has(n)) { idx.set(n, nodes.length); nodes.push(n); } return idx.get(n); };
 String(text || "").split("\n").forEach(line => { const parts = line.split(/->|→/).map(x => x.trim()).filter(Boolean); let prev = -1; parts.forEach(pt => { const i = N(pt); if (prev >= 0 && i >= 0 && prev !== i) edges.push([prev, i]); prev = i; }); });
 if (!nodes.length) return `<p class="muted small" style="margin:0">Write one flow per line, like <code>Client -> Load balancer -> API</code>, and the diagram draws itself.</p>`;
 const L = nodes.map(() => 0);
 for (let it = 0; it < nodes.length; it++) { let ch = false; for (const [a, b] of edges) if (L[b] < L[a] + 1 && L[a] + 1 < nodes.length) { const before = L[b]; L[b] = L[a] + 1; if (L[b] !== before) ch = true; } if (!ch) break; }
 const cols = []; nodes.forEach((n, i) => (cols[L[i]] = cols[L[i]] || []).push(i));
 const BW = 150, BH = 40, GX = 56, GY = 16, pos = [];
 cols.forEach((c, ci) => c.forEach((i, ri) => pos[i] = {x: 8 + ci * (BW + GX), y: 8 + ri * (BH + GY)}));
 const W = 16 + cols.length * (BW + GX) - GX, H = 16 + Math.max(...cols.map(c => c.length)) * (BH + GY) - GY;
 const path = ([a, b]) => { const p = pos[a], q = pos[b]; if (L[b] > L[a]) { const x1 = p.x + BW, y1 = p.y + BH / 2, x2 = q.x - 4, y2 = q.y + BH / 2, mx = (x1 + x2) / 2; return `<path d="M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}" class="dedge" marker-end="url(#arr)"/>`; } const x1 = p.x + BW / 2, y1 = p.y + BH, x2 = q.x + BW / 2, y2 = q.y + BH + 2, dy = Math.max(y1, y2) + 26; return `<path d="M${x1} ${y1} C${x1} ${dy} ${x2} ${dy} ${x2} ${y2}" class="dedge back" marker-end="url(#arr)"/>`; };
 const label = n => n.length > 20 ? n.slice(0, 19) + "…" : n;
 return `<div class="scroll"><svg class="diag" viewBox="0 0 ${W} ${H + 30}" width="${W}" role="img" aria-label="System diagram"><defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--muted)"/></marker></defs>${edges.map(path).join("")}${nodes.map((n, i) => `<g><rect x="${pos[i].x}" y="${pos[i].y}" width="${BW}" height="${BH}" rx="10" class="dnode ${/db|database|store|storage|redis|cache|index|queue|log/i.test(n) ? "data" : ""}"/><text x="${pos[i].x + BW / 2}" y="${pos[i].y + BH / 2 + 5}" text-anchor="middle" font-size="13">${E(label(n))}<title>${E(n)}</title></text></g>`).join("")}</svg></div>`;
}
SA.views.hld = () => {
 const st = ST(), tab = st.hldTab || "studio";
 return `${SA.exampleBar()}<div class="head" style="margin:${SA.S.example ? "18px" : "0"} 0 14px"><h2>High-level design</h2>${sub("hldTab", [["studio", "Design studio"], ["cards", "Concept cards"]], tab)}</div>${tab === "studio" ? vHLDStudio() : SA.vDesign("hld", true)}`;
};
function vHLDStudio() {
 const st = ST(), items = Object.keys(C.HLD), item = st.hldItem && C.HLD[st.hldItem] ? st.hldItem : items[0], H = C.HLD[item], s = hldS(item);
 const e = Object.assign({}, H.est, s.est || {}), c = estCalc(e), g = s.guess || {}, ci = Math.min(s.ci || 0, H.curve.length - 1), cv = H.curve[ci], ticks = s.ticks[ci] || [];
 const done = H.curve.filter((_, i) => (s.ticks[i] || []).filter(Boolean).length >= 2).length;
 return `<div class="row" style="justify-content:space-between;margin-bottom:14px"><label for="hl-item" class="row" style="gap:8px;font-weight:600">Design<select id="hl-item" data-st="hlitem" style="width:auto">${items.map(i => `<option${i === item ? " selected" : ""}>${E(i)}</option>`).join("")}</select></label><span class="muted small">${done} of ${H.curve.length} pushback questions answered well</span></div>
 <div class="grid2">
  <section class="card"><h3>1 · Requirements</h3><label for="hl-req" class="small muted" style="font-weight:400">Functional and non-functional, in your words. Ask yourself what's out of scope.<textarea id="hl-req" data-hl="req" rows="4" placeholder="Users can… · p99 latency under… · 99.9% available…">${E(s.req)}</textarea></label></section>
  <section class="card"><h3>2 · Estimates</h3><p class="small muted" style="margin:0">Guess first, then check. Within 2× is fine in an interview.</p>
   <div class="estg">${[["dau", "Daily users (millions)"], ["writes", "Writes per user per day"], ["ratio", "Reads per write"], ["kb", "KB per write"], ["years", "Years kept"]].map(([k, l]) => `<label class="small">${l}<input type="number" step="any" min="0" data-est="${k}" value="${e[k]}"></label>`).join("")}</div>
   <div class="estg">${[["w", "Your writes per second"], ["r", "Your reads per second"], ["tb", "Your storage per year (TB)"]].map(([k, l]) => `<label class="small">${l}<input type="number" step="any" min="0" data-guess="${k}" value="${g[k] ?? ""}" placeholder="?"></label>`).join("")}</div>
   <button class="btn small" data-st="hlcheck">Check my numbers</button>
   ${s.checked ? `<div class="scroll"><table class="subs"><tbody><tr><td>Writes / second</td><td class="num">${nfmt(c.w)}</td><td>${verdict(+g.w, c.w)}</td></tr><tr><td>Reads / second</td><td class="num">${nfmt(c.r)}</td><td>${verdict(+g.r, c.r)}</td></tr><tr><td>Peak (≈3× average, all requests)</td><td class="num">${nfmt(c.peak)}</td><td></td></tr><tr><td>Storage per year</td><td class="num">${c.tbYear ? nfmt(c.tbYear) + " TB" : "—"}</td><td>${verdict(+g.tb, c.tbYear)}</td></tr><tr><td>Storage for ${e.years} years</td><td class="num">${c.tbTotal ? nfmt(c.tbTotal) + " TB" : "—"}</td><td></td></tr><tr><td>Read bandwidth</td><td class="num">${c.mbps ? nfmt(c.mbps) + " MB/s" : "—"}</td><td></td></tr></tbody></table></div><p class="small muted" style="margin:0">A day has about 86,400 seconds, so 1 million writes a day is roughly 12 per second.</p>` : ""}
  </section>
 </div>
 <section class="card" style="margin-top:24px"><div class="head"><h3>3 · Diagram</h3><button class="btn small" data-st="hlstarter">Load a starter</button></div>
  <div class="grid2" style="gap:16px;align-items:start"><label for="hl-flows" class="small muted" style="font-weight:400">One flow per line, using -&gt;<textarea id="hl-flows" data-hl="flows" class="code flows" rows="7" spellcheck="false" placeholder="Client -> Load balancer -> API&#10;API -> Cache&#10;API -> Database">${E(s.flows)}</textarea></label><div id="hl-diag">${diagram(s.flows)}</div></div></section>
 <section class="card" style="margin-top:24px"><div class="head"><h3>4 · The interviewer pushes back</h3><div class="seg">${H.curve.map((_, i) => `<button type="button" data-st="hlcv" data-v="${i}" aria-pressed="${i === ci}">${i + 1}${(s.ticks[i] || []).filter(Boolean).length >= 2 ? " ✓" : ""}</button>`).join("")}</div></div>
  <p class="pushq">“${E(cv[0])}”</p>
  <div class="row" style="justify-content:space-between"><span class="small muted">Answer as you would out loud: what breaks, what you'd change, and the trade-off.</span>${micBtn("hl-ans")}</div>
  <textarea id="hl-ans" data-hla="${ci}" rows="4" placeholder="First, I'd…">${E(s.ans[ci] || "")}</textarea>
  ${s.reveal === ci ? `<div class="note"><b>Strong answers mention:</b><ul class="checks">${cv[1].map((pt, j) => `<li><label class="chk"><input type="checkbox" data-st="hltick" data-j="${j}"${ticks[j] ? " checked" : ""}> ${E(pt)}</label></li>`).join("")}</ul><span class="small muted">Tick what your answer covered. Two of three counts as a good answer.</span></div>` : `<div class="row"><button class="btn" data-st="hlreveal">Compare with strong answers</button></div>`}
  <div class="aibox" data-needs="ai"${SA.AI ? "" : " hidden"}><div class="head"><b>Claude as the interviewer</b><span class="small muted">Follow-ups based on your own design</span></div>
   <div class="row">${aiBtn("hlask", "Ask me a follow-up on my design")}${s.ai.length && !s.ai[s.ai.length - 1].fb ? aiBtn("hlgrade", "Grade my answer") : ""}</div>
   <div id="hl-ai">${s.ai.slice(-3).map((x, i, arr) => `<div class="note"><b>Q:</b> ${E(x.q)}${i === arr.length - 1 && !x.fb ? `<label for="hl-aians" class="small" style="margin-top:8px">Your answer<textarea id="hl-aians" rows="3">${E(x.a || "")}</textarea></label>` : x.a ? `<p style="margin:6px 0 0"><b>You:</b> ${E(x.a)}</p>` : ""}${x.fb ? `<p style="margin:6px 0 0"><b>${x.score}/4.</b> ${E(x.fb)}</p>` : ""}</div>`).join("")}</div></div>
 </section>`;
}
function hldContext(item, s) {
 const e = Object.assign({}, C.HLD[item].est, s.est || {}), c = estCalc(e);
 return `Design: ${item}\nRequirements (candidate's notes): ${s.req || "(none)"}\nTheir estimates: ${nfmt(c.w)} writes/s, ${nfmt(c.r)} reads/s, ${nfmt(c.tbYear)} TB/year\nTheir diagram flows:\n${s.flows || "(none)"}\nTheir earlier answers: ${Object.values(s.ans).filter(Boolean).join(" | ").slice(0, 1500) || "(none)"}`;
}

/* ======================= Stories: STAR bank, practice, projects ======================= */
SA.views.stories = () => {
 const st = ST(), tab = st.storyTab || "bank";
 return `${SA.exampleBar()}<div class="head" style="margin:${SA.S.example ? "18px" : "0"} 0 14px"><h2>Your stories</h2>${sub("storyTab", [["bank", "Story bank"], ["practice", "Practise a question"], ["projects", "Project deep dive"]], tab)}</div>${tab === "bank" ? vStoryBank() : tab === "practice" ? vStoryPractice() : vProjects()}`;
};
const COMPS = () => Object.keys(C.COMPETENCIES);
function vStoryBank() {
 const S = bucket("stories", []), ed = ST().storyEdit ? S.find(x => x.id === ST().storyEdit) : null, f = ed || {title: "", s: "", t: "", a: "", r: "", tags: []};
 const cov = COMPS().map(k => [k, S.filter(x => x.tags.includes(k)).length]);
 return `<p class="muted" style="margin:0 0 14px">Write 8 to 12 true stories once, tag them, and reuse them across questions. Aim for two stories per area. Say "I", not "we", and end with a number.</p>
 <div class="covg">${cov.map(([k, n]) => `<div class="cov ${n >= 2 ? "full" : n ? "part" : ""}"><span>${E(k)}</span><b>${n}</b></div>`).join("")}</div>
 <div class="grid2" style="margin-top:20px">
  <section class="card"><h3>${ed ? "Edit story" : "Add a story"}</h3>
   <form id="storyform" style="display:grid;gap:10px">
    <label for="sf-title">Short title<input id="sf-title" required maxlength="80" value="${E(f.title)}" placeholder="e.g. Fixed the flaky payment retries"></label>
    ${[["s", "Situation", "Where, when, what was at stake (1–2 lines)"], ["t", "Task", "What you were responsible for"], ["a", "Action", "What you did, step by step. Use I."], ["r", "Result", "What changed, with a number if you can"]].map(([k, l, ph]) => `<label for="sf-${k}">${l}<textarea id="sf-${k}" rows="${k === "a" ? 4 : 2}" placeholder="${ph}">${E(f[k])}</textarea></label>`).join("")}
    <div><div style="font-weight:600;margin-bottom:6px">Fits these questions</div><div class="chips">${COMPS().map(k => `<label class="chk chip2"><input type="checkbox" name="tags" value="${E(k)}"${f.tags.includes(k) ? " checked" : ""}> ${E(k)}</label>`).join("")}</div></div>
    <div class="row"><button class="btn primary" type="submit">${ed ? "Save changes" : "Save story"}</button>${ed ? `<button class="btn" type="button" data-st="storycancel">Cancel</button>` : ""}</div>
   </form></section>
  <section class="card"><div class="head"><h3>Your stories</h3><span class="muted small">${S.length}</span></div>${S.length ? `<ul class="list">${S.map(x => `<li><div class="head"><strong>${E(x.title)}</strong><span class="row" style="gap:6px"><button class="btn small" data-st="storyedit" data-id="${x.id}">Edit</button><button class="btn small" data-st="storydel" data-id="${x.id}">Remove</button></span></div><span class="small muted">${x.tags.map(E).join(" · ") || "No tags yet"}</span>${x.r ? `<span class="small">Result: ${E(x.r)}</span>` : ""}</li>`).join("")}</ul>` : `<p class="muted" style="margin:0">No stories yet. Start with your proudest piece of work and your biggest mistake.</p>`}</section>
 </div>`;
}
function storyFeedback(txt) {
 const w = words(txt), I = (txt.match(/\b(I|I'm|I've|I'd|me|my)\b/g) || []).length, we = (txt.match(/\b(we|we're|we've|our|us)\b/gi) || []).length;
 const num = /\d/.test(txt), res = /\b(result|reduced|increased|saved|cut|grew|improved|faster|learn|learned|learnt|since then|now)\b/i.test(txt.slice(-Math.max(200, txt.length / 3)));
 return [[I >= we, `Says "I" more than "we" (${I} vs ${we})`], [num, "Has at least one number (time saved, users, %, ₹)"], [w >= 150 && w <= 400, `Length fits 2–3 minutes spoken (${w} words; aim for 150–400)`], [res, "Ends on a result or a lesson"]];
}
function vStoryPractice() {
 const st = ST(), comp = st.prComp && C.COMPETENCIES[st.prComp] ? st.prComp : COMPS()[0], qs = C.COMPETENCIES[comp], qi = (st.prQ || 0) % qs.length, q = qs[qi], P = bucket("practice", []);
 const run = st.prRun, fb = st.prDone ? storyFeedback(st.prText || "") : null, S = bucket("stories", []), match = S.filter(x => x.tags.includes(comp));
 return `<div class="row" style="margin-bottom:12px">${seg("prcomp", COMPS().map(k => [k, k]), comp)}</div>
 <div class="grid2">
  <section class="card"><span class="tag">${E(comp)}</span><p class="pushq">“${E(q)}”</p>
   ${match.length ? `<p class="small muted" style="margin:0">Stories you tagged for this: ${match.map(x => E(x.title)).join(" · ")}</p>` : `<p class="small muted" style="margin:0">No story tagged "${E(comp)}" yet. Add one in the story bank.</p>`}
   <div class="row" style="justify-content:space-between"><span class="ptimer" id="prtimer">${run ? "" : "2:30"}</span><span class="row" style="gap:6px">${micBtn("pr-text")}<button class="btn small" data-st="prnext">Another question</button></span></div>
   <label for="pr-text" class="sr-only">Your answer</label><textarea id="pr-text" rows="7" placeholder="Speak, or type what you'd say. Situation, task, action, result.">${E(st.prText || "")}</textarea>
   <div class="row">${run ? `<button class="btn primary" data-st="prdone">I'm done</button>` : `<button class="btn primary" data-st="prstart">Start the 2:30 timer</button>`}${aiBtn("prai", "Ask Claude for a follow-up")}</div>
  </section>
  <section class="card"><h3>Feedback</h3>${fb ? `<ul class="checks">${fb.map(([ok, t]) => `<li class="${ok ? "okt" : "badt"}">${ok ? "✓" : "✗"} <span style="color:var(--ink);font-weight:400">${E(t)}</span></li>`).join("")}</ul>
   <h3>Follow-ups an interviewer might ask</h3><ul class="cons">${(st.prProbes || []).map(x => `<li>${E(x)}</li>`).join("")}</ul>` : `<p class="muted" style="margin:0">Answer the question, then tap "I'm done" for instant checks on the things interviewers listen for, plus likely follow-ups.</p>`}
   <div id="pr-ai">${st.prAI ? `<div class="note"><b>Claude asks:</b> ${E(st.prAI)}</div>` : ""}</div>
   <p class="small muted" style="margin:0">${P.length} answers practised so far.</p></section>
 </div>`;
}
function vProjects() {
 const pj = bucket("proj", {name: "", text: "", qs: []});
 return `<p class="muted" style="margin:0 0 14px">Many people fail the round where an interviewer digs into their own project. Paste your resume or a project description, get the questions, and answer each one until it feels solid.</p>
 <div class="grid2">
  <section class="card"><h3>Your project</h3><label for="pj-name">Project name<input id="pj-name" data-pj="name" value="${E(pj.name)}" placeholder="e.g. Incident management system"></label>
   <label for="pj-text">Resume lines or a short description<textarea id="pj-text" data-pj="text" rows="6" placeholder="What it does, your role, the stack, the numbers.">${E(pj.text)}</textarea></label>
   <div class="row"><button class="btn primary" data-st="pjgen">Give me the questions</button>${aiBtn("pjai", "Ask Claude for questions from my text")}</div><div id="pj-ai"></div></section>
  <section class="card"><div class="head"><h3>Questions</h3><span class="small muted">${pj.qs.filter(q => q.conf >= 2).length} of ${pj.qs.length} feel okay or solid</span></div>
   ${pj.qs.length ? `<ol class="pjq">${pj.qs.map((q, i) => `<li><b>${E(q.q)}</b><div class="row" style="justify-content:space-between">${seg("pjconf", [[1, "Shaky"], [2, "Okay"], [3, "Solid"]], q.conf, `data-i="${i}"`)}${micBtn("pj-a" + i)}</div><textarea id="pj-a${i}" data-pja="${i}" rows="2" placeholder="Your answer, in a few lines">${E(q.a || "")}</textarea></li>`).join("")}</ol>` : `<p class="muted" style="margin:0">Your questions will appear here.</p>`}</section>
 </div>`;
}

/* ======================= Engineering ======================= */
SA.views.eng = () => {
 const st = ST(), tab = st.engTab || "debug";
 const body = tab === "debug" ? vDebug() : tab === "review" ? vReview() : tab === "conc" ? vConc() : tab === "sql" ? vSQL() : vCS();
 return `${SA.exampleBar()}<div class="head" style="margin:${SA.S.example ? "18px" : "0"} 0 14px"><h2>Engineering beyond interviews</h2>${sub("engTab", [["debug", "Debugging"], ["review", "Code review"], ["conc", "Concurrency"], ["sql", "SQL"], ["cs", "CS basics"]], tab)}</div>${body}`;
};
const dbgS = id => { const D = bucket("debug", {}); return D[id] || (D[id] = {code: {}, solved: false}); };
function dbgProb(d) { return {id: "dbg-" + d.id, title: d.title, fn: d.fn, py: d.py, params: d.params, cmp: d.cmp}; }
function vDebug() {
 const st = ST(), d = C.DEBUG.find(x => x.id === st.dbgOpen);
 if (!d) return `<p class="muted" style="margin:0 0 14px">Real work is mostly reading code that's almost right. Each drill has failing tests. Find the bugs and fix them without rewriting from scratch.</p><div class="dcards">${C.DEBUG.map(x => `<article class="card"><div class="head"><h3>${E(x.title)}</h3>${dbgS(x.id).solved ? `<span class="tag ok">Fixed</span>` : ""}</div><p class="small muted" style="margin:0">${E(x.brief)}</p><button class="btn primary" data-st="dbgopen" data-id="${x.id}">Open drill</button></article>`).join("")}</div>`;
 const s = dbgS(d.id), lang = SA.PR.lang, code = s.code[lang] ?? (lang === "python" ? d.pyc : d.js);
 return `<div class="row" style="margin-bottom:12px"><button class="btn small" data-st="dbgback">← All drills</button></div>
 <div class="pv"><section class="card stmt"><h2 style="font-size:24px">${E(d.title)}</h2><p>${E(d.brief)}</p><p class="small muted">There are ${d.bugs.length} bugs. Run the tests, read the failures, form a theory, then change as little as possible.</p>
  ${s.solved || st.dbgReveal === d.id ? `<div class="note"><b>The bugs</b><ul class="cons">${d.bugs.map(b => `<li>${E(b)}</li>`).join("")}</ul></div>` : `<button class="btn small" data-st="dbgreveal">I give up, show the bugs</button>`}</section>
  <section class="card ide"><div class="row" style="justify-content:space-between">${langPick("dbg-lang")}<button class="btn small" data-st="dbgreset">Restore the buggy code</button></div>
   <label for="dbg-code" class="sr-only">Code</label><textarea id="dbg-code" class="code" data-ed="dbg" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off">${E(code)}</textarea>
   <div class="row"><button class="btn primary" data-st="dbgrun">Run the tests</button></div><div id="dbg-out" aria-live="polite"></div></section></div>`;
}
function revMatch(r, flags) {
 const fl = Object.keys(flags).map(Number), used = new Set(), m = {};
 const pick = (l, d) => fl.find(f => !used.has(f) && Math.abs(f - l) === d);
 [0, 1].forEach(d => r.issues.forEach(([l]) => { if (m[l] != null) return; const f = pick(l, d); if (f != null) { used.add(f); m[l] = f; } }));
 return m;
}
const revS = id => { const R = bucket("review", {}); return R[id] || (R[id] = {flags: {}, done: false, score: null}); };
function vReview() {
 const st = ST(), r = C.REVIEWS.find(x => x.id === st.revOpen);
 if (!r) return `<p class="muted" style="margin:0 0 14px">Reviewing other people's code is a daily skill and a common interview round. Flag the lines with problems and say why, then compare with a senior reviewer's notes.</p><div class="dcards">${C.REVIEWS.map(x => { const s = revS(x.id); return `<article class="card"><div class="head"><h3>${E(x.title)}</h3>${s.done ? `<span class="tag ${s.score >= 4 ? "ok" : "mid"}">Found ${s.score} of ${x.issues.length}</span>` : ""}</div><p class="small muted" style="margin:0">${E(x.lang)} · ${x.code.length} lines · ${x.issues.length} issues hidden</p><button class="btn primary" data-st="revopen" data-id="${x.id}">${s.done ? "Review again" : "Start review"}</button></article>`; }).join("")}</div>`;
 const s = revS(r.id), mm = s.done ? revMatch(r, s.flags) : {};
 const found = r.issues.filter(([l]) => mm[l] != null);
 return `<div class="row" style="justify-content:space-between;margin-bottom:12px"><button class="btn small" data-st="revback">← All reviews</button><span class="muted small">${E(r.lang)} · tap a line number to flag it</span></div>
 <div class="pv"><section class="card"><h2 style="font-size:24px">${E(r.title)}</h2><div class="codeview">${r.code.map((ln, i) => { const n = i + 1, f = s.flags[n] != null, h = s.done && r.issues.some(([l]) => l === n); return `<div class="cl ${f ? "flag" : ""} ${h ? "issue" : ""}"><button class="ln" data-st="revflag" data-n="${n}" aria-pressed="${f}" aria-label="Flag line ${n}">${n}</button><code>${E(ln) || " "}</code></div>${f && !s.done ? `<div class="clc"><input data-revc="${n}" value="${E(s.flags[n])}" placeholder="What's wrong on line ${n}?"></div>` : ""}`; }).join("")}</div></section>
  <section class="card">${s.done ? `<h3>Senior reviewer's notes</h3><p class="big" style="margin:0">${found.length} of ${r.issues.length}</p><p class="small muted" style="margin:0">issues found${Object.keys(s.flags).length - found.length > 0 ? ` · ${Object.keys(s.flags).length - found.length} other line${Object.keys(s.flags).length - found.length > 1 ? "s" : ""} flagged` : ""}</p>
   <ul class="list">${r.issues.map(([l, t, why]) => { const ok = found.some(f => f[0] === l); return `<li><div class="head"><strong><span class="${ok ? "okt" : "badt"}">${ok ? "✓" : "✗"}</span> Line ${l}: ${E(t)}</strong></div><span class="small">${E(why)}</span>${ok && s.flags[mm[l]] ? `<span class="small muted">You wrote: ${E(s.flags[mm[l]])}</span>` : ""}</li>`; }).join("")}</ul><button class="btn" data-st="revredo">Review again</button>`
   : `<h3>Your review</h3><p class="small muted" style="margin:0">${Object.keys(s.flags).length} line${Object.keys(s.flags).length === 1 ? "" : "s"} flagged. Look for security, correctness, performance and readability.</p><button class="btn primary" data-st="revdone">Finish review</button>`}</section></div>`;
}
const shuffled = (arr, seed) => { const r = SA.rng(seed + 7); return SA.shuffle(r, arr.map((x, i) => [x, i])); };
function vConc() {
 const A = bucket("conc", {});
 const right = Object.entries(A).filter(([i, v]) => v === 0).length;
 return `<p class="muted" style="margin:0 0 14px">Races, deadlocks and async ordering cause the worst production bugs. ${right} of ${C.CONC.length} answered correctly.</p>
 <div class="dcards">${C.CONC.map((q, qi) => { const ans = A[qi]; return `<article class="card"><b>${E(q.q)}</b>${q.code ? `<pre class="ex">${E(q.code)}</pre>` : ""}
  <div class="opts">${shuffled(q.opts, qi).map(([o, oi]) => `<button class="opt ${ans != null ? (oi === 0 ? "right" : oi === ans ? "wrong" : "") : ""}" data-st="conc" data-q="${qi}" data-o="${oi}" ${ans != null ? "disabled" : ""}>${E(o)}</button>`).join("")}</div>
  ${ans != null ? `<p class="small" style="margin:0"><span class="${ans === 0 ? "okt" : "badt"}">${ans === 0 ? "Right." : "Not quite."}</span> ${E(q.why)}</p>` : ""}</article>`; }).join("")}</div>`;
}
/* SQL with sql.js (SQLite in the browser) */
let SQLP = null, SQLDB = null;
function loadSQL() {
 if (SQLP) return SQLP;
 const base = window.SAANS_SQLJS || "https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/";
 SQLP = new Promise((res, rej) => { const sc = document.createElement("script"); sc.src = base + "sql-wasm.js"; sc.onload = () => window.initSqlJs({locateFile: f => base + f}).then(S => { SQLDB = new S.Database(); SQLDB.run(C.SQL_SCHEMA); res(SQLDB); }, rej); sc.onerror = () => rej(new Error("load")); document.head.appendChild(sc); });
 SQLP.catch(() => { SQLP = null; });
 return SQLP;
}
const sqlRun = q => { const r = SQLDB.exec(q); return r.length ? r[r.length - 1] : {columns: [], values: []}; };
const normCell = v => v == null ? null : typeof v === "number" ? Math.round(v * 100) / 100 : /^-?\d+(\.\d+)?$/.test(String(v)) ? Math.round(+v * 100) / 100 : String(v);
function sameResult(a, b, ordered) { if (a.columns.length !== b.columns.length || a.values.length !== b.values.length) return false; const rows = r => r.values.map(row => JSON.stringify(row.map(normCell))); const x = rows(a), y = rows(b); if (!ordered) { x.sort(); y.sort(); } return x.every((v, i) => v === y[i]); }
function resTable(r) { if (!r.columns.length) return `<p class="small muted">No rows.</p>`; return `<div class="scroll"><table class="subs"><thead><tr>${r.columns.map(c => `<th>${E(c)}</th>`).join("")}</tr></thead><tbody>${r.values.slice(0, 50).map(row => `<tr>${row.map(v => `<td>${E(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`; }
function vSQL() {
 const Q = bucket("sql", {}), st = ST(), t = C.SQL_TASKS.find(x => x.id === st.sqlOpen) || C.SQL_TASKS[0], s = Q[t.id] || {};
 return `<p class="muted" style="margin:0 0 14px">Real SQL, running in your browser on a small company database. ${Object.values(Q).filter(x => x.solved).length} of ${C.SQL_TASKS.length} solved.</p>
 <div class="pv"><section class="card"><div class="seg">${C.SQL_TASKS.map((x, i) => `<button type="button" data-st="sqlopen" data-id="${x.id}" aria-pressed="${x.id === t.id}">${i + 1}${(Q[x.id] || {}).solved ? " ✓" : ""}</button>`).join("")}</div>
   <h3>${E(t.title)}</h3><p style="margin:0">${E(t.prompt)}</p>
   <details><summary class="small" style="cursor:pointer;font-weight:600">Tables</summary><pre class="ex">departments(id, name)
employees(id, name, dept_id, salary, manager_id, joined)
customers(id, name, city, email)
orders(id, customer_id, amount, created)</pre><p class="small muted" style="margin:6px 0 0">Try <code>SELECT * FROM employees LIMIT 5</code> to look around.</p></details></section>
  <section class="card ide"><label for="sql-q" class="sr-only">Your query</label><textarea id="sql-q" class="code" data-ed="sql" rows="7" spellcheck="false" placeholder="SELECT …">${E(s.q || "")}</textarea>
   <div class="row"><button class="btn primary" data-st="sqlrun">Run and check</button></div><div id="sql-out" aria-live="polite"><p class="small muted" style="margin:0">The first run loads SQLite (about 1 MB).</p></div></section></div>`;
}
function vCS() {
 const st = ST(), D = bucket("cs", {}), topic = st.csTopic || "All", T = ["All", "OS", "DBMS", "Networks", "LLD", "HLD"], today = SA.today();
 const pool = C.CSQ.map((q, i) => [q, i]).filter(([q]) => topic === "All" || q[0] === topic);
 const due = pool.filter(([, i]) => !D[i] || D[i].next <= today), mastered = pool.filter(([, i]) => D[i] && D[i].box >= 3).length;
 const cur = st.csCur != null && pool.some(([, i]) => i === st.csCur) ? st.csCur : due.length ? due[0][1] : null;
 const q = cur != null ? C.CSQ[cur] : null, ans = st.csAns;
 return `<div class="row" style="justify-content:space-between;margin-bottom:12px">${seg("cstopic", T.map(x => [x, x]), topic)}<span class="muted small">${due.length} due · ${mastered} of ${pool.length} remembered well</span></div>
 ${q ? `<section class="card" style="max-width:760px"><span class="tag">${E(q[0])}</span><h3 style="font-size:20px">${E(q[1])}</h3><div class="opts">${shuffled(q[2], cur).map(([o, oi]) => `<button class="opt ${ans != null ? (oi === 0 ? "right" : oi === ans ? "wrong" : "") : ""}" data-st="csans" data-o="${oi}" ${ans != null ? "disabled" : ""}>${E(o)}</button>`).join("")}</div>
  ${ans != null ? `<p style="margin:0"><span class="${ans === 0 ? "okt" : "badt"}">${ans === 0 ? "Right." : "Not quite."}</span> ${E(q[3])}</p><p class="small muted" style="margin:0">${ans === 0 ? "You'll see this again in a few days." : "You'll see this again tomorrow."}</p><button class="btn primary" data-st="csnext">Next card</button>` : ""}</section>`
  : `<section class="card"><h3>All caught up</h3><p class="muted" style="margin:0">Nothing due in ${topic === "All" ? "any topic" : E(topic)}. Cards come back on a spaced schedule: 1, 3, 7 and 21 days.</p></section>`}`;
}

/* ======================= Plan, placement, readiness ======================= */
const COMPANY = {bigtech: "Big tech (Amazon, Google, Microsoft)", product: "Indian product company (Flipkart, Swiggy, Razorpay)", service: "Service company or MNC", startup: "Startup"};
const ROUNDS = {bigtech: ["dsa", "hld", "lld", "beh", "proj", "calm"], product: ["dsa", "mc", "lld", "hld", "proj", "calm"], service: ["dsa", "cs", "proj", "beh", "calm"], startup: ["mc", "dsa", "proj", "hld", "calm"]};
const RNAME = {dsa: "DSA", mc: "Machine coding", lld: "LLD", hld: "HLD", beh: "Behavioural", proj: "Your projects", cs: "CS basics and SQL", calm: "Calm under pressure"};
const CORE = ["Arrays & hashing", "Two pointers", "Sliding window", "Stack & queue", "Binary search", "Linked list", "Trees", "Heaps", "Graphs", "Intervals", "Backtracking", "DP 1-D", "DP 2-D", "Bits & math"];
function readinessRounds() {
 const S = SA.S, st = ST(), A = S.attempts || [], pstats = SA.patternStats();
 const practised = [...new Set(SA.PROBS.map(p => p.pattern))], solid = pstats.filter(x => practised.includes(x.name) && x.solid > 0);
 const acc = A.filter(a => a.v === "Accepted").slice(-10), indAvg = acc.length ? acc.reduce((s, a) => s + a.ind, 0) / acc.length / 100 : 0;
 const weakest = pstats.filter(x => practised.includes(x.name) && !x.solid).map(x => x.name).slice(0, 2);
 const labs = bucket("labs", {}), stagesDone = C.LABS.reduce((s, l) => s + Math.min(l.stages.length, (labs[l.id] || {}).passed || 0), 0), stagesAll = C.LABS.reduce((s, l) => s + l.stages.length, 0);
 const conf = k => { const D = SA.DESIGN[k]; return D.items.reduce((s, i) => s + ((S.design[k][i] || {}).conf || 0) / 5, 0) / D.items.length; };
 const mc = bucket("mc", {}), mcRes = Object.values(mc).map(x => x.result).filter(Boolean), mcBest = mcRes.length ? Math.max(...mcRes.map(r => r.functional * .7 + (r.avg || 0) / 4 * 30)) / 100 : 0;
 const hld = bucket("hld", {}), hldGood = Object.entries(hld).filter(([k, v]) => C.HLD[k] && Object.values(v.ticks || {}).filter(t => (t || []).filter(Boolean).length >= 2).length >= 2).length;
 const stories = bucket("stories", []), covered = COMPS().filter(k => stories.some(x => x.tags.includes(k))).length, prN = bucket("practice", []).length;
 const pj = bucket("proj", {qs: []}), pjOk = (pj.qs || []).filter(q => q.conf >= 2).length;
 const cs = bucket("cs", {}), csGood = Object.values(cs).filter(x => x.box >= 2).length, sqlN = Object.values(bucket("sql", {})).filter(x => x.solved).length;
 const timed = A.filter(a => a.post).slice(-8), calm = timed.length ? 1 - (timed.reduce((s, a) => s + a.post, 0) / timed.length - 1) / 4 : 0;
 const R = {
  dsa: [.6 * solid.length / practised.length + .4 * indAvg, `${solid.length} of ${practised.length} patterns solved from scratch${weakest.length ? `. Next: ${weakest.join(", ")}` : ""}`],
  mc: [mcBest, mcRes.length ? `Best round: ${Math.max(...mcRes.map(r => r.functional))}% of hidden scripts` : "No 90-minute round yet"],
  lld: [.7 * stagesDone / stagesAll + .3 * conf("lld"), `${stagesDone} of ${stagesAll} lab stages passed`],
  hld: [.6 * Math.min(1, hldGood / 5) + .4 * conf("hld"), `${hldGood} designs where you handled at least two pushbacks well`],
  beh: [.7 * covered / COMPS().length + .3 * Math.min(1, prN / 10), `${covered} of ${COMPS().length} question areas have a story · ${prN} answers practised`],
  proj: [Math.min(1, pjOk / 8), pj.qs && pj.qs.length ? `${pjOk} of ${pj.qs.length} deep-dive questions feel okay or solid` : "No project questions answered yet"],
  cs: [.6 * csGood / C.CSQ.length + .4 * sqlN / C.SQL_TASKS.length, `${csGood} of ${C.CSQ.length} cards remembered · ${sqlN} of ${C.SQL_TASKS.length} SQL tasks`],
  calm: [calm, timed.length ? `Average after a timed round: ${SA.TENSE[Math.round(timed.reduce((s, a) => s + a.post, 0) / timed.length) - 1].toLowerCase()}` : "Do a timed round with the before and after check"]
 };
 return R;
}
SA.readinessValues = () => { const R = readinessRounds(), o = {}; Object.keys(R).forEach(k => o[k] = pct(R[k][0])); return o; };
SA.readinessCard = () => {
 const plan = SA.S.plan, keys = plan ? ROUNDS[plan.company] : ["dsa", "lld", "hld", "mc", "beh", "calm"], R = readinessRounds();
 return `<div class="head"><h2>Readiness by round</h2><span class="muted small">${plan ? "For your target" : "Set a target to focus this"}</span></div>
 <ul class="list rlist">${keys.map(k => { const [v, why] = R[k], p = pct(v); return `<li><div class="head"><strong>${RNAME[k]}</strong>${statusTag(p)}</div><div class="bar"><span class="small muted">${E(why)}</span><div class="track"><div class="fill ${p < 45 ? "lo" : ""}" style="width:${p}%"></div></div><span class="num muted">${p}%</span></div></li>`; }).join("")}</ul>`;
};
function weekPlan(plan) {
 const days = Math.max(1, Math.round((new Date(plan.date + "T12:00:00") - new Date(SA.today() + "T12:00:00")) / 864e5)), weeks = Math.max(1, Math.min(16, Math.ceil(days / 7)));
 const st = SA.patternStats(), score = n => { const s = st.find(x => x.name === n); return s && s.count ? s.strength + (s.solid ? .5 : 0) : -1; };
 const order = CORE.slice().sort((a, b) => score(a) - score(b) || CORE.indexOf(a) - CORE.indexOf(b));
 const perWeek = plan.hours >= 3 ? 3 : plan.hours >= 2 ? 2 : 1, keys = ROUNDS[plan.company].filter(k => k !== "dsa" && k !== "calm");
 const extra = {mc: ["One 90-minute machine coding round", "#lld"], lld: ["One LLD lab, all three stages", "#lld"], hld: ["Two HLD designs with pushback questions", "#hld"], beh: ["Write three STAR stories and practise two", "#stories"], proj: ["Answer five deep-dive questions on your main project", "#stories"], cs: ["CS cards daily and two SQL tasks", "#eng"]};
 const W = [];
 for (let i = 0; i < weeks; i++) {
  const start = SA.addDays(SA.today(), i * 7), last = i === weeks - 1 && weeks > 1;
  const pats = last ? [] : order.slice((i * perWeek) % order.length, (i * perWeek) % order.length + perWeek);
  const items = last ? [["Two full mocks (Level 4) and one machine coding or HLD round", "#mock"], ["Re-read your story bank; sleep well the night before", "#stories"]] : [[`DSA: ${pats.join(", ")}`, "#practice"]];
  if (!last && keys.length) items.push(extra[keys[i % keys.length]]);
  if (!last && i % 2 === 1) items.push(["One timed round at your current pressure level", "#mock"]);
  W.push({start, pats, items, last});
 }
 return {days, W};
}
function todayThree(plan) {
 const S = SA.S, out = [], due = S.problems.filter(e => e.next <= SA.today()).map(e => [e, SA.practiceFor(e.name)]).find(x => x[1]);
 if (due) out.push([`Re-solve <b>${E(due[1].title)}</b> from scratch`, `data-pact="cold" data-id="${E(due[1].id)}"`, "Re-solve"]);
 const wp = weekPlan(plan), w0 = wp.W[0], pat = (w0.pats[0]) || null;
 const next = SA.PROBS.find(p => p.pattern === pat && !SA.PR.solved[p.id]) || SA.PROBS.find(p => w0.pats.includes(p.pattern) && !SA.PR.solved[p.id]) || SA.PROBS.find(p => !SA.PR.solved[p.id]);
 const lvl = LEVELS[curLevel() - 1];
 if (next) out.push([`${pat ? E(pat) + ": " : ""}<b>${E(next.title)}</b> at level ${lvl.n} (${E(lvl.title.toLowerCase())})`, `data-st="todo-solve" data-id="${E(next.id)}" data-mode="${lvl.mode}"`, "Start"]);
 const blk = w0.items.find(x => x[1] !== "#practice");
 if (blk) out.push([E(blk[0]), `data-st="go" data-href="${blk[1]}"`, "Open"]);
 const csDue = C.CSQ.filter((_, i) => { const d = bucket("cs", {})[i]; return !d || d.next <= SA.today(); }).length;
 if (out.length < 3 && csDue) out.push([`${csDue} CS cards are due`, `data-st="go" data-href="#eng" data-tab="cs"`, "Review"]);
 return out.slice(0, 3);
}
function placementBox(plan) {
 const pl = plan.placement || (plan.placement = {step: 0, res: [], quiz: [], done: false});
 if (pl.done) { const q = pl.quiz.filter(x => x === 0).length; return `<div class="note"><b>Placement check done.</b> ${pl.res.map(r => `${E(r.title)}: ${r.v === "Accepted" ? `solved, independence ${r.ind}` : "not solved yet"}`).join(" · ")} · Quick questions: ${q} of ${C.PLACEMENT_QUIZ.length}. Your plan starts from your weakest patterns.</div>`; }
 if (pl.step < 2) { const pick = placementProblem(pl.step); return `<div class="callout"><div><b>Placement check · part ${pl.step + 1} of 3</b><p class="small" style="margin:2px 0 0">${pl.step === 0 ? "About 45 minutes in total: an Easy problem (15 min), a Medium (25 min), then 8 quick questions. No hints. It sets where your plan starts." : "Next: a Medium problem with 25 minutes."}</p></div><button class="btn primary" data-st="plstart" data-id="${E(pick.id)}">${pl.step === 0 ? "Start the check" : "Next problem"}</button></div>`; }
 const qi = pl.quiz.length, q = C.CSQ[C.PLACEMENT_QUIZ[qi]];
 return `<div class="callout col"><b>Placement check · part 3: quick question ${qi + 1} of ${C.PLACEMENT_QUIZ.length}</b><p style="margin:0">${E(q[1])}</p><div class="opts">${shuffled(q[2], C.PLACEMENT_QUIZ[qi]).map(([o, oi]) => `<button class="opt" data-st="plq" data-o="${oi}">${E(o)}</button>`).join("")}</div></div>`;
}
function placementProblem(step) {
 const want = step === 0 ? "Easy" : "Medium", seen = ((SA.S.plan || {}).placement || {}).res || [];
 const fresh = SA.PROBS.filter(p => p.diff === want && !SA.PR.solved[p.id] && !seen.some(r => r.pid === p.id));
 return fresh[0] || SA.PROBS.find(p => p.diff === want);
}
SA.planCard = () => {
 const plan = SA.S.plan, st = ST();
 if (!plan || st.planEdit) { const f = plan || {company: "product", level: "sde2", date: SA.addDays(SA.today(), 42), hours: 2};
  return `<section class="card plancard"><div class="head"><h2>${plan ? "Edit your target" : "Set your target"}</h2><span class="muted small">Saans builds a week-by-week plan from this and your progress</span></div>
   <form id="planform" class="planf">
    <div><div style="font-weight:600;margin-bottom:6px">Where are you interviewing?</div>${seg("pfco", Object.entries(COMPANY), f.company)}</div>
    <div class="grid2" style="gap:12px"><div><div style="font-weight:600;margin-bottom:6px">Role level</div>${seg("pflv", [["sde1", "SDE-1"], ["sde2", "SDE-2"], ["senior", "Senior"]], f.level)}</div>
     <div><div style="font-weight:600;margin-bottom:6px">Time each day</div>${seg("pfhr", [[1, "About 1 hour"], [2, "About 2 hours"], [3, "3 or more"]], f.hours)}</div></div>
    <label for="pf-date" style="max-width:260px">Interview date (or your best guess)<input id="pf-date" type="date" required value="${E(f.date)}" min="${SA.today()}"></label>
    <div class="row"><button class="btn primary" type="submit">${plan ? "Save" : "Make my plan"}</button>${plan ? `<button class="btn" type="button" data-st="planx">Cancel</button>` : ""}</div>
   </form></section>`; }
 const wp = weekPlan(plan), w0 = wp.W[0], three = todayThree(plan);
 return `<section class="card plancard"><div class="head"><div><h2>${wp.days} days to go</h2><p class="muted small" style="margin:2px 0 0">${E(COMPANY[plan.company])} · ${{sde1: "SDE-1", sde2: "SDE-2", senior: "Senior"}[plan.level]} · interview ${SA.nice(plan.date)}</p></div><button class="btn small" data-st="planedit">Edit target</button></div>
  ${placementBox(plan)}
  <div class="grid2" style="gap:20px">
   <div><h3>Today's three things</h3><ol class="three">${three.map(([t, attr, b]) => `<li><span>${t}</span><button class="btn small" ${attr}>${b}</button></li>`).join("")}</ol></div>
   <div><h3>This week</h3><ul class="cons">${w0.items.map(([t]) => `<li>${E(t)}</li>`).join("")}</ul>
    <details><summary class="small" style="cursor:pointer;font-weight:600">All ${wp.W.length} weeks</summary><ol class="weeks">${wp.W.map((w, i) => `<li><b>Week ${i + 1}</b> <span class="muted small">from ${SA.nice(w.start)}</span><br><span class="small">${w.items.map(x => E(x[0])).join(" · ")}</span></li>`).join("")}</ol></details></div>
  </div></section>`;
};
SA.onAttempt = rec => {
 const plan = SA.S.plan; if (!plan || rec.mode !== "placement" || !plan.placement || plan.placement.done) return;
 plan.placement.res.push({pid: rec.pid, title: rec.title, v: rec.v, ind: rec.ind}); plan.placement.step = Math.min(2, plan.placement.step + 1); save();
};
SA.insightsExtra = () => {
 const R = readinessRounds(), st = SA.patternStats().filter(x => x.count);
 return `<div class="grid2" style="margin-top:24px"><section class="card"><h3>Readiness by round</h3><div class="bars">${Object.keys(RNAME).map(k => SA.bar(RNAME[k], R[k][0])).join("")}</div></section>
  <section class="card"><h3>Tension before and after timed rounds</h3>${tensionChart(SA.S.attempts || [])}</section>
  <section class="card"><h3>Solved from scratch</h3><p class="small muted" style="margin:0">A pattern counts as solid once you've re-solved a problem in it with no hints.</p><div class="scroll"><table class="subs"><tbody>${st.map(x => `<tr><td>${E(x.name)}</td><td>${x.solid ? `<span class="tag ok">Solid · ${x.solid}</span>` : `<span class="tag">Learning</span>`}</td><td class="num muted">${Math.round((x.strength || 0) * 100)}</td></tr>`).join("") || `<tr><td class="muted">No problems yet.</td></tr>`}</tbody></table></div></section></div>`;
};

/* ======================= events ======================= */
function stashEditors() {
 const st = ST(), lang = SA.PR.lang;
 const lc = $("#lab-code"); if (lc && st.labOpen) labS(st.labOpen).code[lang] = lc.value;
 const mc = $("#mc-code"); if (mc && st.mcOpen) mcS(st.mcOpen).code[lang] = mc.value;
 const dc = $("#dbg-code"); if (dc && st.dbgOpen) dbgS(st.dbgOpen).code[lang] = dc.value;
 const pr = $("#pr-text"); if (pr) st.prText = pr.value;
 const sq = $("#sql-q"); if (sq) { const Q = bucket("sql", {}), t = C.SQL_TASKS.find(x => x.id === st.sqlOpen) || C.SQL_TASKS[0]; Q[t.id] = Object.assign(Q[t.id] || {}, {q: sq.value}); }
}
function rer() { stashEditors(); save(); SA.render(); }
let prT = null;
document.addEventListener("click", async e => {
 const b = e.target.closest("[data-st]"); if (!b || b.tagName === "SELECT" || (b.tagName === "INPUT" && b.type !== "checkbox")) return;
 const a = b.dataset.st, st = ST(), v = b.dataset.v;
 if (a === "tab") { st[b.dataset.k] = v; if (b.dataset.k === "lldTab") { st.labOpen = null; st.mcOpen = null; } if (b.dataset.k === "engTab") { st.dbgOpen = null; st.revOpen = null; } rer(); }
 else if (a === "mic") SA.micToggle(b.dataset.mic);
 else if (a === "go") { if (b.dataset.tab) st.engTab = b.dataset.tab; save(); location.hash = b.dataset.href; }
 /* mock */
 else if (a === "mockgo") { const id = st.mockPick || suggestProblem(); SA.openProblem(id, b.dataset.mode); }
 else if (a === "todo-solve") SA.openProblem(b.dataset.id, b.dataset.mode);
 /* labs */
 else if (a === "labopen") { st.labOpen = b.dataset.id; const s = labS(b.dataset.id); s.view = Math.min(s.passed, C.LABS.find(l => l.id === b.dataset.id).stages.length - 1); rer(); }
 else if (a === "labback") { stashEditors(); st.labOpen = null; rer(); }
 else if (a === "labview") { stashEditors(); labS(st.labOpen).view = +b.dataset.i; rer(); }
 else if (a === "labrun" || a === "labsubmit") {
  stashEditors(); save(); const lab = C.LABS.find(l => l.id === st.labOpen), s = labS(lab.id), v2 = Math.min(s.view, Math.min(s.passed, lab.stages.length - 1)), out = $("#lab-out");
  const scripts = a === "labrun" ? [lab.stages[v2].sample] : lab.stages.slice(0, v2 + 1).flatMap(x => x.tests);
  b.disabled = true; const o = await runProgram("lab-" + lab.id, s.code[SA.PR.lang] ?? STARTER[SA.PR.lang], scripts, LAB_REF[lab.id], out, a === "labrun" ? "sample" : "test scripts, including earlier stages"); b.disabled = false;
  if (a === "labsubmit" && o.v === "Accepted") { if (s.passed <= v2) { s.passed = v2 + 1; save(); }
   if (v2 + 1 < lab.stages.length) { out.insertAdjacentHTML("beforeend", `<div class="calm"><p><b>Stage ${v2 + 1} passed. A change request just arrived.</b> Before you code it, take one breath and ask: where should this change live?</p><button class="btn primary small" data-st="labnext">Open stage ${v2 + 2}</button></div>`); }
   else out.insertAdjacentHTML("beforeend", `<p class="small" style="margin:8px 0 0">All stages done. Your design absorbed every change request.</p>`);
   SA.toast("Stage " + (v2 + 1) + " passed"); }
 }
 else if (a === "labnext") { const s = labS(st.labOpen); s.view = s.passed; rer(); scrollTo({top: $("nav.tabs").offsetTop, behavior: "smooth"}); }
 else if (a === "labreview") { if (!SA.AI) return; stashEditors(); const lab = C.LABS.find(l => l.id === st.labOpen), s = labS(lab.id), box = $("#labrev"); b.disabled = true; box.innerHTML = `<p class="small muted">Reading your code…</p>`;
  try { const r = await SA.AI(`You are a senior engineer reviewing a low-level design exercise. The candidate built "${lab.title}" and has passed ${s.passed} of ${lab.stages.length} stages, where each stage added a change request: ${lab.stages.map(x => x.title).join("; ")}. Review their code for design quality only (not correctness): responsibilities per class, how easily the next change request would fit (open/closed), naming, and duplication. Give exactly 3 short, specific, kind bullet points starting with "- ", then one line starting "Next:" with the single most useful refactor. No code blocks.\n\nCode (${SA.PR.lang}):\n${String(s.code[SA.PR.lang] || "").slice(0, 6000)}`, {modelTier: "default"}); s.review = String(r.text || "").trim(); save(); box.innerHTML = `<div class="note">${E(s.review).replace(/\n/g, "<br>")}</div>`; }
  catch (err) { box.innerHTML = `<p class="small muted">${aiErr(err)}</p>`; } b.disabled = false; }
 /* machine coding */
 else if (a === "mcopen") { st.mcOpen = b.dataset.id; rer(); }
 else if (a === "mcback") { stashEditors(); st.mcOpen = null; rer(); }
 else if (a === "mcstart") { b.disabled = true; SA.miniBreath(3, () => { const s = mcS(st.mcOpen); Object.assign(s, {start: Date.now(), end: null, retry: false, result: s.result, best: 0}); rer(); }); }
 else if (a === "mcretry") { const s = mcS(st.mcOpen); s.retry = true; s.start = null; rer(); }
 else if (a === "mcrun" || a === "mcsubmit") {
  stashEditors(); save(); const m = C.MC.find(x => x.id === st.mcOpen), s = mcS(m.id), out = $("#mc-out"); b.disabled = true;
  const o = await runProgram("mc-" + m.id, s.code[SA.PR.lang] ?? STARTER[SA.PR.lang], a === "mcrun" ? [m.sample] : m.tests, MC_REF[m.id], out, a === "mcrun" ? "sample" : "hidden scripts"); b.disabled = false;
  if (a === "mcsubmit") { const p = Math.round(o.passed / o.total * 100); s.runs++; if (p > s.best) s.best = p; save(); const bb = $("#mcbest"); if (bb) bb.textContent = s.best + "%"; }
 }
 else if (a === "mcfinish") { if (!SA.armed(b)) return; stashEditors(); const s = mcS(st.mcOpen); s.end = Date.now(); s.result = {functional: s.best, rub: null, mins: Math.round((s.end - s.start) / 60000), avg: 0}; rer(); }
 else if (a === "mcrate") b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
 else if (a === "mcsaverub") { const s = mcS(st.mcOpen), rub = {}; let ok = true; MC_RUB.forEach(([k]) => { const on = document.querySelector(`[data-mk="${k}"] [aria-pressed=true]`); if (on) rub[k] = +on.dataset.v; else ok = false; }); if (!ok) { SA.toast("Score all four first"); return; } Object.assign(s.result, {rub, by: "self", avg: +(Object.values(rub).reduce((x, y) => x + y, 0) / 4).toFixed(1)}); rer(); }
 else if (a === "mcai") { if (!SA.AI) return; const m = C.MC.find(x => x.id === st.mcOpen), s = mcS(m.id), box = $("#mcai"); b.disabled = true; box.innerHTML = `<p class="small muted">The evaluator is reading your code…</p>`;
  try { const r = await SA.AI.json(`You evaluate machine coding rounds at an Indian product company. The task was "${m.title}": ${m.brief.join(" ")} Must-haves: ${m.must.join("; ")}. Good-to-haves: ${m.good.join("; ")}. The candidate passed ${s.best}% of hidden test scripts. Score their code 1-4 on: modular (clear classes/modules, parsing separate from logic), extend (new types or rules need new code, not edits everywhere), edge (bad input handled), read (names, small functions). Be fair and specific. Reply as JSON only: {"modular":n,"extend":n,"edge":n,"read":n,"notes":"two or three sentences: the strongest point and the most important improvement"}\n\nCode (${SA.PR.lang}):\n${String(s.code[SA.PR.lang] || "").slice(0, 7000)}`, {modelTier: "default"});
   const rub = {}; MC_RUB.forEach(([k]) => rub[k] = Math.max(1, Math.min(4, Math.round(+r[k] || 1)))); Object.assign(s.result, {rub, by: "claude", notes: String(r.notes || "").slice(0, 600), avg: +(Object.values(rub).reduce((x, y) => x + y, 0) / 4).toFixed(1)}); rer(); }
  catch (err) { box.innerHTML = `<p class="small muted">${aiErr(err)}</p>`; b.disabled = false; } }
 /* HLD */
 else if (a === "hlcheck") { const s = hldS(st.hldItem || Object.keys(C.HLD)[0]); s.checked = true; rer(); }
 else if (a === "hlstarter") { const item = st.hldItem || Object.keys(C.HLD)[0], s = hldS(item); if (s.flows && !SA.armed(b)) return; s.flows = C.HLD[item].flows; rer(); }
 else if (a === "hlcv") { const s = hldS(st.hldItem || Object.keys(C.HLD)[0]); s.ci = +v; s.reveal = null; rer(); }
 else if (a === "hlreveal") { const s = hldS(st.hldItem || Object.keys(C.HLD)[0]); s.reveal = s.ci || 0; rer(); }
 else if (a === "hltick") { const s = hldS(st.hldItem || Object.keys(C.HLD)[0]), ci = s.ci || 0; s.ticks[ci] = s.ticks[ci] || []; s.ticks[ci][+b.dataset.j] = b.checked; save(); }
 else if (a === "hlask" || a === "hlgrade") { if (!SA.AI) return; const item = st.hldItem || Object.keys(C.HLD)[0], s = hldS(item), box = $("#hl-ai"); b.disabled = true;
  try {
   if (a === "hlask") { box.insertAdjacentHTML("afterbegin", `<p class="small muted">Thinking of a follow-up…</p>`); const r = await SA.AI.json(`You are a senior system design interviewer. Read the candidate's work so far and ask ONE sharp follow-up question that pushes on a weak spot in THEIR design (a bottleneck, failure mode, consistency issue, or a number that doesn't add up). Don't repeat these earlier questions: ${s.ai.map(x => x.q).join(" | ") || "none"}. Keep it under 35 words.\n\n${hldContext(item, s)}\n\nReply as JSON only: {"q":"the question"}`, {modelTier: "default"}); s.ai.push({q: String(r.q || "").slice(0, 300)}); }
   else { const last = s.ai[s.ai.length - 1], ans = ($("#hl-aians") || {}).value || ""; last.a = ans; const r = await SA.AI.json(`You are a senior system design interviewer grading one answer. Question: "${last.q}". Candidate's answer: "${ans.slice(0, 2000)}". Context of their design:\n${hldContext(item, s)}\nGrade 1-4 on whether they name what breaks, a concrete fix, and the trade-off it costs. Reply as JSON only: {"score":n,"fb":"two short sentences: what was good, what was missing"}`, {modelTier: "default"}); last.score = Math.max(1, Math.min(4, Math.round(+r.score || 1))); last.fb = String(r.fb || "").slice(0, 400); }
   rer();
  } catch (err) { box.insertAdjacentHTML("afterbegin", `<p class="small muted">${aiErr(err)}</p>`); b.disabled = false; } }
 /* stories */
 else if (a === "storyedit") { st.storyEdit = b.dataset.id; rer(); }
 else if (a === "storycancel") { st.storyEdit = null; rer(); }
 else if (a === "storydel") { if (!SA.armed(b)) return; st.stories = bucket("stories", []).filter(x => x.id !== b.dataset.id); rer(); }
 else if (a === "prcomp") { st.prComp = v; st.prQ = 0; st.prDone = false; st.prRun = false; st.prText = ""; st.prAI = ""; clearInterval(prT); rer(); }
 else if (a === "prnext") { st.prQ = (st.prQ || 0) + 1; st.prDone = false; st.prRun = false; st.prText = ""; st.prAI = ""; clearInterval(prT); rer(); }
 else if (a === "prstart") { stashEditors(); st.prRun = Date.now(); st.prDone = false; rer(); const ta = $("#pr-text"); if (ta) ta.focus(); }
 else if (a === "prdone") { stashEditors(); clearInterval(prT); st.prRun = false; st.prDone = true; const pr = SA.shuffle(SA.rng(Date.now() % 9973 + 1), C.PROBES.slice()); st.prProbes = pr.slice(0, 2); bucket("practice", []).push({date: SA.today(), comp: st.prComp || COMPS()[0], words: words(st.prText)}); rer(); }
 else if (a === "prai") { if (!SA.AI) return; stashEditors(); const comp = st.prComp || COMPS()[0], q = C.COMPETENCIES[comp][(st.prQ || 0) % 3], box = $("#pr-ai"); b.disabled = true; box.innerHTML = `<p class="small muted">Listening…</p>`;
  try { const r = await SA.AI.json(`You are a behavioural interviewer at a large tech company. The question was: "${q}". The candidate answered:\n"""${String(st.prText || "").slice(0, 3000)}"""\nAsk ONE probing follow-up that tests whether the story is really theirs and how deep their ownership went (specific decisions, numbers, conflict, what they'd change). Under 30 words. Reply as JSON only: {"q":"..."}`, {modelTier: "default"}); st.prAI = String(r.q || "").slice(0, 300); rer(); }
  catch (err) { box.innerHTML = `<p class="small muted">${aiErr(err)}</p>`; b.disabled = false; } }
 else if (a === "pjgen") { stashEditors(); const pj = bucket("proj", {name: "", text: "", qs: []}), name = pj.name.trim() || "your project"; const have = new Set(pj.qs.map(q => q.q)); C.PROJECT_Q.map(t => t.replace("{p}", name)).forEach(q => { if (!have.has(q)) pj.qs.push({q, a: "", conf: 0}); }); rer(); }
 else if (a === "pjai") { if (!SA.AI) return; const pj = bucket("proj", {name: "", text: "", qs: []}), box = $("#pj-ai"); if (!pj.text.trim()) { box.innerHTML = `<p class="small muted">Paste a description first.</p>`; return; } b.disabled = true; box.innerHTML = `<p class="small muted">Reading your project…</p>`;
  try { const r = await SA.AI.json(`You are an experienced engineering interviewer preparing a project deep-dive round. Based only on what the candidate wrote below, write 8 specific, probing questions about THIS project: architecture choices and alternatives, numbers and scale, the hardest bug, failures, testing, trade-offs, and what they'd change. Each under 25 words. Reply as JSON only: {"questions":["...", "..."]}\n\nProject name: ${pj.name}\nCandidate's text:\n"""${pj.text.slice(0, 4000)}"""`, {modelTier: "default"}); const have = new Set(pj.qs.map(q => q.q)); (r.questions || []).slice(0, 10).reverse().forEach(q => { q = String(q).slice(0, 240); if (q && !have.has(q)) pj.qs.unshift({q, a: "", conf: 0, ai: true}); }); rer(); }
  catch (err) { box.innerHTML = `<p class="small muted">${aiErr(err)}</p>`; b.disabled = false; } }
 else if (a === "pjconf") { const pj = bucket("proj", {qs: []}), q = pj.qs[+b.dataset.i]; if (q) { q.conf = +v; b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); save(); } }
 /* engineering */
 else if (a === "dbgopen") { st.dbgOpen = b.dataset.id; st.dbgReveal = null; rer(); }
 else if (a === "dbgback") { stashEditors(); st.dbgOpen = null; rer(); }
 else if (a === "dbgreveal") { if (!SA.armed(b)) return; st.dbgReveal = st.dbgOpen; rer(); }
 else if (a === "dbgreset") { if (!SA.armed(b)) return; const s = dbgS(st.dbgOpen); delete s.code[SA.PR.lang]; rer(); }
 else if (a === "dbgrun") { stashEditors(); save(); const d = C.DEBUG.find(x => x.id === st.dbgOpen), s = dbgS(d.id), out = $("#dbg-out"), p = dbgProb(d), lang = SA.PR.lang, code = s.code[lang] ?? (lang === "python" ? d.pyc : d.js);
  b.disabled = true; out.innerHTML = `<p class="muted">Running ${d.tests.length} tests…</p>`; const exp = d.tests.map(t => DEBUG_REF[d.id](...SA.clone(t))); const res = await SA.judge(p, lang, code, d.tests, m => { out.innerHTML = `<p class="muted">${E(m)}</p>`; }); b.disabled = false;
  const o = SA.judgeOutcome(p, d.tests, exp, res);
  out.innerHTML = `<div class="verdict ${o.v === "Accepted" ? "ok" : "bad"}"><b>${o.v === "Accepted" ? "All tests pass" : E(o.v)}</b><span>${o.passed} of ${o.total} tests</span></div>` + (res.ce ? `<pre class="ex">${E(res.ce)}</pre>` : d.tests.map((t, i) => SA.testRow(i, t, exp[i], res.results[i], p, false)).join(""));
  if (o.v === "Accepted" && !s.solved) { s.solved = true; save(); SA.toast("Fixed. Well debugged."); setTimeout(rer, 1200); } }
 else if (a === "revopen") { st.revOpen = b.dataset.id; rer(); }
 else if (a === "revback") { st.revOpen = null; rer(); }
 else if (a === "revflag") { const s = revS(st.revOpen); if (s.done) return; const n = b.dataset.n; if (s.flags[n] != null) delete s.flags[n]; else s.flags[n] = ""; rer(); const inp = document.querySelector(`[data-revc="${n}"]`); if (inp) inp.focus(); }
 else if (a === "revdone") { const r = C.REVIEWS.find(x => x.id === st.revOpen), s = revS(r.id); if (!Object.keys(s.flags).length) { SA.toast("Flag at least one line first"); return; } s.done = true; s.score = Object.keys(revMatch(r, s.flags)).length; rer(); }
 else if (a === "revredo") { const s = revS(st.revOpen); s.flags = {}; s.done = false; s.score = null; rer(); }
 else if (a === "conc") { bucket("conc", {})[b.dataset.q] = +b.dataset.o; rer(); }
 else if (a === "sqlopen") { stashEditors(); st.sqlOpen = b.dataset.id; rer(); }
 else if (a === "sqlrun") { stashEditors(); save(); const t = C.SQL_TASKS.find(x => x.id === st.sqlOpen) || C.SQL_TASKS[0], Q = bucket("sql", {}), s = Q[t.id] || (Q[t.id] = {}), out = $("#sql-out"), q = (s.q || "").trim();
  if (!q) { out.innerHTML = `<p class="small muted">Write a query first.</p>`; return; }
  out.innerHTML = `<p class="muted">${SQLDB ? "Running…" : "Loading SQLite…"}</p>`;
  try { await loadSQL(); } catch (err) { out.innerHTML = `<div class="verdict bad"><b>SQL couldn't load here</b><p>Check your internet connection and try again.</p></div>`; return; }
  let mine; try { mine = sqlRun(q); } catch (err) { out.innerHTML = `<div class="verdict bad"><b>SQL error</b><p>${E(err.message)}</p></div>`; return; }
  const ref = sqlRun(t.ref), ok = sameResult(mine, ref, t.ordered);
  if (ok && !s.solved) { s.solved = true; save(); }
  out.innerHTML = `<div class="verdict ${ok ? "ok" : "bad"}"><b>${ok ? "Correct" : "Not the expected result"}</b><span>${mine.values.length} row${mine.values.length === 1 ? "" : "s"}</span></div>${resTable(mine)}${ok ? "" : `<details><summary class="small" style="cursor:pointer;font-weight:600">Show the expected result</summary>${resTable(ref)}<p class="small muted">${t.ordered ? "Row order matters for this one." : "Row order doesn't matter."} Column names don't need to match.</p></details>`}`; }
 else if (a === "cstopic") { st.csTopic = v; st.csCur = null; st.csAns = null; rer(); }
 else if (a === "csans") { const D = bucket("cs", {}), qi = (() => { const topic = st.csTopic || "All", today = SA.today(), pool = C.CSQ.map((q, i) => [q, i]).filter(([q]) => topic === "All" || q[0] === topic), due = pool.filter(([, i]) => !D[i] || D[i].next <= today); return st.csCur != null && pool.some(([, i]) => i === st.csCur) ? st.csCur : due[0][1]; })();
  const o = +b.dataset.o, cur = D[qi] || {box: 0}; cur.box = o === 0 ? Math.min(4, cur.box + 1) : 0; cur.next = SA.addDays(SA.today(), [1, 3, 7, 21, 21][cur.box] || 1); if (o !== 0) cur.next = SA.addDays(SA.today(), 1); D[qi] = cur; st.csCur = qi; st.csAns = o; rer(); }
 else if (a === "csnext") { st.csCur = null; st.csAns = null; rer(); }
 /* plan */
 else if (["pfco", "pflv", "pfhr"].includes(a)) b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
 else if (a === "planedit") { st.planEdit = true; rer(); }
 else if (a === "planx") { st.planEdit = false; rer(); }
 else if (a === "plstart") { SA.openProblem(b.dataset.id, "placement", {limit: (SA.S.plan.placement.step === 0 ? 15 : 25)}); }
 else if (a === "plq") { const pl = SA.S.plan.placement; pl.quiz.push(+b.dataset.o); if (pl.quiz.length >= C.PLACEMENT_QUIZ.length) pl.done = true; rer(); if (pl.done) SA.toast("Placement check done. Your plan is ready."); }
});
document.addEventListener("submit", e => {
 const f = e.target, st = ST();
 if (f.id === "storyform") { e.preventDefault(); const S = bucket("stories", []), get = k => f.querySelector("#sf-" + k).value.trim(), tags = [...f.querySelectorAll("[name=tags]:checked")].map(x => x.value);
  const data = {title: get("title"), s: get("s"), t: get("t"), a: get("a"), r: get("r"), tags};
  if (st.storyEdit) { Object.assign(S.find(x => x.id === st.storyEdit) || {}, data); st.storyEdit = null; } else S.push({id: SA.uid(), ...data});
  rer(); SA.toast("Story saved"); }
 if (f.id === "planform") { e.preventDefault(); const pick = k => (f.querySelector(`[data-st="${k}"][aria-pressed=true]`) || {}).dataset; const old = SA.S.plan;
  SA.S.plan = {company: pick("pfco").v, level: pick("pflv").v, hours: +pick("pfhr").v, date: f.querySelector("#pf-date").value || SA.addDays(SA.today(), 42), created: old ? old.created : SA.today(), placement: old ? old.placement : {step: 0, res: [], quiz: [], done: false}};
  st.planEdit = false; rer(); SA.toast("Plan ready. Start with today's three things."); }
}, true);
document.addEventListener("input", e => {
 const t = e.target, st = ST();
 if (t.dataset.hl) { const item = st.hldItem || Object.keys(C.HLD)[0], s = hldS(item); s[t.dataset.hl] = t.value; if (t.dataset.hl === "flows") { const d = $("#hl-diag"); if (d) d.innerHTML = diagram(t.value); } save(); }
 else if (t.dataset.est) { const item = st.hldItem || Object.keys(C.HLD)[0], s = hldS(item); s.est = Object.assign({}, C.HLD[item].est, s.est || {}, {[t.dataset.est]: +t.value || 0}); save(); }
 else if (t.dataset.guess) { const s = hldS(st.hldItem || Object.keys(C.HLD)[0]); s.guess[t.dataset.guess] = t.value; save(); }
 else if (t.dataset.hla != null) { const s = hldS(st.hldItem || Object.keys(C.HLD)[0]); s.ans[t.dataset.hla] = t.value; save(); }
 else if (t.id === "hl-aians") { const s = hldS(st.hldItem || Object.keys(C.HLD)[0]), last = s.ai[s.ai.length - 1]; if (last) { last.a = t.value; save(); } }
 else if (t.dataset.pj) { const pj = bucket("proj", {name: "", text: "", qs: []}); pj[t.dataset.pj] = t.value; save(); }
 else if (t.dataset.pja != null) { const q = bucket("proj", {qs: []}).qs[+t.dataset.pja]; if (q) { q.a = t.value; save(); } }
 else if (t.dataset.revc) { revS(st.revOpen).flags[t.dataset.revc] = t.value; save(); }
 else if (t.id === "pr-text") { st.prText = t.value; save(); }
 else if (t.dataset.ed) { clearTimeout(t._tm); t._tm = setTimeout(() => { stashEditors(); save(); }, 400); }
});
document.addEventListener("change", e => {
 const t = e.target, st = ST();
 if (t.dataset.st === "lang") { stashEditors(); SA.PR.lang = t.value; SA.psave(); rer(); }
 else if (t.dataset.st === "mockpick") { st.mockPick = t.value; save(); }
 else if (t.dataset.st === "hlitem") { st.hldItem = t.value; rer(); }
});
document.addEventListener("keydown", e => {
 const t = e.target; if (!(t.tagName === "TEXTAREA" && t.dataset.ed)) return;
 const ind = SA.PR.lang === "python" && t.dataset.ed !== "sql" ? "    " : "  ", v = t.value, s = t.selectionStart, en = t.selectionEnd;
 if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); const btn = document.querySelector({lab: "[data-st=labrun]", mc: "[data-st=mcrun]", dbg: "[data-st=dbgrun]", sql: "[data-st=sqlrun]"}[t.dataset.ed]); if (btn) btn.click(); return; }
 if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); t.setRangeText(ind, s, en, "end"); t.dispatchEvent(new Event("input", {bubbles: true})); }
 else if (e.key === "Enter" && !e.shiftKey && t.dataset.ed !== "sql") { const ls = v.lastIndexOf("\n", s - 1) + 1, line = v.slice(ls, s), cur = (line.match(/^\s*/) || [""])[0], more = /[:{\[(]\s*$/.test(line) ? ind : ""; e.preventDefault(); t.setRangeText("\n" + cur + more, s, en, "end"); t.dispatchEvent(new Event("input", {bubbles: true})); }
});
/* timers for machine coding and story practice */
setInterval(() => {
 const st = window.SAANS && window.SAANS.S && ST();
 const mt = $("#mctimer"); if (mt && st.mcOpen) { const s = mcS(st.mcOpen); if (s.start && !s.end) { const left = 90 * 60000 - (Date.now() - s.start); mt.textContent = left < 0 ? "+" + SA.mmss(-left) : SA.mmss(left); mt.classList.toggle("over", left < 0); if (left < 0 && !s.warned) { s.warned = true; SA.toast("90 minutes are up. Finish the round when you're ready."); } } }
 const pt = $("#prtimer"); if (pt && st.prRun) { const left = 150000 - (Date.now() - st.prRun); pt.textContent = left < 0 ? "+" + SA.mmss(-left) : SA.mmss(left); pt.classList.toggle("over", left < 0); }
}, 1000);
SA.after.lld = () => {}; SA.after.eng = () => { if (ST().engTab === "sql") loadSQL().catch(() => {}); };
SA.LAB_REF = LAB_REF; SA.MC_REF = MC_REF; SA.DEBUG_REF = DEBUG_REF; SA.diagram = diagram;
})();
