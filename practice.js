// Practice mode: the question bank (bank.js), one question at a time with instant feedback.
// Everything is kept in this browser's localStorage under KEY.
(() => {
  const KEY = "cosc219-bank-v1";
  const AGAIN_GAP = 5; // a missed question comes back this many questions later
  const SECTION_NAMES = {
    A_web: "A · The web", B_html: "B · HTML", C_css: "C · CSS",
    D_js: "D · JavaScript", E_dom: "E · DOM, events & storage", F_bootstrap: "F · Bootstrap",
  };
  const TYPE_NAMES = { recall: "Recall", read_code: "Read the code", find_bug: "Find the bug" };
  const LETTERS = ["A", "B", "C", "D"];

  const bank = window.BANK.questions;
  const byId = Object.fromEntries(bank.map(q => [q.id, q]));
  const sections = [...new Set(bank.map(q => q.section))];
  const types = Object.keys(TYPE_NAMES).filter(t => bank.some(q => q.type === t));
  const $ = id => document.getElementById(id);

  // ---------- state ----------
  const fresh = () => ({ hist: {}, round: null, prefs: { secs: sections.slice(), types: types.slice(), missed: false, shuffle: true } });
  let st;
  try { st = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { st = fresh(); }
  const save = () => localStorage.setItem(KEY, JSON.stringify(st));

  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const order = () => st.prefs.shuffle ? shuffle([0, 1, 2, 3]) : [0, 1, 2, 3];

  // ---------- text rendering ----------
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // put HTML tags and URLs inside a sentence in <code>
  const prose = s => s.split(/(<[^<>]+>|https?:\/\/[^\s,]+[^\s,.?])/).map((p, i) => i % 2 ? `<code>${esc(p)}</code>` : esc(p)).join("");
  const looksCode = s => /^[<.#\["\[]|[(){}=]|^\w+[-.]\w|^\[/.test(s) && !/\s—\s/.test(s);
  const optHtml = s => looksCode(s) ? `<code>${esc(s)}</code>` : prose(s);
  function promptHtml(text) {
    const [first, ...code] = text.split("\n");
    return `<p class="pq">${prose(first)}</p>` + (code.length ? `<pre><code>${esc(code.join("\n"))}</code></pre>` : "");
  }

  // ---------- pool / round ----------
  function pool() {
    const p = st.prefs;
    return bank.filter(q => p.secs.includes(q.section) && p.types.includes(q.type) &&
      (!p.missed || (st.hist[q.id] && st.hist[q.id].wrong > 0)));
  }

  function startRound(ids) {
    st.round = {
      queue: shuffle(ids).map(id => ({ id, again: false, order: order() })),
      pos: 0, chosen: null, first: {}, size: ids.length,
    };
    save();
    App.go("practice");
  }

  function answer(shownIdx) {
    const r = st.round, e = r.queue[r.pos];
    if (r.chosen !== null) return;
    const q = byId[e.id];
    const picked = LETTERS[e.order[shownIdx]];
    const ok = picked === q.answer;
    r.chosen = shownIdx;
    const h = st.hist[q.id] || (st.hist[q.id] = { right: 0, wrong: 0 });
    ok ? h.right++ : h.wrong++;
    h.last = ok;
    if (!e.again && !(q.id in r.first)) r.first[q.id] = ok;
    if (!ok) r.queue.splice(Math.min(r.pos + 1 + AGAIN_GAP, r.queue.length), 0, { id: q.id, again: true, order: order() });
    save();
    render();
  }

  function next() {
    const r = st.round;
    if (!r || r.chosen === null) return;
    r.pos++; r.chosen = null;
    save(); render();
    window.scrollTo(0, 0);
  }

  // ---------- render ----------
  function renderHome() {
    $("secChips").innerHTML = sections.map(s => {
      const n = bank.filter(q => q.section === s).length;
      return `<button class="chip${st.prefs.secs.includes(s) ? " on" : ""}" data-sec="${s}">${esc(SECTION_NAMES[s] || s)} <span style="opacity:.6">${n}</span></button>`;
    }).join("");
    $("typeChips").innerHTML = types.map(t =>
      `<button class="chip${st.prefs.types.includes(t) ? " on" : ""}" data-type="${t}">${TYPE_NAMES[t]}</button>`).join("");
    $("optMissed").checked = st.prefs.missed;
    $("optShuffle").checked = st.prefs.shuffle;
    const lec = bank.map(q => q.lecture);
    $("bankSub").textContent = `${bank.length} questions · Lectures ${Math.min(...lec)}–${Math.max(...lec)} · ${sections.length} sections`;
    const n = pool().length;
    $("pCount").textContent = n ? `${n} question${n > 1 ? "s" : ""} selected · about ${n * 2} min` : "No questions match these filters.";
    $("pStartBtn").disabled = !n;
    const r = st.round;
    const open = r && r.pos < r.queue.length;
    $("pResumeBtn").classList.toggle("hidden", !open);
    if (open) $("pResumeBtn").textContent = `Continue round (${r.pos}/${r.queue.length})`;

    const seen = bank.filter(q => st.hist[q.id]);
    $("mastery").innerHTML = !seen.length ? "" :
      `<div class="pick-label" style="margin:0">Your history (all rounds)</div>` + sections.map(s => {
        const qs = bank.filter(q => q.section === s), hs = qs.map(q => st.hist[q.id]).filter(Boolean);
        const right = hs.reduce((a, h) => a + h.right, 0), tot = hs.reduce((a, h) => a + h.right + h.wrong, 0);
        const p = tot ? right / tot : 0, cls = p >= .8 ? "" : p >= .5 ? "mid" : "low";
        return `<div class="bar"><span>${esc(SECTION_NAMES[s] || s)}</span>
          <div class="track"><div class="fill ${cls}" style="width:${p * 100}%"></div></div>
          <span class="n">${tot ? Math.round(p * 100) + "%" : "–"}</span></div>`;
      }).join("") + `<div class="hint">${seen.length}/${bank.length} questions tried · ${bank.filter(q => st.hist[q.id] && st.hist[q.id].wrong).length} missed at least once</div>`;
    $("pResetBtn").classList.toggle("hidden", !seen.length);
  }

  function renderQuestion() {
    const r = st.round, e = r.queue[r.pos], q = byId[e.id];
    const done = r.chosen !== null;
    const correctShown = e.order.indexOf(LETTERS.indexOf(q.answer));
    $("pFill").style.width = (100 * (r.pos + (done ? 1 : 0)) / r.queue.length) + "%";
    const opts = e.order.map((orig, i) => {
      let cls = "btn popt";
      if (done) cls += i === correctShown ? " correct" : i === r.chosen ? " chosen-wrong" : " dim";
      return `<button class="${cls}" data-opt="${i}" ${done ? "disabled" : ""}><span class="k">${LETTERS[i]}</span><span>${optHtml(q.options[orig])}</span></button>`;
    }).join("");
    let feed = "";
    if (done) {
      const ok = r.chosen === correctShown;
      feed = `<div class="pfeed">${ok ? '<b class="ok">Correct!</b>' : `<b class="bad">Not quite.</b> The answer is <b>${LETTERS[correctShown]}</b>. This one will come back in a few questions.`}<br>${prose(q.reason)}</div>
        <div class="pnext"><span class="hint">Press Enter for the next question</span>
        <button class="primary" id="pNext">${r.pos + 1 < r.queue.length ? "Next question →" : "See results"}</button></div>`;
    } else {
      feed = `<div class="pnext"><span class="hint">Tip: press 1–4 or A–D to answer</span><span></span></div>`;
    }
    $("pCard").innerHTML = `<div class="pmeta">
        <span class="tag">${esc(q.id)}</span><span class="tag">${esc(SECTION_NAMES[q.section] || q.section)}</span>
        <span class="tag">Lecture ${q.lecture}</span><span class="tag">${TYPE_NAMES[q.type] || q.type}</span>
        ${e.again ? '<span class="tag again">↻ again</span>' : ""}</div>
      ${promptHtml(q.prompt)}<div class="popts">${opts}</div>${feed}`;
  }

  function renderDone() {
    const r = st.round, ids = Object.keys(r.first);
    const right = ids.filter(id => r.first[id]).length;
    const missed = ids.filter(id => !r.first[id]);
    const pct = ids.length ? Math.round(100 * right / ids.length) : 0;
    const bars = sections.filter(s => ids.some(id => byId[id].section === s)).map(s => {
      const qs = ids.filter(id => byId[id].section === s), ok = qs.filter(id => r.first[id]).length;
      const p = ok / qs.length, cls = p >= .8 ? "" : p >= .5 ? "mid" : "low";
      return `<div class="bar"><span>${esc(SECTION_NAMES[s] || s)}</span><div class="track"><div class="fill ${cls}" style="width:${p * 100}%"></div></div><span class="n">${ok}/${qs.length}</span></div>`;
    }).join("");
    $("pFill").style.width = "100%";
    $("pDone").innerHTML = `<div class="eyebrow">Round complete</div>
      <div class="score"><div class="big">${right}<small> / ${ids.length}</small></div>
      <div><b>${pct}%</b> right on the first try<br><span style="color:var(--muted)">Every missed question was repeated until you got it.</span></div></div>
      <div class="bars">${bars}</div>
      ${missed.length ? `<div class="pick-label" style="margin-top:18px">Missed on the first try</div><ul class="missed">${missed.map(id =>
        `<li><b>${esc(id)}</b> — ${prose(byId[id].prompt.split("\n")[0])}</li>`).join("")}</ul>` : ""}
      <div class="row" style="margin-top:20px">
        ${missed.length ? `<button class="primary" id="pRedoMissed">Practice the ${missed.length} I missed</button>` : ""}
        <button id="pAgain" class="${missed.length ? "" : "primary"}">New round, same filters</button>
        <button id="pHome">Home</button></div>`;
  }

  function render() {
    const onP = App.view === "practice" && st.round;
    $("practiceView").classList.toggle("hidden", !onP);
    $("pStat").classList.toggle("hidden", !onP);
    if (App.view === "home") renderHome();
    if (!onP) return;
    const r = st.round, finished = r.pos >= r.queue.length;
    const ids = Object.keys(r.first), right = ids.filter(id => r.first[id]).length;
    $("pStat").textContent = finished ? "Round done" : `${right}/${ids.length} first try · ${r.queue.length - r.pos} left`;
    $("pCard").classList.toggle("hidden", finished);
    $("pDone").classList.toggle("hidden", !finished);
    finished ? renderDone() : renderQuestion();
  }

  // ---------- events ----------
  $("secChips").addEventListener("click", e => {
    const b = e.target.closest("[data-sec]"); if (!b) return;
    const s = b.dataset.sec, a = st.prefs.secs;
    st.prefs.secs = a.includes(s) ? a.filter(x => x !== s) : [...a, s];
    save(); renderHome();
  });
  $("typeChips").addEventListener("click", e => {
    const b = e.target.closest("[data-type]"); if (!b) return;
    const t = b.dataset.type, a = st.prefs.types;
    st.prefs.types = a.includes(t) ? a.filter(x => x !== t) : [...a, t];
    save(); renderHome();
  });
  $("optMissed").onchange = e => { st.prefs.missed = e.target.checked; save(); renderHome(); };
  $("optShuffle").onchange = e => { st.prefs.shuffle = e.target.checked; save(); };
  $("pStartBtn").onclick = () => {
    const r = st.round;
    if (r && r.pos < r.queue.length && r.pos > 0 && !confirm("Drop the round in progress and start a new one?")) return;
    startRound(pool().map(q => q.id));
  };
  $("pResumeBtn").onclick = () => App.go("practice");
  $("pResetBtn").onclick = () => {
    if (!confirm("Forget all your practice history?")) return;
    st.hist = {}; st.round = null; save(); renderHome();
  };
  $("pCard").addEventListener("click", e => {
    const b = e.target.closest("[data-opt]");
    if (b) return answer(+b.dataset.opt);
    if (e.target.closest("#pNext")) next();
  });
  $("pDone").addEventListener("click", e => {
    const r = st.round;
    if (e.target.closest("#pRedoMissed")) startRound(Object.keys(r.first).filter(id => !r.first[id]));
    else if (e.target.closest("#pAgain")) startRound(pool().map(q => q.id));
    else if (e.target.closest("#pHome")) App.go("home");
  });
  document.addEventListener("keydown", e => {
    if (App.view !== "practice" || !st.round || e.ctrlKey || e.metaKey || e.altKey) return;
    const r = st.round;
    if (r.pos >= r.queue.length) return;
    const k = e.key.toUpperCase();
    if (r.chosen === null) {
      const i = "1234".includes(k) ? +k - 1 : LETTERS.indexOf(k);
      if (k.length === 1 && i >= 0) { e.preventDefault(); answer(i); }
    } else if (e.key === "Enter" || e.key === "ArrowRight") {
      e.preventDefault(); next();
    }
  });

  App.renders.push(render);
})();
