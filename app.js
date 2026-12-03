{
const SA=window.SAANS=window.SAANS||{views:{},after:{}};SA.views=SA.views||{};SA.after=SA.after||{};
const C=window.SAANS_CONTENT||{};
let AI=null,DICT=null,dictWired=false,micT=null,micOn=false;
function wireDict(){if(!DICT||dictWired)return;dictWired=true;
 DICT.onPartial(({text})=>{const s=document.getElementById("micpart");if(s)s.textContent=text?"…"+String(text).slice(-40):""});
 DICT.onFinal(({text})=>{const t=micT&&document.getElementById(micT);if(t&&text){t.value=(t.value&&!/\s$/.test(t.value)?t.value+" ":t.value)+text;t.dispatchEvent(new Event("input",{bubbles:true}))}const s=document.getElementById("micpart");if(s)s.textContent=""});
 DICT.onState(({state})=>{micOn=state==="listening";document.querySelectorAll("[data-mic]").forEach(b=>{b.textContent=micOn&&b.dataset.mic===micT?"Stop":"Speak";b.setAttribute("aria-pressed",micOn&&b.dataset.mic===micT)})});
}
function micToggle(target){if(!DICT)return;wireDict();if(micOn){DICT.stop().catch(()=>{});return}micT=target;DICT.start().catch(e=>{(window.SAANS.toast||alert)(e&&e.code==="not_granted"?"Microphone not allowed here. You can type instead.":"Couldn't start the microphone. You can type instead.")})}
const PATTERNS=["Arrays & hashing","Two pointers","Sliding window","Stack & queue","Binary search","Linked list","Trees","Tries","Heaps","Backtracking","Graphs","Shortest paths","DP 1-D","DP 2-D","Greedy","Intervals","Bits & math"];
const MISTAKES=["None","Wrong approach","Bug in code","Missed edge case","Time pressure","Concept gap"];
const DESIGN={
 lld:{title:"Low-level design",steps:["Requirements","Classes","Relationships","Patterns","Edge cases","Extensibility"],items:["Parking lot","Elevator system","Library management","Expense sharing app","LRU cache","Vending machine","Movie ticket booking","Logging framework","Snake and ladder","Food delivery orders"]},
 hld:{title:"High-level design",steps:["Requirements","Estimates","APIs","Data model","High-level diagram","Deep dives","Trade-offs"],items:["URL shortener","Chat system","News feed","Rate limiter","Notification service","Ride booking","Payment system","File storage & sync","Search autocomplete","Video streaming"]}};
const MODES={sigh:{label:"Cyclic sighing: two breaths in, one long breath out",steps:[["Breathe in through the nose",2,1],["A little more, top up",1,1.08],["Slowly out through the mouth",6,.55]]},paced:{label:"Slow 4–6: in for four, out for six",steps:[["Breathe in",4,1],["Breathe out",6,.55]]}};
const SCORE={solo:1,hint:.6,stuck:.2};
const KEY="saans-calm-prep-v1";
const $=s=>document.querySelector(s);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const iso=d=>{const x=new Date(d);return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0")};
const today=()=>iso(Date.now());
const addDays=(s,n)=>{const d=new Date(s+"T12:00:00");d.setDate(d.getDate()+n);return iso(d)};
const nice=s=>new Date(s+"T12:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short"});
const uid=()=>Math.random().toString(36).slice(2,9);
const mmss=ms=>{const t=Math.max(0,Math.round(ms/1000));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};

function seed(){
 const t=today(),d=n=>addDays(t,-n);
 const P=(name,pattern,diff,outcome,mistake,minutes,days,note,next)=>({id:uid(),name,link:"",pattern,diff,outcome,mistake,minutes,note,date:d(days),next:next??addDays(d(days),outcome==="solo"?7:outcome==="hint"?3:1),interval:outcome==="solo"?7:outcome==="hint"?3:1,hist:[{d:d(days),s:SCORE[outcome]}]});
 return {example:true,mode:"sigh",blen:3,
  problems:[P("Two sum","Arrays & hashing","Easy","solo","None",12,13,"Hash map of value to index."),P("Longest substring without repeats","Sliding window","Medium","hint","Wrong approach",35,9,"Shrink window from the left when a repeat appears."),P("Course schedule","Graphs","Medium","stuck","Concept gap",45,3,"Cycle detection with in-degrees (Kahn). Revise topological sort."),P("Coin change","DP 1-D","Medium","stuck","Concept gap",40,1,"Bottom-up over amounts, min of dp[a-coin]+1."),P("Valid parentheses","Stack & queue","Easy","solo","None",8,6,"Push openers, match closers."),P("Search in rotated array","Binary search","Medium","hint","Missed edge case",30,4,"Decide which half is sorted first."),P("Merge intervals","Intervals","Medium","solo","None",20,2,"Sort by start, extend the last interval."),P("Number of islands","Graphs","Medium","hint","Bug in code",28,5,"Mark visited before pushing to the queue.")],
  design:{lld:{"Parking lot":{conf:3,steps:[1,1,1,0,0,1],date:d(4),note:"Strategy pattern for pricing."},"LRU cache":{conf:4,steps:[1,1,1,1,1,0],date:d(2),note:"Hash map + doubly linked list."},"Elevator system":{conf:2,steps:[1,1,0,0,0,0],date:d(7),note:""}},
   hld:{"URL shortener":{conf:4,steps:[1,1,1,1,1,1,0],date:d(5),note:"Base62 ids, cache hot links, 301 vs 302."},"Chat system":{conf:2,steps:[1,1,0,1,0,0,0],date:d(3),note:"WebSockets; still unsure about message ordering."},"Rate limiter":{conf:3,steps:[1,0,1,1,1,0,0],date:d(1),note:"Token bucket in Redis."}}},
  sessions:[[13,"DSA",25,3],[11,"HLD",40,2],[9,"DSA",25,3],[7,"LLD",40,3],[6,"DSA",25,4],[4,"HLD",40,3],[3,"DSA",50,4],[2,"LLD",25,4],[1,"DSA",40,4]].map(([n,track,minutes,calm])=>({id:uid(),date:d(n),track,minutes,calm,intention:"",learned:"",unclear:""})),
  breaths:[[6,3],[4,3],[3,1],[2,5],[1,3]].map(([n,m])=>({date:d(n),minutes:m})),
  attempts:[[13,"timed",4,3,"Accepted",100,"two-sum","Two Sum","Arrays & hashing","Easy"],[12,"timed",4,3,"Accepted",80,"valid-parentheses","Valid Parentheses","Stack & queue","Easy"],[11,"timed",3,2,"Accepted",100,"binary-search","Binary Search","Binary search","Easy"],[9,"talk",5,4,"Ended",0,"coin-change","Coin Change","DP 1-D","Medium"],[7,"talk",4,3,"Accepted",80,"merge-intervals","Merge Intervals","Intervals","Medium"],[5,"talk",4,2,"Accepted",100,"best-time-stock","Best Time to Buy and Sell Stock","Sliding window","Easy"],[3,"mock",4,3,"Accepted",72,"number-of-islands","Number of Islands","Graphs","Medium"],[1,"mock",3,2,"Accepted",92,"max-subarray","Maximum Subarray","DP 1-D","Medium"]].map(([n,mode,pre,post,v,ind,pid,title,pattern,diff],i)=>({id:uid(),pid,title,pattern,diff,date:d(n),mode,v,ind,hints:ind<100&&ind>=72&&mode!=="mock"?1:0,misses:ind<100&&mode==="mock"?1:0,mins:[12,14,9,25,22,15,24,19][i],limit:diff==="Easy"?15:25,over:i===3,pre,post,blank:i===3||i===6?1:0,narr:"",rubric:mode==="mock"?{by:"self",scores:i===6?{clarify:2,approach:3,code:3,testing:2,comm:3}:{clarify:3,approach:4,code:3,testing:3,comm:3},good:[],fix:[]}:null})),
  plan:null,studio:{},
  focus:null};
}
let S;
try{S=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){S=null}
if(!S||!S.problems)S=seed();
const blankS=(mode,blen)=>({example:false,mode,blen,problems:[],design:{lld:{},hld:{}},sessions:[],breaths:[],focus:null,attempts:[],plan:null,studio:{}});
S.attempts=S.attempts||[];S.studio=S.studio||{};if(S.plan===undefined)S.plan=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const toast=m=>{document.querySelectorAll(".toast").forEach(x=>x.remove());const el=document.createElement("div");el.className="toast";el.setAttribute("role","status");el.textContent=m;document.body.appendChild(el);setTimeout(()=>el.remove(),2600)};
const armed=btn=>{if(btn.dataset.armed==="1")return true;btn.dataset.armed="1";const old=btn.textContent;btn.textContent="Tap again to confirm";setTimeout(()=>{btn.dataset.armed="";btn.textContent=old},3000);return false};

/* ---------- breathing ---------- */
const orb=$("#orb"),phase=$("#phase"),bmeta=$("#bmeta"),bgo=$("#bgo");
const B={on:false,idx:0,cycles:0,until:0,goal:0,start:0,timer:null,label:""};
function setChips(){
 document.querySelectorAll("[data-act=mode]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===S.mode));
 document.querySelectorAll("[data-act=blen]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.v===S.blen));
 if(!B.on)bmeta.textContent=MODES[S.mode].label;
}
function startBreath(opt){
 stopBreath(false);
 Object.assign(B,{on:true,idx:0,cycles:0,start:Date.now(),until:opt.minutes?Date.now()+opt.minutes*60000:0,goal:opt.cycles||0,label:opt.label||""});
 bgo.textContent="Stop";step();
}
function step(){
 if(!B.on)return;
 const steps=MODES[S.mode].steps;
 if(B.idx===0&&((B.until&&Date.now()>=B.until)||(B.goal&&B.cycles>=B.goal)))return stopBreath(true);
 const [txt,dur,sc]=steps[B.idx];
 orb.style.transitionDuration=dur+"s";orb.style.transform="scale("+sc+")";orb.classList.toggle("out",sc<1);
 phase.textContent=txt;
 const left=B.until?" · "+mmss(B.until-Date.now())+" left":B.goal?" of "+B.goal:"";
 bmeta.textContent=(B.label?B.label+" · ":"")+"Breath "+(B.cycles+1)+left;
 B.idx=(B.idx+1)%steps.length;if(B.idx===0)B.cycles++;
 B.timer=setTimeout(step,dur*1000);
}
function stopBreath(done){
 if(!B.on)return;
 clearTimeout(B.timer);B.on=false;
 const mins=(Date.now()-B.start)/60000;
 if(mins>=.2){S.breaths.push({date:today(),minutes:Math.round(mins*10)/10});save()}
 orb.style.transitionDuration="1.5s";orb.style.transform="scale(.55)";orb.classList.remove("out");
 phase.textContent=done?"Well done. Notice how you feel.":"Paused";
 bgo.textContent="Start breathing";bmeta.textContent=MODES[S.mode].label;
 if(route()==="today"||route()==="insights")render();
}

/* ---------- focus sessions ---------- */
let pick={track:"DSA",minutes:25,nudge:20};
function panel(){
 const p=$("#panel"),f=S.focus;
 if(f&&f.phase==="run"){
  p.innerHTML=`<h2>Focus · ${esc(f.track)}</h2>${f.intention?`<p class="muted" style="margin:0">Intention: ${esc(f.intention)}</p>`:""}
   <div class="clock" id="clock">${mmss(Math.min(f.end-Date.now(),f.end-f.begin))}</div>
   <p class="small muted" style="margin:0">${f.nudge?`A three-breath pause every ${f.nudge} minutes.`:"No breath pauses this session."} Keep your phone away.</p>
   <div class="row"><button class="btn" data-act="pause">Three breaths now</button><button class="btn" data-act="endfocus">Finish early</button></div>`;
  return;
 }
 if(f&&f.phase==="reflect"){
  p.innerHTML=`<h2>How did it go?</h2><p class="muted small" style="margin:0">${Math.round(f.actual)} minutes of ${esc(f.track)}. Two lines are enough.</p>
   <form id="reflect" class="panel" style="padding:0">
    <label for="r-l">What did you understand better?<textarea id="r-l" name="learned"></textarea></label>
    <label for="r-u">What still feels unclear?<textarea id="r-u" name="unclear"></textarea></label>
    <div><div style="font-weight:600;margin-bottom:6px">How calm did you feel?</div><div class="seg" id="calmseg">${[1,2,3,4,5].map(n=>`<button type="button" data-act="calm" data-v="${n}" aria-pressed="${n===3}">${["Tense","Uneasy","Okay","Calm","Very calm"][n-1]}</button>`).join("")}</div></div>
    <button class="btn primary" type="submit">Save reflection</button>
   </form>`;
  return;
 }
 const due=S.problems.filter(x=>x.next<=today()).length;
 p.innerHTML=`<h2>Start a focus session</h2>
  <div><div style="font-weight:600;margin-bottom:6px">What are you preparing?</div><div class="seg">${["DSA","LLD","HLD"].map(t=>`<button type="button" data-act="ftrack" data-v="${t}" aria-pressed="${pick.track===t}">${t}</button>`).join("")}</div></div>
  <label for="f-int">One clear intention<input id="f-int" placeholder="e.g. Revise topological sort, then solve one graph problem"></label>
  <div><div style="font-weight:600;margin-bottom:6px">Length</div><div class="seg">${[25,40,50].map(n=>`<button type="button" data-act="fmin" data-v="${n}" aria-pressed="${pick.minutes===n}">${n} min</button>`).join("")}</div></div>
  <div><div style="font-weight:600;margin-bottom:6px">Breath pause</div><div class="seg">${[[20,"Every 20 min"],[30,"Every 30 min"],[0,"Off"]].map(([n,l])=>`<button type="button" data-act="fnudge" data-v="${n}" aria-pressed="${pick.nudge===n}">${l}</button>`).join("")}</div></div>
  <button class="btn primary" data-act="startfocus">Breathe for a minute, then start</button>
  <p class="small muted" style="margin:0">${due?`${due} problem${due>1?"s are":" is"} ready for a calm revisit today.`:"No revisits due today."}</p>`;
}
function tick(){
 const f=S.focus;
 if(!f||f.phase!=="run")return;
 const now=Date.now(),c=$("#clock");
 if(c)c.textContent=mmss(Math.min(f.end-now,f.end-f.begin));
 if(f.nudge&&now>=f.nextNudge&&now<f.end-60000&&!B.on){f.nextNudge=now+f.nudge*60000;save();startBreath({cycles:3,label:"Pause"});toast("Pause for three slow breaths")}
 if(now>=f.end)finishFocus();
}
function finishFocus(){const f=S.focus;f.phase="reflect";f.actual=Math.max(1,(Math.min(Date.now(),f.end)-f.begin)/60000);f.calm=3;save();panel();toast("Session complete. Take a moment to reflect.")}
setInterval(tick,1000);

/* ---------- derived ---------- */
const lastScore=p=>p.hist[p.hist.length-1].s;
function patternStats(){
 return PATTERNS.map(name=>{const ps=S.problems.filter(p=>p.pattern===name);return{name,count:ps.length,solid:ps.filter(p=>p.cold>0).length,strength:ps.length?ps.reduce((a,p)=>a+lastScore(p),0)/ps.length:null}});
}
function readiness(){
 const st=patternStats(),dsa=st.reduce((a,s)=>a+(s.strength||0),0)/st.length;
 const des=k=>DESIGN[k].items.reduce((a,i)=>a+((S.design[k][i]?.conf||0)/5),0)/DESIGN[k].items.length;
 return{dsa:Math.round(dsa*100),lld:Math.round(des("lld")*100),hld:Math.round(des("hld")*100)};
}
const weekFocus=()=>{const from=addDays(today(),-6);return S.sessions.filter(s=>s.date>=from).reduce((a,s)=>a+s.minutes,0)};

/* ---------- views ---------- */
const route=()=>{const h=location.hash.slice(1);return["today","dsa","practice","insights"].includes(h)||SA.views[h]?h:"today"};
const exampleBar=()=>S.example?`<div class="example"><span>You're looking at example entries so you can see how Saans works.</span><button class="btn" data-act="clearex">Clear examples and start fresh</button></div>`:"";
function bar(label,val,count){const pct=val==null?0:Math.round(val*100);return`<div class="bar"><span>${esc(label)}</span><div class="track"><div class="fill ${val!=null&&val<.5?"lo":""}" style="width:${pct}%"></div></div><span class="num muted">${val==null?"—":pct+"%"}</span></div>`}
function revisitList(){
 const due=S.problems.filter(p=>p.next<=today()).sort((a,b)=>a.next.localeCompare(b.next));
 if(!due.length)return`<p class="muted" style="margin:0">Nothing due. A good day to try a new pattern.</p>`;
 return`<ul class="list">${due.map(p=>{const pp=practiceFor(p.name);return`<li><div class="head"><strong>${esc(p.name)}</strong><span class="tag">${esc(p.pattern)}</span></div>${p.note?`<span class="muted small">Your note: ${esc(p.note)}</span>`:""}
  ${pp?`<div class="row"><button class="btn primary" data-pact="cold" data-id="${esc(pp.id)}">Re-solve from scratch</button><span class="small muted">Blank editor${p.ladder!=null?` · ladder step ${Math.min(p.ladder,4)} of 4`:""}</span></div>`
  :`<div class="row"><button class="btn" data-act="rev" data-r="easy" data-id="${p.id}">Solved calmly</button><button class="btn" data-act="rev" data-r="help" data-id="${p.id}">Needed a hint</button><button class="btn" data-act="rev" data-r="stuck" data-id="${p.id}">Still stuck</button></div>`}</li>`}).join("")}</ul>`;
}
function vToday(){
 const r=readiness(),recent=[...S.sessions].reverse().filter(s=>s.learned||s.unclear).slice(0,3);
 return`${exampleBar()}${SA.planCard?`<div style="margin-top:${S.example?"18px":"0"}">${SA.planCard()}</div>`:""}<div class="grid2" style="margin-top:18px">
  <section class="card"><div class="head"><h2>Re-solve and revisit</h2><span class="muted small">After 3, 7 and 21 days, until you can solve it cold</span></div>${revisitList()}</section>
  <section class="card">${SA.readinessCard?SA.readinessCard():`<h2>Where you stand</h2><div class="bars">${bar("DSA patterns",r.dsa/100)}${bar("Low-level design",r.lld/100)}${bar("High-level design",r.hld/100)}</div>`}
   <p class="muted small" style="margin:0">${weekFocus()} focused minutes this week. Measured only against your own past.</p>
   <h3>Recent reflections</h3>${recent.length?`<ul class="list">${recent.map(s=>`<li><span class="small muted">${nice(s.date)} · ${esc(s.track)}</span>${s.learned?`<span>Understood: ${esc(s.learned)}</span>`:""}${s.unclear?`<span class="muted">Unclear: ${esc(s.unclear)}</span>`:""}</li>`).join("")}</ul>`:`<p class="muted" style="margin:0">Your reflections after each session will appear here.</p>`}</section></div>`;
}
function vDSA(){
 const st=patternStats(),rows=[...S.problems].sort((a,b)=>b.date.localeCompare(a.date));
 return`${exampleBar()}<div class="grid2" style="margin-top:${S.example?"18px":"0"}">
  <section class="card"><h2>Log a problem</h2>
   <form id="pform" class="panel" style="padding:0">
    <label for="p-name">Problem<input id="p-name" name="name" required placeholder="Name from your list"></label>
    <label for="p-link">Link (optional)<input id="p-link" name="link" type="url" placeholder="https://"></label>
    <div class="grid2" style="gap:12px"><label for="p-pat">Pattern<select id="p-pat" name="pattern">${PATTERNS.map(p=>`<option>${p}</option>`).join("")}</select></label>
    <label for="p-diff">Difficulty<select id="p-diff" name="diff"><option>Easy</option><option selected>Medium</option><option>Hard</option></select></label></div>
    <div><div style="font-weight:600;margin-bottom:6px">How did it go?</div><div class="seg" id="oseg">${[["solo","Solved on my own"],["hint","Needed a hint"],["stuck","Couldn't solve"]].map(([v,l],i)=>`<button type="button" data-act="out" data-v="${v}" aria-pressed="${i===0}">${l}</button>`).join("")}</div></div>
    <div class="grid2" style="gap:12px"><label for="p-mis">Main mistake<select id="p-mis" name="mistake">${MISTAKES.map(m=>`<option>${m}</option>`).join("")}</select></label>
    <label for="p-min">Minutes<input id="p-min" name="minutes" type="number" min="1" max="300" value="30"></label></div>
    <label for="p-note">Key idea, in your words<textarea id="p-note" name="note" placeholder="Explain the trick as if teaching a friend"></textarea></label>
    <button class="btn primary" type="submit">Save and schedule a revisit</button>
   </form></section>
  <section class="card"><div class="head"><h2>Pattern strength</h2><span class="muted small">From your latest attempt on each problem</span></div><div class="bars">${st.map(s=>bar(s.name+(s.count?` (${s.count})`:""),s.strength)).join("")}</div></section></div>
  <section class="card" style="margin-top:24px"><div class="head"><h2>Your problem log</h2><span class="muted small">${rows.length} problems</span></div>
   <div class="scroll"><table class="stack"><thead><tr><th>Problem</th><th>Pattern</th><th>Result</th><th>Mistake</th><th>Next revisit</th><th></th></tr></thead><tbody>
   ${rows.map(p=>{const s=lastScore(p);return`<tr><td data-l="Problem">${p.link?`<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.name)}</a>`:esc(p.name)}</td><td data-l="Pattern">${esc(p.pattern)}</td><td data-l="Result"><span class="tag ${s>=1?"ok":s<.5?"weak":""}">${s>=1?"Solved":s<.5?"Stuck":"With hint"}</span></td><td data-l="Mistake">${esc(p.mistake)}</td><td data-l="Next revisit" style="white-space:nowrap">${p.next<=today()?"Today":nice(p.next)}</td><td><button class="btn small" data-act="delp" data-id="${p.id}">Remove</button></td></tr>`}).join("")}
   </tbody></table></div></section>`;
}
function vDesign(k,bare){
 const D=DESIGN[k];
 return`${bare?"":exampleBar()}<div class="head" style="margin:${S.example&&!bare?"18px":"0"} 0 16px">${bare?`<h3>${D.title} concepts</h3>`:`<h2>${D.title}</h2>`}<span class="muted small">Tick each step you can explain aloud, then rate your confidence</span></div>
 <div class="dcards">${D.items.map(item=>{const v=S.design[k][item]||{conf:0,steps:D.steps.map(()=>0),date:"",note:""};return`<article class="card" data-k="${k}" data-item="${esc(item)}">
  <div class="head"><h3>${esc(item)}</h3><span class="small muted">${v.date?"Practised "+nice(v.date):"Not practised yet"}</span></div>
  <div class="steps">${D.steps.map((s,i)=>`<button data-act="dstep" data-i="${i}" aria-pressed="${!!v.steps[i]}">${s}</button>`).join("")}</div>
  <div class="row" style="justify-content:space-between"><div class="dots" role="group" aria-label="Confidence">${[1,2,3,4,5].map(n=>`<button data-act="dconf" data-v="${n}" aria-pressed="${v.conf===n}" aria-label="Confidence ${n} of 5">${n}</button>`).join("")}</div>
  <button class="btn small" data-act="dtoday">Practised today</button></div>
  <details${v.note?" open":""}><summary class="small muted">Notes and trade-offs</summary><textarea data-act="dnote" aria-label="Notes for ${esc(item)}" style="margin-top:8px">${esc(v.note)}</textarea></details></article>`}).join("")}</div>`;
}
function vInsights(){
 const r=SA.readinessValues?SA.readinessValues():readiness(),st=patternStats().filter(s=>s.count).sort((a,b)=>a.strength-b.strength);
 const untouched=patternStats().filter(s=>!s.count).length;
 const weak=st.filter(s=>s.strength<.6).slice(0,3);
 const mis=MISTAKES.slice(1).map(m=>({m,n:S.problems.filter(p=>p.mistake===m).length})).sort((a,b)=>b.n-a.n);
 const maxM=Math.max(1,...mis.map(x=>x.n));
 const days=[...Array(7)].map((_,i)=>addDays(today(),i-6));
 const mins=days.map(d=>S.sessions.filter(s=>s.date===d).reduce((a,s)=>a+s.minutes,0));
 const bre=S.breaths.filter(b=>b.date>=days[0]).reduce((a,b)=>a+b.minutes,0);
 const maxD=Math.max(25,...mins);
 const calm=S.sessions.slice(-12);
 const avg=calm.length?(calm.reduce((a,s)=>a+s.calm,0)/calm.length).toFixed(1):"—";
 const finding=weak.length?`${weak.map(w=>w.name).join(" and ")} need${weak.length>1?"":"s"} the most care this week`:st.length?"Your attempted patterns are steady. Time to open a new one.":"Log a few problems to see your patterns";
 return`${exampleBar()}<h2 style="margin:${S.example?"18px":"0"} 0 8px;font-size:clamp(26px,3vw,34px)">${esc(finding)}</h2>
 <p class="muted" style="margin:0 0 20px">${untouched} of ${PATTERNS.length} patterns not started yet. Compared only with your own past, never with others.</p>
 <div class="figs">${[["DSA readiness",r.dsa+"%"],["LLD readiness",r.lld+"%"],["HLD readiness",r.hld+"%"],["Focus this week",weekFocus()+" min"],["Breathing this week",Math.round(bre)+" min"],["Average calm",avg+" / 5"]].map(([l,v])=>`<div class="card" style="gap:4px"><span class="muted small">${l}</span><span class="big">${v}</span></div>`).join("")}</div>
 <div class="grid2" style="margin-top:24px">
  <section class="card"><h3>Calm after each session</h3><div class="spark" id="spark" role="img" aria-label="Calm rating after recent sessions"></div><p class="small muted" style="margin:0">1 is tense, 5 is very calm. Steady breathing before mocks usually lifts this line.</p></section>
  <section class="card"><h3>Focused minutes, last 7 days</h3><div class="cols">${days.map((d,i)=>`<div class="col"><span>${mins[i]||""}</span><i style="height:${Math.max(3,Math.round(mins[i]/maxD*100))}px"></i><span>${new Date(d+"T12:00:00").toLocaleDateString("en-IN",{weekday:"short"})}</span></div>`).join("")}</div></section>
  <section class="card"><h3>Weakest patterns you have tried</h3><div class="bars">${st.slice(0,5).map(s=>bar(s.name,s.strength)).join("")||'<p class="muted">No problems logged yet.</p>'}</div></section>
  <section class="card"><h3>What trips you up</h3><div class="bars">${mis.map(x=>`<div class="bar"><span>${x.m}</span><div class="track"><div class="fill lo" style="width:${x.n/maxM*100}%"></div></div><span class="num muted">${x.n}</span></div>`).join("")}</div></section>
 </div>${SA.insightsExtra?SA.insightsExtra():""}`;
}
let ro=null;
function drawSpark(){
 const box=$("#spark");if(!box)return;
 const data=S.sessions.slice(-12);
 const W=box.clientWidth,H=box.clientHeight,l=28,r=12,t=14,b=26;
 if(data.length<2){box.innerHTML=`<p class="muted">Finish two sessions to see this line.</p>`;return}
 const x=i=>l+i*(W-l-r)/(data.length-1),y=v=>t+(5-v)*(H-t-b)/4;
 const pts=data.map((s,i)=>x(i)+","+y(s.calm)).join(" ");
 box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${[1,3,5].map(v=>`<line x1="${l}" x2="${W-r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${l-8}" y="${y(v)+4}" text-anchor="end" font-size="13" fill="var(--muted)">${v}</text>`).join("")}<polyline points="${pts}" fill="none" stroke="var(--sage)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${data.map((s,i)=>`<circle cx="${x(i)}" cy="${y(s.calm)}" r="4" fill="var(--sage)"/>`).join("")}<text x="${l}" y="${H-6}" font-size="13" fill="var(--muted)">${nice(data[0].date)}</text><text x="${W-r}" y="${H-6}" font-size="13" fill="var(--muted)" text-anchor="end">${nice(data[data.length-1].date)}</text></svg>`;
}
function render(){
 const v=route();
 document.querySelectorAll("nav.tabs a").forEach(a=>{if(a.getAttribute("href")==="#"+v)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 if($("#pl-code")||$("#pl-narr"))stashCode();
 $("#view").innerHTML=SA.views[v]?SA.views[v]():v==="practice"?vPractice():v==="dsa"?vDSA():v==="insights"?vInsights():vToday();
 if(SA.after[v])SA.after[v]();
 if(ro){ro.disconnect();ro=null}
 const sp=$("#spark");if(sp){ro=new ResizeObserver(drawSpark);ro.observe(sp)}
 if(v==="practice")practiceAfterRender();
}
function rerender(){render();panel();setChips()}

/* ---------- practice judge ---------- */
const PKEY="saans-practice-v1";
const PYO=(window.SAANS_PYODIDE||"https://cdn.jsdelivr.net/npm/pyodide@0.26.4/");
let PR={lang:"javascript",code:{},subs:{},custom:[],solved:{}};
try{const x=JSON.parse(localStorage.getItem(PKEY)||"null");if(x&&x.code)PR=Object.assign(PR,x)}catch(e){}
const psave=()=>{try{localStorage.setItem(PKEY,JSON.stringify(PR))}catch(e){}};
const rng=s=>()=>(s=s*16807%2147483647)/2147483647;
const rint=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const shuffle=(r,a)=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const clone=v=>JSON.parse(JSON.stringify(v));

/* helpers shared with the JS worker (stringified into it) */
function ListNode(val,next){this.val=val===undefined?0:val;this.next=next===undefined?null:next}
function TreeNode(val,left,right){this.val=val===undefined?0:val;this.left=left===undefined?null:left;this.right=right===undefined?null:right}
function toList(a){let h=null;for(let i=(a||[]).length-1;i>=0;i--)h=new ListNode(a[i],h);return h}
function fromList(h){const o=[];let n=0;while(h&&n<200000){o.push(h.val);h=h.next;n++}return o}
function toTree(a){if(!a||!a.length||a[0]===null)return null;const root=new TreeNode(a[0]),q=[root];let i=1,h=0;while(h<q.length&&i<a.length){const n=q[h++];if(i<a.length&&a[i]!==null){n.left=new TreeNode(a[i]);q.push(n.left)}i++;if(i<a.length&&a[i]!==null){n.right=new TreeNode(a[i]);q.push(n.right)}i++}return root}
const depthOf=t=>{if(!t)return 0;let d=0,q=[t];while(q.length){d++;const nq=[];for(const n of q){if(n.left)nq.push(n.left);if(n.right)nq.push(n.right)}q=nq}return d};

/* problems: statements written for Saans; expected answers come from the reference solutions below */
const PROBS=[
 {id:"two-sum",title:"Two Sum",pattern:"Arrays & hashing",diff:"Easy",fn:"twoSum",py:"two_sum",params:["nums","target"],cmp:"sorted",samples:2,
  desc:["Given an array of integers `nums` and an integer `target`, return the indices of the two numbers that add up to `target`.","Exactly one pair works, and you may not use the same element twice. Return the two indices in any order."],
  ex:[["nums = [2,7,11,15], target = 9","[0,1]","nums[0] + nums[1] = 2 + 7 = 9"],["nums = [3,2,4], target = 6","[1,2]",""]],
  cons:["2 ≤ nums.length ≤ 10^5","-10^9 ≤ nums[i], target ≤ 10^9","Exactly one valid answer exists"],
  hint:"For each number x, the partner you need is target − x. Keep a hash map of numbers you have already seen and their indices.",
  tests:[[[2,7,11,15],9],[[3,2,4],6],[[3,3],6],[[-1,-2,-3,-4,-5],-8],[[0,4,3,0],0],[[1,5,9,20],14],[[1000000000,-999999999,7,3],10]],
  big:[()=>{const r=rng(7),n=60000,used=new Set(),a=[];while(a.length<n){const v=2*rint(r,-400000000,400000000);if(!used.has(v)){used.add(v);a.push(v)}}const i=rint(r,0,19999),j=rint(r,40000,59999);let o=2*rint(r,-1000,1000)+1;a[i]=o;return[a,o+a[j]]}]},
 {id:"valid-parentheses",title:"Valid Parentheses",pattern:"Stack & queue",diff:"Easy",fn:"isValid",py:"is_valid",params:["s"],cmp:"exact",samples:3,
  desc:["Given a string `s` made only of the characters `( ) { } [ ]`, return `true` if it is valid.","It is valid when every opening bracket is closed by the same type of bracket, and brackets close in the right order."],
  ex:[["s = \"()[]{}\"","true",""],["s = \"(]\"","false",""],["s = \"([)]\"","false","The brackets close in the wrong order."]],
  cons:["1 ≤ s.length ≤ 10^5"],hint:"Push opening brackets on a stack. On a closing bracket, the top of the stack must be its matching opener.",
  tests:[["()[]{}"],["(]"],["([)]"],["{[]}"],["("],["))"],["(((())))"],["{[()()]}["],["]"]],
  big:[()=>{const r=rng(11),o="([{",c=")]}",st=[];let s="";while(s.length<100000){if(st.length&&(r()<.5||s.length+st.length>=100000)){s+=c[st.pop()]}else{const k=rint(r,0,2);st.push(k);s+=o[k]}}while(st.length)s+=c[st.pop()];return[s]},()=>{const r=rng(12);let s="";for(let i=0;i<50000;i++)s+=r()<.5?"(":"[";let t="";for(let i=s.length-1;i>=0;i--)t+=s[i]==="("?")":"]";return[s+t.slice(0,-1)+"}"]}]},
 {id:"best-time-stock",title:"Best Time to Buy and Sell Stock",pattern:"Sliding window",diff:"Easy",fn:"maxProfit",py:"max_profit",params:["prices"],cmp:"exact",samples:2,
  desc:["`prices[i]` is the price of a stock on day `i`. Choose one day to buy and a later day to sell.","Return the maximum profit you can make. If no profit is possible, return `0`."],
  ex:[["prices = [7,1,5,3,6,4]","5","Buy at 1 on day 1, sell at 6 on day 4."],["prices = [7,6,4,3,1]","0","Prices only fall, so don't trade."]],
  cons:["1 ≤ prices.length ≤ 10^5","0 ≤ prices[i] ≤ 10^4"],hint:"Walk once through the days, remembering the lowest price so far. Today's best sale is today's price minus that minimum.",
  tests:[[[7,1,5,3,6,4]],[[7,6,4,3,1]],[[1]],[[2,4,1]],[[3,2,6,5,0,3]],[[1,2]]],
  big:[()=>{const r=rng(21);return[Array.from({length:100000},()=>rint(r,0,10000))]}]},
 {id:"longest-unique-substring",title:"Longest Substring Without Repeating Characters",pattern:"Sliding window",diff:"Medium",fn:"lengthOfLongestSubstring",py:"length_of_longest_substring",params:["s"],cmp:"exact",samples:3,
  desc:["Return the length of the longest substring of `s` in which no character repeats.","A substring is a continuous part of the string."],
  ex:[["s = \"abcabcbb\"","3","\"abc\" is the longest such substring."],["s = \"bbbbb\"","1",""],["s = \"pwwkew\"","3","\"wke\". Note \"pwke\" is not continuous."]],
  cons:["0 ≤ s.length ≤ 10^5","s has letters, digits, symbols and spaces"],hint:"Keep a window [left, right]. Remember the last index of each character; when a repeat appears inside the window, move left past it.",
  tests:[["abcabcbb"],["bbbbb"],["pwwkew"],[""],[" "],["dvdf"],["abba"],["tmmzuxt"]],
  big:[()=>{const r=rng(31),al="abcdefghijklmnopqrstuvwxyz";let s="";for(let i=0;i<100000;i++)s+=al[rint(r,0,25)];return[s]}]},
 {id:"binary-search",title:"Binary Search",pattern:"Binary search",diff:"Easy",fn:"search",py:"search",params:["nums","target"],cmp:"exact",samples:2,
  desc:["`nums` is sorted in ascending order and has no duplicates. Return the index of `target` in `nums`, or `-1` if it is not there.","Aim for O(log n) time."],
  ex:[["nums = [-1,0,3,5,9,12], target = 9","4",""],["nums = [-1,0,3,5,9,12], target = 2","-1",""]],
  cons:["1 ≤ nums.length ≤ 10^5","All values are distinct and sorted"],hint:"Keep low and high pointers. Compare the middle value with target and throw away the half that can't contain it.",
  tests:[[[-1,0,3,5,9,12],9],[[-1,0,3,5,9,12],2],[[5],5],[[5],-5],[[1,3],3],[[1,3,5,7,9,11],1],[[2,4,6,8],8]],
  big:[()=>{const a=Array.from({length:100000},(_,i)=>i*3-50000);return[a,a[77777]]},()=>{const a=Array.from({length:100000},(_,i)=>i*3-50000);return[a,1]}]},
 {id:"max-subarray",title:"Maximum Subarray",pattern:"DP 1-D",diff:"Medium",fn:"maxSubArray",py:"max_sub_array",params:["nums"],cmp:"exact",samples:3,
  desc:["Return the largest sum of a non-empty, continuous subarray of `nums`."],
  ex:[["nums = [-2,1,-3,4,-1,2,1,-5,4]","6","[4,-1,2,1] has the largest sum, 6."],["nums = [1]","1",""],["nums = [5,4,-1,7,8]","23",""]],
  cons:["1 ≤ nums.length ≤ 10^5","-10^4 ≤ nums[i] ≤ 10^4"],hint:"At each index, the best subarray ending here either starts fresh at nums[i] or extends the best one ending at i − 1 (Kadane's idea).",
  tests:[[[-2,1,-3,4,-1,2,1,-5,4]],[[1]],[[5,4,-1,7,8]],[[-3,-1,-2]],[[0,-1,0]],[[2,-1,2,-1,2]]],
  big:[()=>{const r=rng(41);return[Array.from({length:100000},()=>rint(r,-10000,10000))]}]},
 {id:"merge-intervals",title:"Merge Intervals",pattern:"Intervals",diff:"Medium",fn:"merge",py:"merge",params:["intervals"],cmp:"exact",samples:2,
  desc:["Given a list of intervals `[start, end]`, merge all overlapping intervals and return the result sorted by start.","Intervals that only touch (one ends where the next starts) also merge."],
  ex:[["intervals = [[1,3],[2,6],[8,10],[15,18]]","[[1,6],[8,10],[15,18]]",""],["intervals = [[1,4],[4,5]]","[[1,5]]","They touch at 4."]],
  cons:["1 ≤ intervals.length ≤ 10^4","0 ≤ start ≤ end ≤ 10^4","The input may not be sorted"],hint:"Sort by start. Then each interval either extends the last merged one or starts a new one.",
  tests:[[[[1,3],[2,6],[8,10],[15,18]]],[[[1,4],[4,5]]],[[[1,4],[0,4]]],[[[1,4],[2,3]]],[[[5,6],[1,2]]],[[[2,3],[4,5],[6,7],[8,9],[1,10]]]],
  big:[()=>{const r=rng(51);return[Array.from({length:20000},()=>{const s=rint(r,0,10000);return[s,Math.min(10000,s+rint(r,0,3))]})]}]},
 {id:"number-of-islands",title:"Number of Islands",pattern:"Graphs",diff:"Medium",fn:"numIslands",py:"num_islands",params:["grid"],cmp:"exact",samples:2,
  desc:["`grid` is a list of equal-length strings made of `'1'` (land) and `'0'` (water).","An island is a group of land cells connected up, down, left or right. Return the number of islands."],
  ex:[["grid = [\"11110\",\"11010\",\"11000\",\"00000\"]","1",""],["grid = [\"11000\",\"11000\",\"00100\",\"00011\"]","3",""]],
  cons:["1 ≤ rows, columns ≤ 300"],hint:"Scan every cell. When you find unvisited land, count an island and flood-fill (BFS or DFS) all land connected to it.",
  tests:[[["11110","11010","11000","00000"]],[["11000","11000","00100","00011"]],[["0"]],[["1"]],[["101","010","101"]],[["111","101","111"]]],
  big:[()=>{const r=rng(61);return[Array.from({length:120},()=>Array.from({length:120},()=>r()<.45?"1":"0").join(""))]}]},
 {id:"climbing-stairs",title:"Climbing Stairs",pattern:"DP 1-D",diff:"Easy",fn:"climbStairs",py:"climb_stairs",params:["n"],cmp:"exact",samples:2,
  desc:["A staircase has `n` steps. Each move, you climb 1 or 2 steps.","In how many distinct ways can you reach the top?"],
  ex:[["n = 2","2","1+1 or 2"],["n = 3","3","1+1+1, 1+2 or 2+1"]],cons:["1 ≤ n ≤ 45"],hint:"Ways(n) = Ways(n − 1) + Ways(n − 2). Plain recursion repeats work; build up from the bottom instead.",
  tests:[[2],[3],[1],[5],[10],[30],[45]]},
 {id:"top-k-frequent",title:"Top K Frequent Elements",pattern:"Heaps",diff:"Medium",fn:"topKFrequent",py:"top_k_frequent",params:["nums","k"],cmp:"sorted",samples:2,
  desc:["Return the `k` values that appear most often in `nums`, in any order.","The answer is guaranteed to be unique."],
  ex:[["nums = [1,1,1,2,2,3], k = 2","[1,2]",""],["nums = [1], k = 1","[1]",""]],
  cons:["1 ≤ nums.length ≤ 10^5","1 ≤ k ≤ number of distinct values"],hint:"Count with a hash map, then keep the k largest counts with a heap of size k (or bucket by count).",
  tests:[[[1,1,1,2,2,3],2],[[1],1],[[4,4,-1,-1,-1,2],1],[[5,3,5,3,5,7,7,7,7],2]],
  big:[()=>{const r=rng(71),a=[];[[900001,3000],[900002,2500],[900003,2000],[900004,1500],[900005,1000]].forEach(([v,c])=>{for(let i=0;i<c;i++)a.push(v)});for(let i=0;i<20000;i++){const v=rint(r,0,800000);a.push(v);if(r()<.3)a.push(v)}return[shuffle(r,a),5]}]},
 {id:"coin-change",title:"Coin Change",pattern:"DP 1-D",diff:"Medium",fn:"coinChange",py:"coin_change",params:["coins","amount"],cmp:"exact",samples:3,
  desc:["You have unlimited coins of each value in `coins`. Return the fewest coins needed to make exactly `amount`.","If it can't be done, return `-1`."],
  ex:[["coins = [1,2,5], amount = 11","3","5 + 5 + 1"],["coins = [2], amount = 3","-1",""],["coins = [1], amount = 0","0",""]],
  cons:["1 ≤ coins.length ≤ 12","0 ≤ amount ≤ 10^4"],hint:"Greedy fails (try coins [1,3,4] and amount 6). Let best[x] be the fewest coins for x, and build it from best[x − coin].",
  tests:[[[1,2,5],11],[[2],3],[[1],0],[[1,3,4],6],[[2,5,10,1],27],[[3,7],5]],
  big:[()=>[[1,7,13,29,61],9999],()=>[[7,11,23],5000],()=>[[186,419,83,408],6249]]},
 {id:"product-except-self",title:"Product of Array Except Self",pattern:"Arrays & hashing",diff:"Medium",fn:"productExceptSelf",py:"product_except_self",params:["nums"],cmp:"exact",samples:2,
  desc:["Return an array `answer` where `answer[i]` is the product of all elements of `nums` except `nums[i]`.","Do it in O(n) time without using division."],
  ex:[["nums = [1,2,3,4]","[24,12,8,6]",""],["nums = [-1,1,0,-3,3]","[0,0,9,0,0]",""]],
  cons:["2 ≤ nums.length ≤ 10^5","Every prefix and suffix product fits in a 32-bit integer"],hint:"answer[i] = (product of everything to the left) × (product of everything to the right). Two passes are enough.",
  tests:[[[1,2,3,4]],[[-1,1,0,-3,3]],[[2,3]],[[0,0]],[[5,0,2]]],
  big:[()=>{const r=rng(81),a=Array.from({length:100000},()=>r()<.5?1:-1);for(let i=0;i<18;i++)a[rint(r,0,99999)]=2;return[a]}]},
 {id:"valid-anagram",title:"Valid Anagram",pattern:"Arrays & hashing",diff:"Easy",fn:"isAnagram",py:"is_anagram",params:["s","t"],cmp:"exact",samples:2,
  desc:["Return `true` if `t` uses exactly the same letters as `s`, the same number of times (an anagram)."],
  ex:[["s = \"anagram\", t = \"nagaram\"","true",""],["s = \"rat\", t = \"car\"","false",""]],
  cons:["1 ≤ s.length, t.length ≤ 5 × 10^4","Lowercase English letters"],hint:"Count each letter in s, subtract counts for t, and check every count returns to zero.",
  tests:[["anagram","nagaram"],["rat","car"],["a","ab"],["ab","ba"],["aacc","ccac"]],
  big:[()=>{const r=rng(91),al="abcdefghijklmnopqrstuvwxyz",s=Array.from({length:50000},()=>al[rint(r,0,25)]);return[s.join(""),shuffle(r,[...s]).join("")]},()=>{const r=rng(92),al="abcdefghijklmnopqrstuvwxyz",s=Array.from({length:50000},()=>al[rint(r,0,25)]),t=shuffle(r,[...s]);t[0]=t[0]==="a"?"b":"a";return[s.join(""),t.join("")]}]},
 {id:"course-schedule",title:"Course Schedule",pattern:"Graphs",diff:"Medium",fn:"canFinish",py:"can_finish",params:["numCourses","prerequisites"],cmp:"exact",samples:2,
  desc:["There are `numCourses` courses labelled `0` to `numCourses − 1`. Each pair `[a, b]` in `prerequisites` means you must finish course `b` before course `a`.","Return `true` if you can finish every course."],
  ex:[["numCourses = 2, prerequisites = [[1,0]]","true",""],["numCourses = 2, prerequisites = [[1,0],[0,1]]","false","Each course waits for the other: a cycle."]],
  cons:["1 ≤ numCourses ≤ 2000","0 ≤ prerequisites.length ≤ 6000"],hint:"This asks whether the graph has a cycle. Topological sort (Kahn's algorithm with in-degrees) finishes all nodes only if there is none.",
  tests:[[2,[[1,0]]],[2,[[1,0],[0,1]]],[1,[]],[3,[[1,0],[2,1]]],[3,[[0,1],[1,2],[2,0]]],[4,[[1,0],[2,0],[3,1],[3,2]]]],
  big:[()=>{const r=rng(101),n=1500,e=[];for(let i=0;i<6000;i++){const a=rint(r,0,n-2),b=rint(r,a+1,Math.min(n-1,a+40));e.push([b,a])}return[n,e]},()=>{const r=rng(102),n=1500,e=[];for(let i=0;i<6000;i++){const a=rint(r,0,n-2),b=rint(r,a+1,Math.min(n-1,a+40));e.push([b,a])}const x=e[4321];e.push([x[1],x[0]]);return[n,e]}]},
 {id:"subsets",title:"Subsets",pattern:"Backtracking",diff:"Medium",fn:"subsets",py:"subsets",params:["nums"],cmp:"nested",samples:2,
  desc:["`nums` has distinct integers. Return every possible subset (the power set), including the empty one.","Subsets may be returned in any order, and the numbers inside each subset in any order."],
  ex:[["nums = [1,2,3]","[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]",""],["nums = [0]","[[],[0]]",""]],
  cons:["1 ≤ nums.length ≤ 12","All values are distinct"],hint:"For each number you either take it or skip it. Backtracking (or doubling the list of subsets one number at a time) builds all 2^n.",
  tests:[[[1,2,3]],[[0]],[[4,1,0]],[[-1,5]]],big:[()=>{const r=rng(111);return[shuffle(r,Array.from({length:12},(_,i)=>i*7-30))]}]},
 {id:"longest-common-subsequence",title:"Longest Common Subsequence",pattern:"DP 2-D",diff:"Medium",fn:"longestCommonSubsequence",py:"longest_common_subsequence",params:["text1","text2"],cmp:"exact",samples:3,
  desc:["Return the length of the longest subsequence that `text1` and `text2` share.","A subsequence keeps characters in order but doesn't need them to be next to each other."],
  ex:[["text1 = \"abcde\", text2 = \"ace\"","3","\"ace\""],["text1 = \"abc\", text2 = \"abc\"","3",""],["text1 = \"abc\", text2 = \"def\"","0",""]],
  cons:["1 ≤ text1.length, text2.length ≤ 1000"],hint:"Let dp[i][j] be the answer for the first i characters of text1 and first j of text2. Match: 1 + dp[i−1][j−1]. Otherwise the max of dropping one character.",
  tests:[["abcde","ace"],["abc","abc"],["abc","def"],["bsbininm","jmjkbkjkv"],["oxcpqrsvwf","shmtulqrypy"]],
  big:[()=>{const r=rng(121),al="acgt",f=n=>Array.from({length:n},()=>al[rint(r,0,3)]).join("");return[f(700),f(700)]}]},
 {id:"single-number",title:"Single Number",pattern:"Bits & math",diff:"Easy",fn:"singleNumber",py:"single_number",params:["nums"],cmp:"exact",samples:2,
  desc:["Every value in `nums` appears exactly twice, except one value that appears once. Return that value.","Aim for O(n) time and O(1) extra space."],
  ex:[["nums = [2,2,1]","1",""],["nums = [4,1,2,1,2]","4",""]],cons:["1 ≤ nums.length ≤ 10^5 (odd)"],hint:"x XOR x = 0 and x XOR 0 = x. XOR everything together.",
  tests:[[[2,2,1]],[[4,1,2,1,2]],[[1]],[[-7,3,3]],[[0,9,9,0,-2]]],
  big:[()=>{const r=rng(131),a=[];for(let i=0;i<50000;i++){const v=i*13-300000;a.push(v,v)}a.push(424242);return[shuffle(r,a)]}]},
 {id:"valid-palindrome",title:"Valid Palindrome",pattern:"Two pointers",diff:"Easy",fn:"isPalindrome",py:"is_palindrome",params:["s"],cmp:"exact",samples:3,
  desc:["Lowercase all letters in `s` and remove everything that isn't a letter or digit.","Return `true` if what remains reads the same forwards and backwards."],
  ex:[["s = \"A man, a plan, a canal: Panama\"","true","\"amanaplanacanalpanama\""],["s = \"race a car\"","false",""],["s = \" \"","true","Nothing remains, and empty reads the same both ways."]],
  cons:["1 ≤ s.length ≤ 2 × 10^5","Printable ASCII characters"],hint:"Use two pointers from both ends, skipping anything that isn't a letter or digit, and compare lowercase characters.",
  tests:[["A man, a plan, a canal: Panama"],["race a car"],[" "],["0P"],["ab_a"],["No 'x' in Nixon"]],
  big:[()=>{const r=rng(141),al="abcdefghij0123456789",h=Array.from({length:50000},()=>al[rint(r,0,19)]).join("");return[h+", !"+[...h].reverse().join("").toUpperCase()]},()=>{const r=rng(142),al="abcdef",h=Array.from({length:50000},()=>al[rint(r,0,5)]).join("");return[h+"x"+[...h].reverse().join("")+"y"]}]},
 {id:"max-depth-tree",title:"Maximum Depth of Binary Tree",pattern:"Trees",diff:"Easy",fn:"maxDepth",py:"max_depth",params:["root"],conv:{args:{0:"tree"}},cmp:"exact",samples:2,
  desc:["Given the `root` of a binary tree, return its maximum depth: the number of nodes on the longest path from the root down to a leaf.","Inputs are shown in level order, with `null` for a missing child. Your function receives a `TreeNode` (fields `val`, `left`, `right`)."],
  ex:[["root = [3,9,20,null,null,15,7]","3",""],["root = [1,null,2]","2",""]],cons:["0 ≤ number of nodes ≤ 10^4"],hint:"Depth = 1 + the larger depth of the two children, or count levels with a breadth-first search.",
  tests:[[[3,9,20,null,null,15,7]],[[1,null,2]],[[]],[[1]],[[1,2,3,4,null,null,5,6]]],
  big:[()=>[Array.from({length:8191},(_,i)=>i)],()=>{const a=[1];for(let i=2;i<=600;i++)a.push(null,i);return[a]}]},
 {id:"reverse-linked-list",title:"Reverse Linked List",pattern:"Linked list",diff:"Easy",fn:"reverseList",py:"reverse_list",params:["head"],conv:{args:{0:"list"},ret:"list"},cmp:"exact",samples:2,
  desc:["Given the `head` of a singly linked list, reverse the list and return the new head.","Lists are shown as arrays. Your function receives a `ListNode` (fields `val`, `next`) and should return one."],
  ex:[["head = [1,2,3,4,5]","[5,4,3,2,1]",""],["head = [1,2]","[2,1]",""]],cons:["0 ≤ number of nodes ≤ 5000"],hint:"Walk the list once with three pointers: previous, current and next. Point each node back to the previous one.",
  tests:[[[1,2,3,4,5]],[[1,2]],[[]],[[7]]],big:[()=>{const r=rng(151);return[Array.from({length:800},()=>rint(r,-5000,5000))]}]}
];
const REF={
 "two-sum":(nums,t)=>{const m=new Map();for(let i=0;i<nums.length;i++){if(m.has(t-nums[i]))return[m.get(t-nums[i]),i];m.set(nums[i],i)}return[]},
 "valid-parentheses":s=>{const st=[],P={")":"(","]":"[","}":"{"};for(const c of s){if(c in P){if(st.pop()!==P[c])return false}else st.push(c)}return st.length===0},
 "best-time-stock":p=>{let mn=Infinity,b=0;for(const x of p){mn=Math.min(mn,x);b=Math.max(b,x-mn)}return b},
 "longest-unique-substring":s=>{const last=new Map();let l=0,b=0;for(let r=0;r<s.length;r++){if(last.has(s[r])&&last.get(s[r])>=l)l=last.get(s[r])+1;last.set(s[r],r);b=Math.max(b,r-l+1)}return b},
 "binary-search":(a,t)=>{let l=0,h=a.length-1;while(l<=h){const m=(l+h)>>1;if(a[m]===t)return m;if(a[m]<t)l=m+1;else h=m-1}return -1},
 "max-subarray":a=>{let b=a[0],c=0;for(const x of a){c=Math.max(x,c+x);b=Math.max(b,c)}return b},
 "merge-intervals":iv=>{iv.sort((p,q)=>p[0]-q[0]);const o=[];for(const [s,e] of iv){if(o.length&&s<=o[o.length-1][1])o[o.length-1][1]=Math.max(o[o.length-1][1],e);else o.push([s,e])}return o},
 "number-of-islands":g=>{const R=g.length,C=g[0].length,seen=new Uint8Array(R*C);let n=0;for(let i=0;i<R;i++)for(let j=0;j<C;j++){if(g[i][j]!=="1"||seen[i*C+j])continue;n++;const q=[[i,j]];seen[i*C+j]=1;while(q.length){const [a,b]=q.pop();for(const [x,y] of [[a+1,b],[a-1,b],[a,b+1],[a,b-1]])if(x>=0&&y>=0&&x<R&&y<C&&g[x][y]==="1"&&!seen[x*C+y]){seen[x*C+y]=1;q.push([x,y])}}}return n},
 "climbing-stairs":n=>{let a=1,b=1;for(let i=2;i<=n;i++)[a,b]=[b,a+b];return b},
 "top-k-frequent":(nums,k)=>{const m=new Map();for(const x of nums)m.set(x,(m.get(x)||0)+1);return[...m.entries()].sort((p,q)=>q[1]-p[1]||p[0]-q[0]).slice(0,k).map(e=>e[0])},
 "coin-change":(coins,amt)=>{const d=new Array(amt+1).fill(Infinity);d[0]=0;for(let x=1;x<=amt;x++)for(const c of coins)if(c<=x&&d[x-c]+1<d[x])d[x]=d[x-c]+1;return d[amt]===Infinity?-1:d[amt]},
 "product-except-self":a=>{const n=a.length,o=new Array(n).fill(1);let p=1;for(let i=0;i<n;i++){o[i]=p;p*=a[i]}p=1;for(let i=n-1;i>=0;i--){o[i]*=p;p*=a[i]}return o.map(x=>x===0?0:x)},
 "valid-anagram":(s,t)=>{if(s.length!==t.length)return false;const c=new Map();for(const x of s)c.set(x,(c.get(x)||0)+1);for(const x of t){if(!c.get(x))return false;c.set(x,c.get(x)-1)}return true},
 "course-schedule":(n,pre)=>{const indeg=new Array(n).fill(0),adj=Array.from({length:n},()=>[]);for(const [a,b] of pre){adj[b].push(a);indeg[a]++}const q=[];for(let i=0;i<n;i++)if(!indeg[i])q.push(i);let done=0;while(q.length){const x=q.pop();done++;for(const y of adj[x])if(--indeg[y]===0)q.push(y)}return done===n},
 "subsets":nums=>{let o=[[]];for(const x of nums)o=o.concat(o.map(s=>[...s,x]));return o},
 "longest-common-subsequence":(a,b)=>{const m=b.length;let prev=new Array(m+1).fill(0);for(let i=1;i<=a.length;i++){const cur=new Array(m+1).fill(0);for(let j=1;j<=m;j++)cur[j]=a[i-1]===b[j-1]?prev[j-1]+1:Math.max(prev[j],cur[j-1]);prev=cur}return prev[m]},
 "single-number":a=>a.reduce((x,y)=>x^y,0),
 "valid-palindrome":s=>{const t=s.toLowerCase().replace(/[^a-z0-9]/g,"");return t===[...t].reverse().join("")},
 "max-depth-tree":a=>depthOf(toTree(a)),
 "reverse-linked-list":a=>[...a].reverse()
};

/* ---------- judge engine ---------- */
const JS_WORKER=[ListNode,TreeNode,toList,fromList,toTree].map(f=>f.toString()).join("\n")+`
const conv1=(v,k)=>k==="tree"?toTree(v):k==="list"?toList(v):v;
self.onmessage=e=>{const {code,fn,tests,conv}=e.data;let f;
 try{f=(new Function(code+"\\n;return (typeof "+fn+"==='function')?"+fn+":undefined;"))()}catch(err){self.postMessage({t:"ce",msg:String(err&&err.message||err)});return}
 if(typeof f!=="function"){self.postMessage({t:"ce",msg:"Function "+fn+" was not found. Keep the function name from the starter code."});return}
 const ca=(conv&&conv.args)||{},cr=conv&&conv.ret;
 tests.forEach((raw,i)=>{self.postMessage({t:"start",i});const logs=[],old=console.log;console.log=(...a)=>{if(logs.length<50)logs.push(a.map(x=>typeof x==="string"?x:JSON.stringify(x)).join(" "))};
  const args=JSON.parse(JSON.stringify(raw)).map((v,j)=>conv1(v,ca[j]));const t0=performance.now();let r;
  try{let got=f(...args);if(cr==="list")got=fromList(got);r={ok:true,got:got===undefined?null:got}}catch(err){r={ok:false,error:(err&&err.name?err.name+": ":"")+String(err&&err.message||err)}}
  console.log=old;r.ms=performance.now()-t0;r.logs=logs.join("\\n");
  try{self.postMessage({t:"res",i,r})}catch(err){self.postMessage({t:"res",i,r:{ok:false,error:"Your function returned a value that can't be read (return numbers, strings, booleans or arrays).",ms:r.ms,logs:r.logs}})}});
};`;
const PY_HELPERS=`
import json, sys, io, time
from typing import *
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val; self.next = next
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val; self.left = left; self.right = right
def _to_list(a):
    h = None
    for v in reversed(a or []): h = ListNode(v, h)
    return h
def _from_list(h):
    o = []; n = 0
    while h is not None and n < 200000:
        o.append(h.val); h = h.next; n += 1
    return o
def _to_tree(a):
    if not a or a[0] is None: return None
    root = TreeNode(a[0]); q = [root]; i = 1; h = 0
    while h < len(q) and i < len(a):
        n = q[h]; h += 1
        if i < len(a) and a[i] is not None:
            n.left = TreeNode(a[i]); q.append(n.left)
        i += 1
        if i < len(a) and a[i] is not None:
            n.right = TreeNode(a[i]); q.append(n.right)
        i += 1
    return root
def _conv(v, k):
    return _to_tree(v) if k == "tree" else _to_list(v) if k == "list" else v
def _saans_run(code, fn, tests_json, conv_json):
    import js
    sys.setrecursionlimit(3000)
    ns = {"ListNode": ListNode, "TreeNode": TreeNode}
    exec("from typing import *", ns)
    try:
        exec(code, ns)
    except Exception as e:
        return json.dumps({"ce": type(e).__name__ + ": " + str(e)})
    f = ns.get(fn)
    if f is None and "Solution" in ns:
        try: f = getattr(ns["Solution"](), fn, None)
        except Exception: f = None
    if not callable(f):
        return json.dumps({"ce": "Function " + fn + " was not found. Keep the function name from the starter code."})
    tests = json.loads(tests_json); conv = json.loads(conv_json); ca = conv.get("args", {}); cr = conv.get("ret")
    for i, raw in enumerate(tests):
        js.saansStart(i)
        args = [_conv(v, ca.get(str(j))) for j, v in enumerate(raw)]
        buf = io.StringIO(); old = sys.stdout; sys.stdout = buf
        t0 = time.perf_counter()
        try:
            got = f(*args)
            if cr == "list": got = _from_list(got)
            res = {"ok": True, "got": got}
        except RecursionError:
            res = {"ok": False, "error": "RecursionError: recursion went too deep. Try an iterative approach."}
        except Exception as e:
            res = {"ok": False, "error": type(e).__name__ + ": " + str(e)}
        finally:
            sys.stdout = old
        res["ms"] = (time.perf_counter() - t0) * 1000
        res["logs"] = buf.getvalue()[-2000:]
        try:
            s = json.dumps(res, default=lambda o: sorted(o) if isinstance(o, set) else str(o))
        except Exception:
            s = json.dumps({"ok": False, "error": "Your function returned a value that can't be read.", "ms": res["ms"], "logs": res["logs"]})
        js.saansResult(i, s)
    return json.dumps({"done": True})
`;
const PY_WORKER=`let py=null,ready=null;
self.saansStart=i=>self.postMessage({t:"start",i});
self.saansResult=(i,s)=>self.postMessage({t:"res",i,r:JSON.parse(s)});
self.onmessage=async e=>{const d=e.data;
 if(!ready){self.postMessage({t:"loading"});ready=(async()=>{importScripts(d.base+"pyodide.js");py=await loadPyodide({indexURL:d.base});py.runPython(d.helpers)})()}
 try{await ready}catch(err){self.postMessage({t:"loadfail",msg:String(err&&err.message||err)});return}
 try{py.globals.set("_c",d.code);py.globals.set("_f",d.fn);py.globals.set("_t",JSON.stringify(d.tests));py.globals.set("_v",JSON.stringify(d.conv||{}));
  const out=JSON.parse(py.runPython("_saans_run(_c,_f,_t,_v)"));if(out.ce)self.postMessage({t:"ce",msg:out.ce});else self.postMessage({t:"end"})}
 catch(err){self.postMessage({t:"ce",msg:String(err&&err.message||err).split("\\n").slice(-3).join(" ")})}
};`;
let pyW=null,jsBlob=null,pyBlob=null,noWorkers=false;
function makeWorker(src,cache){try{const url=URL.createObjectURL(new Blob([src],{type:"text/javascript"}));return new Worker(url)}catch(e){return null}}
function guardLoops(code){const ins=[];const re=/\b(for|while)\s*\(/g;let m;while((m=re.exec(code))){let i=m.index+m[0].length,d=1;while(i<code.length&&d){if(code[i]==="(")d++;else if(code[i]===")")d--;i++}let j=i;while(/\s/.test(code[j]||""))j++;if(code[j]==="{")ins.push(j+1)}
 const re2=/\bdo\s*\{/g;while((m=re2.exec(code)))ins.push(m.index+m[0].length);ins.sort((a,b)=>b-a);let out=code;for(const k of ins)out=out.slice(0,k)+"__g();"+out.slice(k);return out}
function runInline(code,fn,tests,conv,limit){
 const out={results:[]};let f,t0=0,cnt=0;const __g=()=>{if(++cnt%5000===0&&performance.now()-t0>limit)throw new Error("__TLE__")};
 try{f=(new Function("__g","ListNode","TreeNode",guardLoops(code)+"\n;return (typeof "+fn+"==='function')?"+fn+":undefined;"))(__g,ListNode,TreeNode)}catch(err){out.ce=String(err&&err.message||err);return out}
 if(typeof f!=="function"){out.ce="Function "+fn+" was not found. Keep the function name from the starter code.";return out}
 const ca=(conv&&conv.args)||{},cr=conv&&conv.ret;
 for(let i=0;i<tests.length;i++){const args=clone(tests[i]).map((v,j)=>ca[j]==="tree"?toTree(v):ca[j]==="list"?toList(v):v);t0=performance.now();cnt=0;
  try{let got=f(...args);if(cr==="list")got=fromList(got);out.results[i]={ok:true,got:got===undefined?null:clone(got),ms:performance.now()-t0,logs:""}}
  catch(err){if(String(err&&err.message)==="__TLE__"){out.results[i]={ok:false,tle:true,ms:limit};out.tleAt=i;return out}out.results[i]={ok:false,error:(err&&err.name?err.name+": ":"")+String(err&&err.message||err),ms:performance.now()-t0,logs:""}}}
 return out;
}
function judge(p,lang,code,tests,onStatus){
 const fn=lang==="python"?p.py:p.fn,limit=lang==="python"?8000:2500,conv=p.conv||{};
 if(lang==="javascript"&&noWorkers)return Promise.resolve(runInline(code,fn,tests,conv,limit));
 return new Promise(resolve=>{
  const results=[];let cur=-1,t0=0,done=false,got=0;
  let w=lang==="python"?(pyW||(pyW=makeWorker(PY_WORKER))):makeWorker(JS_WORKER);
  if(!w){if(lang==="python")return resolve({ce:"Python can't start in this view. Open Saans from its website (or the GitHub version) to use Python, or switch to JavaScript here."});noWorkers=true;return resolve(runInline(code,fn,tests,conv,limit))}
  const end=extra=>{if(done)return;done=true;clearInterval(wd);if(lang!=="python")w.terminate();resolve(Object.assign({results},extra||{}))};
  const wd=setInterval(()=>{if(cur>=0&&!results[cur]&&performance.now()-t0>limit){results[cur]={ok:false,tle:true,ms:limit};w.terminate();if(lang==="python")pyW=null;end({tleAt:cur})}},100);
  w.onmessage=e=>{const d=e.data;
   if(d.t==="start"){cur=d.i;t0=performance.now()}
   else if(d.t==="res"){results[d.i]=d.r;got++;if(got===tests.length&&lang!=="python")end()}
   else if(d.t==="end")end();
   else if(d.t==="ce")end({ce:d.msg});
   else if(d.t==="loading")onStatus&&onStatus("Loading Python. The first time takes a few seconds…");
   else if(d.t==="loadfail"){pyW=null;end({ce:"Python couldn't load here ("+d.msg.slice(0,80)+"). Check your internet, or use JavaScript."})}
  };
  w.onerror=ev=>{ev.preventDefault&&ev.preventDefault();if(cur<0&&lang==="javascript"){done=true;clearInterval(wd);noWorkers=true;resolve(runInline(code,fn,tests,conv,limit));return}if(lang==="python")pyW=null;end({ce:ev.message||"The code runner stopped unexpectedly."})};
  w.postMessage({code,fn,tests,conv,base:PYO,helpers:PY_HELPERS});
 });
}
const normV=(v,c)=>{if(c==="sorted"&&Array.isArray(v))return[...v].sort((a,b)=>a<b?-1:a>b?1:0);if(c==="nested"&&Array.isArray(v))return v.map(x=>Array.isArray(x)?JSON.stringify([...x].sort((a,b)=>a-b)):JSON.stringify(x)).sort();return v};
const sameV=(a,b,c)=>JSON.stringify(normV(a,c))===JSON.stringify(normV(b,c));
const fmtMs=ms=>ms<1?"<1 ms":Math.round(ms)+" ms";
const showV=v=>{const s=JSON.stringify(v);if(s===undefined)return"undefined";return s.length>260?s.slice(0,240)+"… (large, "+s.length.toLocaleString("en-IN")+" characters)":s};

/* ---------- practice state & views ---------- */
let curP=null,addMode=false,running=false,pFilter={pat:"",diff:"",st:""};
const att={};// per problem: {start, hint, misses}
const allProbs=()=>[...PROBS,...PR.custom];
const getP=id=>allProbs().find(p=>p.id===id);
const bigCache={};
const fullTests=p=>{if(p.custom)return p.tests.map(t=>t.args);if(!bigCache[p.id])bigCache[p.id]=(p.big||[]).map(g=>g());return[...p.tests,...bigCache[p.id]]};
const expectedFor=(p,tests)=>p.custom?p.tests.map(t=>t.expected):tests.map(a=>REF[p.id](...clone(a)));
function starter(p,lang){
 const nm=lang==="python"?p.py:p.fn,ps=p.params.join(", ");
 const note=p.conv?(lang==="python"?(p.conv.args&&Object.values(p.conv.args).includes("tree")?"# TreeNode(val, left, right) is provided.\n":"# ListNode(val, next) is provided.\n"):(p.conv.args&&Object.values(p.conv.args).includes("tree")?"// TreeNode(val, left, right) is provided.\n":"// ListNode(val, next) is provided.\n")):"";
 return lang==="python"?`${note}def ${nm}(${ps}):\n    # Write your solution here\n    pass\n`:`${note}function ${nm}(${ps}) {\n  // Write your solution here\n  \n}\n`;
}
const codeKey=(p,lang)=>p.id+"|"+lang;
const md=t=>esc(t).replace(/`([^`]+)`/g,"<code>$1</code>");
const status=p=>PR.solved[p.id]?"solved":(PR.subs[p.id]||[]).length?"tried":"";
function vPractice(){
 if(addMode)return vAddProblem();
 if(curP&&getP(curP))return vProblem(getP(curP));
 const list=allProbs().filter(p=>(!pFilter.pat||p.pattern===pFilter.pat)&&(!pFilter.diff||p.diff===pFilter.diff)&&(!pFilter.st||(pFilter.st==="solved"?status(p)==="solved":status(p)!=="solved")));
 const solved=allProbs().filter(p=>PR.solved[p.id]).length,pats=[...new Set(allProbs().map(p=>p.pattern))];
 return`${exampleBar()}<div class="head" style="margin-top:${S.example?"18px":"0"}"><div><h2>Practice</h2><p class="muted" style="margin:4px 0 0">Write code, run it on samples, then submit against hidden tests. Accepted problems go straight into your DSA log with a revisit date.</p></div><button class="btn" data-pact="add">Add your own problem</button></div>
 <div class="row" style="margin:14px 0;justify-content:space-between"><div class="row">
  <label for="pf-pat" class="sr-only">Pattern</label><select id="pf-pat" style="width:auto"><option value="">All patterns</option>${pats.map(x=>`<option${pFilter.pat===x?" selected":""}>${esc(x)}</option>`).join("")}</select>
  <div class="seg">${[["","All"],["Easy","Easy"],["Medium","Medium"]].map(([v,l])=>`<button data-pact="fdiff" data-v="${v}" aria-pressed="${pFilter.diff===v}">${l}</button>`).join("")}</div>
  <div class="seg">${[["","Any status"],["todo","Not solved"],["solved","Solved"]].map(([v,l])=>`<button data-pact="fst" data-v="${v}" aria-pressed="${pFilter.st===v}">${l}</button>`).join("")}</div></div>
  <span class="muted"><b style="color:var(--ink)">${solved}</b> of ${allProbs().length} solved</span></div>
 <div class="card scroll"><table class="stack plist"><thead><tr><th style="width:2.5em"></th><th>Problem</th><th>Pattern</th><th>Level</th><th>Last result</th></tr></thead><tbody>
 ${list.map(p=>{const st=status(p),last=(PR.subs[p.id]||[]).slice(-1)[0];return`<tr data-pact="open" data-id="${esc(p.id)}" tabindex="0" class="prow"><td data-l="Status">${st==="solved"?'<span class="tick ok" aria-label="Solved">✓</span>':st==="tried"?'<span class="tick tried" aria-label="Tried">•</span>':'<span class="tick" aria-hidden="true"></span>'}</td><td data-l="Problem"><b>${esc(p.title)}</b>${p.custom?' <span class="tag">Yours</span>':""}</td><td data-l="Pattern">${esc(p.pattern)}</td><td data-l="Level"><span class="tag ${p.diff==="Easy"?"ok":"mid"}">${esc(p.diff)}</span></td><td data-l="Last result">${last?`<span class="${last.v==="Accepted"?"okt":"badt"}">${esc(last.v)}</span>`:'<span class="muted">—</span>'}</td></tr>`}).join("")||`<tr><td colspan="5" class="muted">No problems match these filters.</td></tr>`}
 </tbody></table></div>`;
}
/* ---------- attempts: modes, hint ladder, independence, calm ---------- */
const MODE={free:{label:"Practice"},cold:{label:"Re-solve from scratch",fresh:true},timed:{label:"Level 2 · Timed",timed:true,fresh:true},talk:{label:"Level 3 · Timed and spoken",timed:true,talk:true,fresh:true},mock:{label:"Level 4 · Full mock",timed:true,talk:true,noHints:true,mock:true,fresh:true},placement:{label:"Placement check",timed:true,noHints:true,fresh:true}};
const LADDER=[3,7,21,60,60];
const HPEN=[0,20,40,65,85];
const TENSE=["Calm","Settled","A bit tense","Tense","Very tense"];
const indOf=a=>Math.max(5,Math.round(100-HPEN[Math.min(a.hints||0,4)]-Math.min(30,8*(a.misses||0))));
const limitFor=p=>p.diff==="Easy"?15:p.diff==="Hard"?45:25;
const hintsOf=p=>(C.HINTS&&C.HINTS[p.id])||(p.hint?[p.hint]:[]);
const words=s=>(String(s||"").match(/\S+/g)||[]).length;
function newAtt(p,mode,opt){mode=mode||"free";const M=MODE[mode];return{start:Date.now(),hints:0,misses:0,mode,limit:(opt&&opt.limit)||(M.timed?limitFor(p):0),pre:null,ready:!M.timed,narr:"",blank:0,blankOpen:false,blankStep:0,notes:{},over:false,done:false,rec:null,code:{},from:opt&&opt.from||""}}
function openProblem(id,mode,opt){const p=getP(id);if(!p)return;curP=id;addMode=false;att[id]=newAtt(p,mode,opt);if(location.hash!=="#practice")location.hash="#practice";else render();setTimeout(()=>scrollTo({top:$("nav.tabs").offsetTop,behavior:"smooth"}),30)}
function codeFor(p,lang){const a=att[p.id];if(a&&MODE[a.mode].fresh)return a.code[lang]??starter(p,lang);return PR.code[codeKey(p,lang)]??starter(p,lang)}
function setCode(p,lang,v){const a=att[p.id];if(a&&MODE[a.mode].fresh)a.code[lang]=v;else{PR.code[codeKey(p,lang)]=v;psave()}}
function stashCode(){const p=getP(curP),c=$("#pl-code");if(p&&c)setCode(p,PR.lang,c.value);const n=$("#pl-narr"),a=p&&att[p.id];if(n&&a)a.narr=n.value}
const findEntry=p=>S.problems.find(x=>x.pid===p.id||x.name.toLowerCase()===p.title.toLowerCase());
const practiceFor=name=>allProbs().find(p=>p.title.toLowerCase()===String(name).toLowerCase());
function tenseSeg(act,cur){return`<div class="seg" role="group" aria-label="How tense">${TENSE.map((l,i)=>`<button type="button" data-pact="${act}" data-v="${i+1}" aria-pressed="${cur===i+1}">${l}</button>`).join("")}</div>`}
function vPrecheck(p,a){
 const M=MODE[a.mode];
 return`<div class="row" style="justify-content:space-between;margin-bottom:12px"><button class="btn small" data-pact="back">← All problems</button></div>
 <section class="card precheck"><span class="tag">${esc(M.label)}</span><h2 style="font-size:28px">${esc(p.title)}</h2>
  <p style="margin:0">You'll have <b>${a.limit} minutes</b>.${M.talk?" Say your approach out loud as you work, as you would to an interviewer.":""}${M.noHints?" No hints in this round. If your mind goes blank, use the reset button.":""}</p>
  <div><div style="font-weight:600;margin-bottom:6px">Before you start, how tense do you feel?</div>${tenseSeg("pre",a.pre)}</div>
  <div class="mini-wrap" id="minibox" hidden><div class="mini" id="mini"></div><span id="minitxt">Breathe in</span></div>
  <div class="row">${M.mock?`<button class="btn primary" data-pact="prebreathe">Three slow breaths, then begin</button>`:`<button class="btn primary" data-pact="prestart">Begin</button><button class="btn" data-pact="prebreathe">Three slow breaths first</button>`}</div>
  <p class="small muted" style="margin:0">Your answer is saved only to compare with how you feel afterwards. Over time you should see the gap shrink.</p></section>`;
}
let miniT=null;
function miniBreath(cycles,done){
 const box=$("#minibox"),m=$("#mini"),t=$("#minitxt");if(!box){done&&done();return}
 box.hidden=false;let n=0,inh=true;clearTimeout(miniT);
 const step=()=>{if(!document.body.contains(m))return;if(n>=cycles){t.textContent="Begin when ready";m.style.transform="scale(.6)";miniT=setTimeout(()=>done&&done(),700);return}
  m.style.transitionDuration=(inh?4:6)+"s";m.style.transform=inh?"scale(1)":"scale(.6)";t.textContent=(inh?"Breathe in":"Slowly out")+" · "+(n+1)+" of "+cycles;
  if(!inh)n++;inh=!inh;miniT=setTimeout(step,(inh?6:4)*1000)};
 step();
}
function modeBar(p,a){
 const M=MODE[a.mode],left=a.limit?a.limit*60000-(Date.now()-a.start):0;
 return`<div class="modebar"><span class="tag ${a.mode==="free"?"":"mid"}">${esc(M.label)}</span>
  ${a.limit?`<span class="ptimer ${left<0?"over":""}" id="ptimer">${left<0?"+"+mmss(-left):mmss(left)}</span>`:""}
  <span class="muted small">Independence <b id="pind" style="color:var(--ink)">${indOf(a)}</b></span>
  ${a.mode!=="free"&&!a.done?`<button class="btn small" data-pact="endatt">End attempt</button>`:""}</div>`;
}
function hintLadder(p,a){
 const H=hintsOf(p),M=MODE[a.mode];if(!H.length)return"";
 const shown=H.slice(0,a.hints);
 return`<div class="hints" id="hints"><div class="head"><b>Hints</b><span class="muted small">${M.noHints?"Locked in this round":"Each one lowers this attempt's independence"}</span></div>
  ${shown.length?`<ol class="hlist">${shown.map(h=>`<li>${md(h)}</li>`).join("")}</ol>`:""}
  ${M.noHints?`<p class="small muted" style="margin:0">Stuck? The reset below works better than a hint under pressure.</p>`:a.hints<H.length?`<button class="btn small" data-pact="hint">Show hint ${a.hints+1} of ${H.length} (−${HPEN[a.hints+1]-HPEN[a.hints]})</button>`:`<p class="small muted" style="margin:0">That was the last hint. Write it yourself now; you'll re-solve this from scratch in 3 days.</p>`}</div>`;
}
const BLANK=[["Breathe","Three slow breaths. Your mind clears faster when your body slows down."],["Say it in one line","What is the input, and what exactly must you return?"],["Start with brute force","What's the simplest approach that works, even if it's slow? Say its cost."],["Try the smallest example","Work a tiny input by hand. What pattern do you notice?"]];
function blankBox(p,a){
 if(!a.blankOpen)return`<button class="btn small blankbtn" data-pact="blank">My mind went blank</button>`;
 const i=a.blankStep,[t,s]=BLANK[i];
 return`<div class="blank" id="blankbox"><div class="head"><b>Reset · step ${i+1} of 4: ${t}</b><button class="btn small" data-pact="blankclose">Close</button></div><p style="margin:0">${s}</p>
  ${i===0?`<div class="mini-wrap" id="minibox"><div class="mini" id="mini"></div><span id="minitxt">Breathe in</span></div>`:`<textarea id="bl-${i}" data-blank="${i}" rows="2">${esc(a.notes[i]||"")}</textarea>`}
  <div class="row">${i<3?`<button class="btn small primary" data-pact="blanknext">${i===0?"Skip ahead":"Next"}</button>`:`<button class="btn small primary" data-pact="blankclose">Back to the problem</button>`}</div></div>`;
}
function talkBox(p,a){
 return`<div class="talk"><div class="head"><b>Say your approach out loud</b><span class="row" style="gap:6px"><span class="small muted" id="micpart"></span><button class="btn small" data-mic="pl-narr" data-pact="mic" data-needs="dict"${DICT?"":" hidden"}>Speak</button></span></div>
  <p class="small muted" style="margin:0">Restate the problem · ask a clarifying question · brute force and its cost · your better idea and its cost · the edge cases you'll test</p>
  <label for="pl-narr" class="sr-only">Your approach</label><textarea id="pl-narr" rows="4" placeholder="Speak, or type what you'd say. At least 30 words before you submit.">${esc(a.narr)}</textarea>
  <span class="small muted" id="narrwc">${words(a.narr)} words</span></div>`;
}
function vProblem(p){
 const a=att[p.id]||(att[p.id]=newAtt(p,"free")),M=MODE[a.mode];
 if(!a.ready)return vPrecheck(p,a);
 const lang=PR.lang,code=codeFor(p,lang),subs=(PR.subs[p.id]||[]).slice(-8).reverse(),e=findEntry(p);
 const sample=p.custom?p.tests.slice(0,p.samples).map(t=>t.args):p.tests.slice(0,p.samples);
 return`<div class="row" style="justify-content:space-between;margin-bottom:12px"><button class="btn small" data-pact="back">← All problems</button>${modeBar(p,a)}${p.custom?`<button class="btn small" data-pact="delc" data-id="${esc(p.id)}">Delete this problem</button>`:""}</div>
 <div class="pv">
  <section class="card stmt">
   <div class="head"><h2 style="font-size:26px">${esc(p.title)}</h2><span class="row"><span class="tag ${p.diff==="Easy"?"ok":"mid"}">${esc(p.diff)}</span><span class="tag">${esc(p.pattern)}</span>${PR.solved[p.id]?'<span class="tag ok">Solved</span>':""}</span></div>
   ${e&&e.ladder!=null?`<p class="small muted" style="margin:0">Re-solve ladder: step ${Math.min(e.ladder,4)} of 4${e.ladder>=4?" · mastered":""}${e.cold?` · solved from scratch ${e.cold} time${e.cold>1?"s":""}`:""}</p>`:""}
   ${(p.desc||[]).map(x=>`<p>${md(x)}</p>`).join("")}
   ${(p.ex||[]).map((x,i)=>`<div><b>Example ${i+1}</b><pre class="ex">Input: ${esc(x[0])}\nOutput: ${esc(x[1])}${x[2]?"\nWhy: "+esc(x[2]):""}</pre></div>`).join("")}
   ${p.custom&&!(p.ex||[]).length?sample.map((x,i)=>`<div><b>Example ${i+1}</b><pre class="ex">Input: ${esc(showV(x))}\nOutput: ${esc(showV(p.tests[i].expected))}</pre></div>`).join(""):""}
   ${(p.cons||[]).length?`<b>Constraints</b><ul class="cons">${p.cons.map(c=>`<li>${md(c)}</li>`).join("")}</ul>`:""}
   ${hintLadder(p,a)}
   ${blankBox(p,a)}
   ${subs.length?`<h3 style="margin-top:8px">Your submissions</h3><div class="scroll"><table class="subs"><tbody>${subs.map(s=>`<tr><td class="${s.v==="Accepted"?"okt":"badt"}">${esc(s.v)}</td><td>${s.passed}/${s.total}</td><td>${esc(s.lang==="python"?"Python":"JavaScript")}</td><td class="muted">${s.ms!=null?fmtMs(s.ms):""}</td><td class="muted">${nice(s.at.slice(0,10))}</td></tr>`).join("")}</tbody></table></div>`:""}
  </section>
  <section class="card ide">
   <div class="row" style="justify-content:space-between"><label for="pl-lang" class="row" style="gap:8px;font-weight:600">Language<select id="pl-lang" style="width:auto">${[["javascript","JavaScript"],["python","Python 3"]].map(([v,l])=>`<option value="${v}"${v===lang?" selected":""}>${l}</option>`).join("")}</select></label><span class="muted small">Ctrl + Enter runs the samples</span></div>
   ${M.talk?talkBox(p,a):""}
   <label for="pl-code" class="sr-only">Your code</label><textarea id="pl-code" class="code" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off">${esc(code)}</textarea>
   <details><summary class="small" style="cursor:pointer;font-weight:600">Try your own input</summary><label for="pl-custom" class="small muted" style="margin-top:8px">One JSON array with the arguments, in order: ${esc(p.params.join(", "))}<textarea id="pl-custom" class="code" style="min-height:64px" spellcheck="false">${esc(JSON.stringify(sample[0]||[]))}</textarea></label><button class="btn small" data-pact="custom" style="margin-top:8px">Run this input</button></details>
   <div class="row"><button class="btn" data-pact="run">Run samples</button><button class="btn primary" data-pact="submit">Submit</button><button class="btn small" data-pact="reset">Reset code</button></div>
   <div id="pl-out" aria-live="polite">${a.done&&a.outHTML?a.outHTML:`<p class="muted small" style="margin:0">Run checks the ${sample.length} sample${sample.length>1?"s":""}. Submit checks ${p.custom?p.tests.length:fullTests(p).length} tests, including larger hidden ones.</p>`}</div>
  </section>
 </div>`;
}
setInterval(()=>{const t=$("#ptimer");if(!t)return;const a=att[curP];if(!a||!a.limit||a.done)return;const left=a.limit*60000-(Date.now()-a.start);t.textContent=left<0?"+"+mmss(-left):mmss(left);t.classList.toggle("over",left<0);
 if(left<0&&!a.over){a.over=true;toast(a.mode==="placement"?"Time's up. Submit what you have.":"Time's up. Breathe once, then submit what you have, or keep going.")}},1000);
/* post-attempt: tension check, rubric */
const RUB=[["clarify","Clarifying","Restated the problem and asked about edge cases or limits"],["approach","Approach","Found a correct approach and explained its time and space cost"],["code","Code quality","Clean, readable code with good names and no dead ends"],["testing","Testing","Walked through examples and edge cases before submitting"],["comm","Communication","Kept talking, structured, calm, easy to follow"]];
const RLV=["Needs work","Okay","Good","Strong"];
function afterBox(rec,a){
 const M=MODE[rec.mode];
 return`<div class="calm" id="postbox"><p style="margin:0 0 8px"><b>How tense do you feel now?</b>${rec.pre?` Before you started: ${TENSE[rec.pre-1].toLowerCase()}.`:""}</p>${tenseSeg("post",rec.post)}</div>
 ${M.talk||M.mock?`<div class="card rubric" id="rubric">${rubricHTML(rec)}</div>`:""}`;
}
function rubricHTML(rec){
 if(rec.rubric)return`<div class="head"><h3>Interview feedback</h3><span class="small muted">${rec.rubric.by==="claude"?"From Claude":"Your own rating"}</span></div>
  <div class="bars">${RUB.map(([k,l])=>{const v=rec.rubric.scores[k]||0;return`<div class="bar"><span>${l}</span><div class="track"><div class="fill ${v<3?"lo":""}" style="width:${v*25}%"></div></div><span class="num muted">${v}/4</span></div>`}).join("")}</div>
  ${rec.rubric.good&&rec.rubric.good.length?`<p style="margin:0"><b>Went well:</b> ${rec.rubric.good.map(esc).join(" · ")}</p>`:""}${rec.rubric.fix&&rec.rubric.fix.length?`<p style="margin:0"><b>Work on next:</b> ${rec.rubric.fix.map(esc).join(" · ")}</p>`:""}`;
 return`<div class="head"><h3>Score this like an interviewer would</h3><span class="small muted">Five things interviewers write down</span></div>
  <div class="rgrid">${RUB.map(([k,l,d])=>`<div class="rrow"><div><b>${l}</b><span class="small muted">${d}</span></div><div class="seg" data-rk="${k}">${RLV.map((x,i)=>`<button type="button" data-pact="rate" data-k="${k}" data-v="${i+1}" aria-pressed="false">${x}</button>`).join("")}</div></div>`).join("")}</div>
  <div class="row"><button class="btn primary" data-pact="saverub">Save my rating</button><button class="btn" data-pact="airub" data-needs="ai"${AI?"":" hidden"}>Get feedback from Claude</button></div><div id="rubout"></div>`;
}
async function aiRubric(p,a,rec,btn){
 if(!AI)return;btn.disabled=true;const out=$("#rubout");if(out)out.innerHTML=`<p class="muted small">Reading your approach and code…</p>`;
 const code=codeFor(p,PR.lang);
 const prompt=`You are a calm, fair software engineering interviewer. Score this candidate's coding interview attempt on five criteria, each 1-4 (1 needs work, 2 okay, 3 good, 4 strong): clarify (restated the problem, asked about edge cases), approach (correct idea, explained time and space cost), code (readable, clean), testing (walked through examples and edge cases), comm (structured, easy to follow). Be specific and kind. Base "testing" and "clarify" only on what the spoken notes actually say.
Problem: ${p.title}. ${(p.desc||[]).join(" ")}
Result: ${rec.v}, ${rec.misses} wrong submission(s), ${rec.hints} hint(s), ${rec.mins} minutes of ${a.limit}.
What the candidate said out loud (transcribed):
"""${(a.narr||"(nothing)").slice(0,3000)}"""
Their final code (${PR.lang}):
"""${code.slice(0,4000)}"""
Reply as JSON only: {"scores":{"clarify":n,"approach":n,"code":n,"testing":n,"comm":n},"good":["one short sentence","one short sentence"],"fix":["one short sentence","one short sentence"]}`;
 try{const r=await AI.json(prompt,{modelTier:"default"});const sc={};RUB.forEach(([k])=>sc[k]=Math.max(1,Math.min(4,Math.round(+((r&&r.scores||{})[k])||1))));
  rec.rubric={by:"claude",scores:sc,good:(r.good||[]).slice(0,3).map(String),fix:(r.fix||[]).slice(0,3).map(String)};save();const box=$("#rubric");if(box)box.innerHTML=rubricHTML(rec);a.outHTML=$("#pl-out")&&$("#pl-out").innerHTML}
 catch(err){btn.disabled=false;if(out)out.innerHTML=`<p class="small muted">${err&&err.code==="not_granted"?"Claude feedback isn't allowed here. Rate yourself above instead.":err&&err.code==="rate_limited"?"Too many requests just now. Try again in a minute, or rate yourself.":"Couldn't get feedback right now. Rate yourself above instead."}</p>`;if(err&&err.code==="not_granted"){AI=null;document.querySelectorAll("[data-needs=ai]").forEach(x=>x.hidden=true)}}
}
function finishAttempt(p,a,v){
 if(a.done)return a.rec;a.done=true;stashCode();
 const rec={id:uid(),pid:p.id,title:p.title,pattern:p.pattern,diff:p.diff,date:today(),mode:a.mode,v,ind:v==="Accepted"?indOf(a):0,hints:a.hints,misses:a.misses,mins:Math.max(1,Math.round((Date.now()-a.start)/60000)),limit:a.limit,over:a.over,pre:a.pre,post:null,blank:a.blank,narr:String(a.narr||"").slice(0,4000),rubric:null};
 (S.attempts=S.attempts||[]).push(rec);if(S.attempts.length>400)S.attempts.splice(0,S.attempts.length-400);
 a.rec=rec;save();if(SA.onAttempt)SA.onAttempt(rec);return rec;
}
function vAddProblem(){
 return`<div class="row" style="margin-bottom:12px"><button class="btn small" data-pact="back">← All problems</button></div>
 <section class="card"><h2>Add your own problem</h2><p class="muted" style="margin:0">Add a question from your class, a book or an interview, with test cases. It stays in this browser and works with Run and Submit like the others.</p>
 <form id="cform" style="display:grid;gap:12px;margin-top:8px">
  <div class="grid2" style="gap:12px"><label for="c-title">Title<input id="c-title" required maxlength="80" placeholder="e.g. Second Largest Number"></label>
  <div class="grid2" style="gap:12px"><label for="c-pat">Pattern<select id="c-pat">${PATTERNS.map(x=>`<option>${esc(x)}</option>`).join("")}</select></label><label for="c-diff">Level<select id="c-diff"><option>Easy</option><option selected>Medium</option><option>Hard</option></select></label></div></div>
  <label for="c-desc">Problem statement<textarea id="c-desc" required rows="4" placeholder="Describe the task, the input and what to return."></textarea></label>
  <div class="grid2" style="gap:12px"><label for="c-fn">Function name<input id="c-fn" required pattern="[A-Za-z_][A-Za-z0-9_]*" value="solve"></label><label for="c-params">Parameters (comma separated)<input id="c-params" required value="nums"></label></div>
  <label for="c-tests">Test cases, one per line: {"args": [...], "expected": ...}<textarea id="c-tests" class="code" required rows="6" spellcheck="false">{"args": [[3, 9, 4]], "expected": 4}
{"args": [[10, 10, 2]], "expected": 2}
{"args": [[-1, -5]], "expected": -5}</textarea></label>
  <div class="grid2" style="gap:12px"><label for="c-samples">Visible sample tests<input id="c-samples" type="number" min="1" value="2"></label><label for="c-cmp">Compare output<select id="c-cmp"><option value="exact">Exactly</option><option value="sorted">Any order (list)</option><option value="nested">Any order (list of lists)</option></select></label></div>
  <div id="c-err"></div>
  <button class="btn primary" type="submit">Save problem</button>
 </form></section>`;
}
function judgeOutcome(p,tests,exp,res){
 if(res.ce)return{v:"Compile Error",passed:0,total:tests.length,msg:res.ce};
 let passed=0,first=-1,v="Accepted",ms=0;
 for(let i=0;i<tests.length;i++){const r=res.results[i];if(!r){if(first<0){first=i;v="Time Limit Exceeded"}break}ms=Math.max(ms,r.ms||0);
  const ok=r.ok&&sameV(r.got,exp[i],p.cmp);if(ok)passed++;else if(first<0){first=i;v=r.tle?"Time Limit Exceeded":!r.ok?"Runtime Error":"Wrong Answer"}}
 return{v,passed,total:tests.length,first,ms};
}
function testRow(i,a,e,r,p,hidden){
 const ok=r&&r.ok&&sameV(r.got,e,p.cmp);
 return`<details class="trow ${ok?"pass":"fail"}"${!ok?" open":""}><summary><span class="${ok?"okt":"badt"}">${ok?"✓":"✗"}</span> ${hidden?"Hidden test":"Test"} ${i+1}${r&&r.ms!=null&&!r.tle?` <span class="muted small">${fmtMs(r.ms)}</span>`:""}</summary>
  <pre class="ex">Input: ${esc(showV(a))}\nExpected: ${esc(showV(e))}\n${!r?"Not run":r.tle?"Stopped: took too long":r.ok?"Your output: "+esc(showV(r.got)):"Error: "+esc(r.error)}${r&&r.logs?"\n\nPrinted:\n"+esc(String(r.logs).slice(0,800)):""}</pre></details>`;
}
async function runCode(kind){
 if(running)return;const p=getP(curP);if(!p)return;const a=att[p.id]||(att[p.id]=newAtt(p,"free")),M=MODE[a.mode];
 const out=$("#pl-out"),lang=PR.lang,code=$("#pl-code").value;setCode(p,lang,code);stashCode();
 if(kind==="submit"&&M.talk&&!a.done&&words(a.narr)<30){out.innerHTML=`<div class="verdict bad"><b>Explain your approach first</b><p>Say it out loud and capture it in the box above (${words(a.narr)} of 30 words). Interviewers score your thinking, not only the code.</p></div>`;return}
 let tests,exp;
 try{
  if(kind==="custom"){const x=JSON.parse($("#pl-custom").value);if(!Array.isArray(x))throw new Error("Use a JSON array of arguments.");if(x.length!==p.params.length)throw new Error("This function takes "+p.params.length+" argument"+(p.params.length>1?"s":"")+".");tests=[x];exp=p.custom?[null]:[REF[p.id](...clone(x))]}
  else if(kind==="run"){tests=p.custom?p.tests.slice(0,p.samples).map(t=>t.args):p.tests.slice(0,p.samples);exp=p.custom?p.tests.slice(0,p.samples).map(t=>t.expected):expectedFor(p,tests)}
  else{tests=fullTests(p);exp=expectedFor(p,tests)}
 }catch(err){out.innerHTML=`<div class="verdict bad"><b>Check your input</b><p>${esc(err.message)}</p></div>`;return}
 running=true;document.querySelectorAll("[data-pact=run],[data-pact=submit],[data-pact=custom]").forEach(b=>b.disabled=true);
 out.innerHTML=`<p class="muted">${kind==="submit"?"Checking "+tests.length+" tests…":"Running…"}</p>`;
 const res=await judge(p,lang,code,tests,msg=>{out.innerHTML=`<p class="muted">${esc(msg)}</p>`});
 running=false;document.querySelectorAll("[data-pact=run],[data-pact=submit],[data-pact=custom]").forEach(b=>b.disabled=false);
 if(kind==="custom"){const r=res.results&&res.results[0];out.innerHTML=res.ce?`<div class="verdict bad"><b>Compile Error</b><pre class="ex">${esc(res.ce)}</pre></div>`:`<pre class="ex">Input: ${esc(showV(tests[0]))}\n${!r?"Stopped: took too long":r.ok?"Your output: "+esc(showV(r.got)):"Error: "+esc(r.error)}${p.custom?"":"\nExpected: "+esc(showV(exp[0]))}${r&&r.logs?"\n\nPrinted:\n"+esc(r.logs):""}</pre>`;return}
 const o=judgeOutcome(p,tests,exp,res);
 if(kind==="run"){out.innerHTML=`<div class="verdict ${o.v==="Accepted"?"ok":"bad"}"><b>${o.v==="Accepted"?"All samples pass":esc(o.v)}</b><span>${o.passed} of ${o.total} samples</span></div>${o.msg?`<pre class="ex">${esc(o.msg)}</pre>`:""}${res.ce?"":tests.map((x,i)=>testRow(i,x,exp[i],res.results[i],p,false)).join("")}${o.v==="Accepted"?'<p class="small muted">Looks good. Submit to check the hidden tests too.</p>':""}`;return}
 (PR.subs[p.id]=PR.subs[p.id]||[]).push({at:new Date().toISOString(),lang,v:o.v,passed:o.passed,total:o.total,ms:o.v==="Accepted"?o.ms:null});
 let extra="";
 if(o.v==="Accepted"){const first=!PR.solved[p.id];PR.solved[p.id]=today();
  if(!a.done){const r=logAccepted(p,a),rec=finishAttempt(p,a,"Accepted");
   extra=`<p>${first?"Solved.":"Solved again."} Independence <b>${rec.ind}</b>${a.hints?` (${a.hints} hint${a.hints>1?"s":""})`:""}${a.misses?`, ${a.misses} wrong submission${a.misses>1?"s":""}`:""}. ${r?(r.early?`Clean solve. It's already scheduled for a from-scratch re-solve on ${nice(r.next)}; spacing is what makes it stick.`:r.mastered?"Mastered: you've solved this from scratch again and again. It comes back in 60 days.":r.clean?`Next: re-solve it from scratch in ${r.interval} days.`:"You had help, so it comes back for a from-scratch re-solve in 3 days."):""}</p>`+afterBox(rec,a)+placementNext(a)}
  else extra=`<p>Accepted again. This attempt was already recorded.</p>`}
 else{if(!a.done)a.misses++;const f=o.first;const pi=$("#pind");if(pi)pi.textContent=indOf(a);
  extra=(o.msg?`<pre class="ex">${esc(o.msg)}</pre>`:f>=0?testRow(f,tests[f],exp[f],res.results[f],p,f>=p.samples):"")+(o.v==="Time Limit Exceeded"?'<p class="small muted">Your code is correct on smaller inputs but too slow on a large one. Look for a faster approach (often O(n) or O(n log n)).</p>':"")+
   (a.misses>=2&&!a.done?`<div class="calm"><p>That's ${a.misses} misses in a row. Stop changing code for a moment. The four-step reset usually finds the gap faster.</p><div class="row"><button class="btn small" data-pact="blank">Try the reset</button><button class="btn small" data-pact="breathe">Just breathe</button></div></div>`:"")}
 psave();
 out.innerHTML=`<div class="verdict ${o.v==="Accepted"?"ok":"bad"}"><b>${esc(o.v)}</b><span>${o.passed} of ${o.total} tests${o.v==="Accepted"?" · slowest "+fmtMs(o.ms):""}</span></div>${extra}`;
 if(o.v==="Accepted"){a.outHTML=out.innerHTML;toast("Accepted. Well done.");const mb=document.querySelector(".modebar [data-pact=endatt]");if(mb)mb.remove()}
}
const placementNext=a=>a.mode==="placement"?`<p style="margin:8px 0 0"><a class="btn primary" href="#today">Continue the placement check</a></p>`:"";
function logAccepted(p,a){
 if(p.custom&&!PATTERNS.includes(p.pattern))return null;
 const ind=indOf(a),clean=ind>=85,o=a.hints?"hint":"solo",mins=Math.max(1,Math.min(300,Math.round((Date.now()-a.start)/60000)));
 const subs=PR.subs[p.id]||[],lastBad=[...subs].reverse().find(s=>s.v!=="Accepted");
 const mistake=!a.misses||!lastBad?"None":lastBad.v==="Time Limit Exceeded"?"Wrong approach":lastBad.v==="Wrong Answer"?"Missed edge case":"Bug in code";
 let e=findEntry(p);
 let early=false;
 if(e){e.pid=p.id;const due=e.next<=today()||e.ladder==null;
  if(!clean){e.ladder=0;e.interval=LADDER[0];e.next=addDays(today(),e.interval)}
  else if(due){e.ladder=Math.min(4,(e.ladder??0)+1);if(a.mode!=="free")e.cold=(e.cold||0)+1;e.interval=LADDER[e.ladder];e.next=addDays(today(),e.interval)}
  else early=true;
  Object.assign(e,{outcome:o,mistake,minutes:mins,date:today()})}
 else{e={id:uid(),pid:p.id,name:p.title,link:"",pattern:p.pattern,diff:p.diff,outcome:o,mistake,minutes:mins,note:"Solved in Saans Practice",date:today(),hist:[],ladder:clean?1:0,cold:0};e.interval=LADDER[e.ladder];e.next=addDays(today(),e.interval);S.problems.push(e)}
 e.ind=ind;(e.hist=e.hist||[]).push({d:today(),s:ind/100});
 save();return{clean,early,next:e.next,interval:e.interval,ladder:e.ladder,mastered:e.ladder>=4,ind};
}
function practiceAfterRender(){
 const a=att[curP];
 if(a&&a.blankOpen&&a.blankStep===0&&$("#blankbox"))miniBreath(3,()=>{if(a.blankOpen&&a.blankStep===0){a.blankStep=1;render()}});
}
const saveBlank=()=>{const a=att[curP];if(a)document.querySelectorAll("[data-blank]").forEach(t=>a.notes[t.dataset.blank]=t.value)};
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-pact]");if(!b)return;const act=b.dataset.pact,p=getP(curP),a=p&&att[p.id];
 if(act==="open"){const id=b.dataset.id,pp=getP(id);curP=id;addMode=false;if(!att[id]||att[id].done||att[id].mode!=="free")att[id]=newAtt(pp,"free");render();scrollTo({top:$("nav.tabs").offsetTop,behavior:"smooth"})}
 else if(act==="cold"){openProblem(b.dataset.id,"cold")}
 else if(act==="back"){stashCode();curP=null;addMode=false;clearTimeout(miniT);render()}
 else if(act==="add"){addMode=true;curP=null;render()}
 else if(act==="fdiff"){pFilter.diff=b.dataset.v;render()}
 else if(act==="fst"){pFilter.st=b.dataset.v;render()}
 else if(act==="run"||act==="submit"||act==="custom")runCode(act);
 else if(act==="reset"){if(armed(b)){const fresh=starter(p,PR.lang);if(a&&MODE[a.mode].fresh)a.code[PR.lang]=fresh;else{delete PR.code[codeKey(p,PR.lang)];psave()}$("#pl-code").value=fresh}}
 else if(act==="breathe"){scrollTo({top:0,behavior:"smooth"});startBreath({cycles:3,label:"Reset"})}
 else if(act==="delc"){if(armed(b)){PR.custom=PR.custom.filter(x=>x.id!==b.dataset.id);delete PR.subs[b.dataset.id];delete PR.solved[b.dataset.id];psave();curP=null;render();toast("Problem deleted")}}
 else if(!a)return;
 else if(act==="pre"){a.pre=+b.dataset.v;b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b))}
 else if(act==="prestart"){a.ready=true;a.start=Date.now();render()}
 else if(act==="prebreathe"){b.disabled=true;miniBreath(3,()=>{a.ready=true;a.start=Date.now();render()})}
 else if(act==="hint"){const H=hintsOf(p);if(a.hints<H.length&&!MODE[a.mode].noHints&&!a.done){a.hints++;render();const h=$("#hints");if(h)h.scrollIntoView({block:"nearest"})}}
 else if(act==="blank"){a.blankOpen=true;a.blankStep=0;a.blank++;render();const bb=$("#blankbox");if(bb)bb.scrollIntoView({block:"nearest",behavior:"smooth"})}
 else if(act==="blanknext"){saveBlank();clearTimeout(miniT);a.blankStep=Math.min(3,a.blankStep+1);render()}
 else if(act==="blankclose"){saveBlank();clearTimeout(miniT);a.blankOpen=false;render()}
 else if(act==="mic"){micToggle(b.dataset.mic)}
 else if(act==="endatt"){if(armed(b)){const rec=finishAttempt(p,a,"Ended");a.outHTML=`<div class="verdict bad"><b>Attempt ended</b><span>${rec.mins} min · it's practice, nothing is lost</span></div>`+afterBox(rec,a)+placementNext(a);render()}}
 else if(act==="post"){const rec=a.rec;if(!rec)return;rec.post=+b.dataset.v;save();const box=$("#postbox");if(box)box.innerHTML=`<p style="margin:0">Saved. ${rec.pre?`Before: ${TENSE[rec.pre-1].toLowerCase()}. Now: ${TENSE[rec.post-1].toLowerCase()}.`:`You feel ${TENSE[rec.post-1].toLowerCase()}.`} ${rec.pre&&rec.post<rec.pre?"Calmer than when you started. That's the skill growing.":rec.pre&&rec.post>rec.pre?"More tense than at the start. Try three breaths before the next one.":""}</p>`;a.outHTML=$("#pl-out").innerHTML}
 else if(act==="rate"){b.parentNode.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b))}
 else if(act==="saverub"){const sc={};let ok=true;RUB.forEach(([k])=>{const on=document.querySelector(`[data-rk="${k}"] [aria-pressed=true]`);if(on)sc[k]=+on.dataset.v;else ok=false});if(!ok){toast("Rate all five first");return}a.rec.rubric={by:"self",scores:sc,good:[],fix:[]};save();$("#rubric").innerHTML=rubricHTML(a.rec);a.outHTML=$("#pl-out").innerHTML}
 else if(act==="airub"){aiRubric(p,a,a.rec,b)}
});
document.addEventListener("keydown",e=>{
 const t=e.target;
 if(t.classList&&t.classList.contains("prow")&&(e.key==="Enter"||e.key===" ")){e.preventDefault();t.click();return}
 if(t.id!=="pl-code"&&t.id!=="pl-custom")return;
 if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault();runCode(t.id==="pl-custom"?"custom":"run");return}
 if(t.id!=="pl-code")return;
 const ind=PR.lang==="python"?"    ":"  ",v=t.value,s=t.selectionStart,en=t.selectionEnd;
 if(e.key==="Tab"&&!e.shiftKey){e.preventDefault();t.setRangeText(ind,s,en,"end");t.dispatchEvent(new Event("input",{bubbles:true}))}
 else if(e.key==="Tab"&&e.shiftKey){e.preventDefault();const ls=v.lastIndexOf("\n",s-1)+1;if(v.slice(ls,ls+ind.length)===ind){t.setRangeText("",ls,ls+ind.length,"preserve");t.selectionStart=t.selectionEnd=Math.max(ls,s-ind.length)}}
 else if(e.key==="Enter"&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){const ls=v.lastIndexOf("\n",s-1)+1,line=v.slice(ls,s),cur=(line.match(/^\s*/)||[""])[0],more=/[:{\[(]\s*$/.test(line)?ind:"";e.preventDefault();t.setRangeText("\n"+cur+more,s,en,"end");t.dispatchEvent(new Event("input",{bubbles:true}))}
});
let pTmr;
document.addEventListener("input",e=>{const t=e.target;if(t.id==="pl-code"){clearTimeout(pTmr);pTmr=setTimeout(()=>{const p=getP(curP);if(p)setCode(p,PR.lang,t.value)},400)}
 else if(t.id==="pl-narr"){const a=att[curP];if(a){a.narr=t.value;const w=$("#narrwc");if(w)w.textContent=words(t.value)+" words"}}
 else if(t.dataset&&t.dataset.blank){const a=att[curP];if(a)a.notes[t.dataset.blank]=t.value}});
document.addEventListener("change",e=>{
 const t=e.target;
 if(t.id==="pf-pat"){pFilter.pat=t.value;render()}
 if(t.id==="pl-lang"){const p=getP(curP);setCode(p,PR.lang,$("#pl-code").value);PR.lang=t.value;psave();$("#pl-code").value=codeFor(p,PR.lang);$("#pl-out").innerHTML=`<p class="muted small" style="margin:0">${PR.lang==="python"?"Python runs in your browser. The first run downloads it once (about 10 MB).":"JavaScript runs in your browser."}</p>`}
});
document.addEventListener("submit",e=>{
 if(e.target.id!=="cform")return;e.preventDefault();const err=$("#c-err");
 try{const fn=$("#c-fn").value.trim(),params=$("#c-params").value.split(",").map(x=>x.trim()).filter(Boolean);
  if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(fn))throw new Error("The function name can only use letters, digits and _.");
  if(!params.length||params.some(x=>!/^[A-Za-z_][A-Za-z0-9_]*$/.test(x)))throw new Error("Parameter names can only use letters, digits and _.");
  const lines=$("#c-tests").value.split("\n").map(x=>x.trim()).filter(Boolean);
  const tests=lines.map((l,i)=>{let o;try{o=JSON.parse(l)}catch(x){throw new Error("Line "+(i+1)+" isn't valid JSON.")}if(!o||!Array.isArray(o.args)||!("expected" in o))throw new Error("Line "+(i+1)+" needs \"args\" (an array) and \"expected\".");if(o.args.length!==params.length)throw new Error("Line "+(i+1)+" has "+o.args.length+" argument(s) but the function takes "+params.length+".");return{args:o.args,expected:o.expected}});
  if(!tests.length)throw new Error("Add at least one test case.");
  const p={id:"c-"+uid(),custom:true,title:$("#c-title").value.trim(),pattern:$("#c-pat").value,diff:$("#c-diff").value,fn,py:fn,params,cmp:$("#c-cmp").value,samples:Math.max(1,Math.min(tests.length,+$("#c-samples").value||1)),desc:$("#c-desc").value.trim().split(/\n\s*\n/),ex:[],cons:[],hint:"",tests};
  PR.custom.push(p);psave();addMode=false;curP=p.id;render();toast("Problem saved. Try solving it.")}
 catch(x){err.innerHTML=`<div class="verdict bad"><b>Can't save yet</b><p>${esc(x.message)}</p></div>`}
});

/* ---------- events ---------- */
let outcome="solo";
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-act]");if(!b||b.tagName==="TEXTAREA")return;
 const a=b.dataset.act,v=b.dataset.v;
 if(a==="mode"){S.mode=v;save();setChips();if(B.on)startBreath({minutes:(B.until-Date.now())/60000})}
 else if(a==="blen"){S.blen=+v;save();setChips()}
 else if(a==="breathe"){B.on?stopBreath(false):startBreath({minutes:S.blen})}
 else if(a==="quick"){scrollTo({top:0,behavior:"smooth"});startBreath({minutes:1})}
 else if(a==="ftrack"){pick.track=v;panel()}
 else if(a==="fmin"){pick.minutes=+v;panel()}
 else if(a==="fnudge"){pick.nudge=+v;panel()}
 else if(a==="startfocus"){const intention=$("#f-int").value.trim();const begin=Date.now()+60000;S.focus={phase:"run",track:pick.track,intention,nudge:pick.nudge,begin,end:begin+pick.minutes*60000,nextNudge:begin+(pick.nudge||9999)*60000};save();panel();startBreath({minutes:1,label:"Settling in"})}
 else if(a==="pause"){startBreath({cycles:3,label:"Pause"})}
 else if(a==="endfocus"){if(armed(b))finishFocus()}
 else if(a==="calm"){S.focus.calm=+v;document.querySelectorAll("#calmseg button").forEach(x=>x.setAttribute("aria-pressed",x===b))}
 else if(a==="out"){outcome=v;document.querySelectorAll("#oseg button").forEach(x=>x.setAttribute("aria-pressed",x===b))}
 else if(a==="rev"){const p=S.problems.find(x=>x.id===b.dataset.id);const r=b.dataset.r;p.interval=r==="easy"?Math.max(7,Math.round(p.interval*2.5)):r==="help"?3:1;p.next=addDays(today(),p.interval);p.hist.push({d:today(),s:r==="easy"?1:r==="help"?.6:.2});save();render();panel();toast(r==="easy"?"Lovely. Next revisit in "+p.interval+" days.":"Saved. You'll see it again soon.")}
 else if(a==="delp"){if(armed(b)){S.problems=S.problems.filter(x=>x.id!==b.dataset.id);save();render()}}
 else if(a==="dstep"||a==="dconf"||a==="dtoday"){const c=b.closest("[data-k]"),k=c.dataset.k,item=c.dataset.item,D=DESIGN[k];const x=S.design[k][item]||(S.design[k][item]={conf:0,steps:D.steps.map(()=>0),date:"",note:""});
  if(a==="dstep")x.steps[+b.dataset.i]=x.steps[+b.dataset.i]?0:1;if(a==="dconf")x.conf=+v;if(a==="dtoday"){x.date=today();toast("Marked as practised today")}save();render()}
 else if(a==="clearex"){if(armed(b)){S=blankS(S.mode,S.blen);save();rerender();toast("Fresh start. Breathe, then log your first problem.")}}
 else if(a==="wipe"){if(armed(b)){try{localStorage.removeItem(KEY);localStorage.removeItem(PKEY)}catch(err){}PR={lang:"javascript",code:{},subs:{},custom:[],solved:{}};curP=null;S=blankS("sigh",3);save();rerender();toast("All data cleared")}}
 else if(a==="copy"){navigator.clipboard.writeText(JSON.stringify(S)).then(()=>toast("Backup copied. Paste it into a .json file to keep it."),()=>toast("Copy blocked here. Try in your own browser."))}
});
document.addEventListener("submit",e=>{
 e.preventDefault();
 if(e.target.id==="pform"){const f=new FormData(e.target),gap=outcome==="solo"?7:outcome==="hint"?3:1;
  S.problems.push({id:uid(),name:f.get("name").trim(),link:f.get("link").trim(),pattern:f.get("pattern"),diff:f.get("diff"),outcome,mistake:f.get("mistake"),minutes:+f.get("minutes")||0,note:f.get("note").trim(),date:today(),interval:gap,next:addDays(today(),gap),hist:[{d:today(),s:SCORE[outcome]}]});
  outcome="solo";save();render();panel();toast("Saved. Revisit scheduled in "+gap+" day"+(gap>1?"s":""));}
 if(e.target.id==="reflect"){const f=new FormData(e.target),x=S.focus;S.sessions.push({id:uid(),date:today(),track:x.track,minutes:Math.round(x.actual),calm:x.calm||3,intention:x.intention,learned:f.get("learned").trim(),unclear:f.get("unclear").trim()});S.focus=null;save();rerender();toast("Reflection saved. Rest your eyes for a minute.")}
});
document.addEventListener("input",e=>{
 if(e.target.dataset.act==="dnote"){const c=e.target.closest("[data-k]"),k=c.dataset.k,item=c.dataset.item,D=DESIGN[k];const x=S.design[k][item]||(S.design[k][item]={conf:0,steps:D.steps.map(()=>0),date:"",note:""});x.note=e.target.value;save()}
});
$("#restore").addEventListener("change",async e=>{const file=e.target.files[0];if(!file)return;try{const data=JSON.parse(await file.text());if(!data.problems)throw new Error("bad");S=data;save();rerender();toast("Backup restored")}catch(err){toast("That file isn't a Saans backup")}e.target.value=""});
window.addEventListener("hashchange",render);
const io=new IntersectionObserver(([en])=>{$("#float").hidden=en.isIntersecting},{threshold:0});
io.observe($(".hero"));
Object.assign(SA,{save,psave,toast,armed,esc,md,today,addDays,nice,uid,mmss,clone,rng,rint,shuffle,judge,judgeOutcome,sameV,showV,fmtMs,PROBS,REF,PATTERNS,MISTAKES,getP,allProbs,openProblem,startBreath,render,rerender,patternStats,findEntry,practiceFor,indOf,TENSE,tenseSeg,words,micToggle,vDesign,readiness,weekFocus,status,MODE,starter,limitFor,bar,exampleBar,testRow,miniBreath,DESIGN});
Object.defineProperties(SA,{S:{get:()=>S},PR:{get:()=>PR},AI:{get:()=>AI},DICT:{get:()=>DICT},route:{get:()=>route()}});
(async()=>{try{if(window.claude&&typeof window.claude.use==="function"){const [s1,d1]=await Promise.all([window.claude.use("sample"),window.claude.use("dictation")]);AI=s1;DICT=d1}}catch(e){}
 document.querySelectorAll("[data-needs=ai]").forEach(x=>x.hidden=!AI);document.querySelectorAll("[data-needs=dict]").forEach(x=>x.hidden=!DICT)})();
rerender();
if(S.focus&&S.focus.phase==="run"&&Date.now()>=S.focus.end)finishFocus();
}
