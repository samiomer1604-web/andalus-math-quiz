/* Quiz engine — reads the lesson id from <body data-lesson="3-1"> */
(function () {
  const id = document.body.dataset.lesson;
  const L = LESSONS[id];
  applyTheme(document.documentElement, L.theme);
  document.title = `Lesson ${L.num}: ${L.title} · Grade ${L.grade || 6} Math Quest`;

  const $ = (s) => document.querySelector(s);
  const app = $("#app");
  const LETTERS = ["A", "B", "C", "D"];
  const PRAISE = ["Brilliant! 🎉", "Math wizard! 🧙", "Nailed it! 💪", "Superstar! ⭐", "Exactly right! ✅", "On fire! 🔥", "Awesome work! 🚀"];
  const OOPS = ["Not quite 🤔", "Close one! 💭", "Keep going! 💪", "Learn & level up 📈"];
  const MASCOT = ["You've got this!", "Read carefully…", "Think step by step.", "Check your operations!", "Use a hint if you need it."];

  let state;

  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[(Math.random() * a.length) | 0];
  const strip = (h) => { const d = document.createElement("div"); d.innerHTML = h; return d.textContent; };

  /* ---------- INTRO ---------- */
  function renderIntro() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem("mq-student") || "{}"); } catch (e) {}
    let best = null;
    try { best = JSON.parse(localStorage.getItem("mq-best-" + id) || "null"); } catch (e) {}
    app.innerHTML = `
      <div class="card intro screen active">
        <div class="banner">
          <span class="pill" style="background:rgba(255,255,255,.2);color:#fff;border-color:rgba(255,255,255,.6)">LESSON ${L.num} · 📖 ${L.pages}</span>
          <div class="big-icon">${L.icon}</div>
          <h1>${L.title}</h1>
          <p>🎯 ${L.goal}</p>
        </div>
        <div class="content">
          <div class="rules">
            <div class="rule"><b>15</b><span>multiple-choice questions</span></div>
            <div class="rule"><b>+10</b><span>points per correct answer (+5 if you use a ${L.questions[0].m ? "mini-lesson" : "hint"})</span></div>
            <div class="rule"><b>⭐⭐⭐</b><span>score 90% or more for 3 stars</span></div>
          </div>
          <label class="field" for="sname">What's your name? <small style="font-weight:600;opacity:.7">(full name and class: your score goes to your teacher)</small></label>
          <div class="name-row">
            <input id="sname" placeholder="Type your name" maxlength="30" value="${(saved.name || "").replace(/"/g, "&quot;")}">
            <select id="sclass" aria-label="Class">
              <option value="">Class</option>
              ${({ 3: ["3.1", "3.2", "3.3", "3.4"], 4: ["4.1", "4.2", "4.3", "4.4", "4.5"], 5: ["5.1", "5.2", "5.3", "5.4", "5.5", "5.6", "5.7"] }[L.grade] || ["6.1", "6.2", "6.3", "6.4", "6.5"]).map((c) => `<option ${saved.cls === c ? "selected" : ""}>${c}</option>`).join("")}
            </select>
          </div>
          <div class="start-row">
            <button class="btn primary" id="startBtn">🚀 Start the quiz</button>
            ${best ? `<span class="pill">🏆 Your best: ${best.pct}% · ${"⭐".repeat(best.stars) || "—"}</span>` : ""}
          </div>
        </div>
      </div>`;
    const go = () => {
      const name = $("#sname").value.trim();
      const cls = $("#sclass").value;
      try { localStorage.setItem("mq-student", JSON.stringify({ name, cls })); } catch (e) {}
      start(name, cls);
    };
    $("#startBtn").onclick = go;
    $("#sname").addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
  }

  /* ---------- QUIZ ---------- */
  function start(name, cls) {
    state = {
      name, cls, i: 0, score: 0, streak: 0, bestStreak: 0, hints: 0, t0: Date.now(),
      qs: L.questions.map((q, k) => {
        const order = shuffle(q.c.map((_, i) => i));
        return { ...q, k, order, answer: order.indexOf(0), picked: null, hinted: false };
      })
    };
    Sound.play("click");
    renderQuestion();
  }

  function hud() {
    const dots = state.qs.map((q, k) => `<i class="${k === state.i ? "cur" : q.picked == null ? "" : q.picked === q.answer ? "ok" : "no"}"></i>`).join("");
    return `
      <div class="hud">
        <div class="qcount">Q${state.i + 1}<small> / ${state.qs.length}</small></div>
        <div class="track" aria-hidden="true">${dots}</div>
        <div class="scorebox">
          <div class="chip streak" title="Streak">🔥 <span id="streakV">${state.streak}</span></div>
          <div class="chip" title="Points">⭐ <span id="scoreV">${state.score}</span></div>
        </div>
      </div>`;
  }

  function renderQuestion() {
    const q = state.qs[state.i];
    app.innerHTML = `
      <div class="screen active">
        ${hud()}
        <div class="card qcard">
          <div class="qhead">
            <span class="qnum">Question ${state.i + 1}</span>
            ${q.p ? `<span class="page-tag">📖 p. ${q.p}</span>` : `<span class="page-tag">📖 ${L.pages}</span>`}
          </div>
          <div class="qtext">${q.q}</div>
          <div class="answers">
            ${q.order.map((o, k) => `<button class="ans" data-k="${k}"><span class="letter">${LETTERS[k]}</span><span>${q.c[o]}</span><span class="mark"></span></button>`).join("")}
          </div>
          ${q.m ? miniLesson(q.m) : `<div class="hint" id="hint">💡 <b>Hint:</b> ${q.h}</div>`}
          <div class="feedback" id="fb"></div>
          <div class="qtools" id="tools">
            <div class="mascot"><span class="face">🦉</span> ${pick(MASCOT)}</div>
            <button class="btn small" id="hintBtn">${q.m ? "📘 Mini-lesson" : "💡 Show hint"} <span style="opacity:.6;font-weight:700">(−5)</span></button>
          </div>
          <div class="next-row" id="nextRow" style="display:none">
            <button class="btn primary" id="nextBtn">${state.i === state.qs.length - 1 ? "🏁 See my results" : "Next question →"}</button>
          </div>
        </div>
      </div>`;
    app.querySelectorAll(".ans").forEach((b) => (b.onclick = () => choose(+b.dataset.k)));
    $("#hintBtn").onclick = () => {
      q.hinted = true; state.hints++;
      $("#hint").classList.add("show");
      $("#hintBtn").disabled = true; $("#hintBtn").style.opacity = ".5";
      Sound.play("click");
    };
    $("#nextBtn").onclick = next;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function miniLesson(m) {
    return `<div class="hint mini" id="hint">
      <div class="mini-head"><span class="mini-tag">📘 MINI-LESSON</span><b>${m.t}</b></div>
      <p class="mini-idea">💡 ${m.idea}</p>
      <div class="mini-ex">
        <div class="mini-ex-q"><span class="mini-lbl">Example</span> ${m.ex}</div>
        <ol class="mini-steps">${m.s.map((st) => `<li>${st}</li>`).join("")}</ol>
        ${m.a ? `<div class="mini-ans">✅ ${m.a}</div>` : ""}
      </div>
      <div class="mini-foot">Now use the same steps on your question! 🦉</div>
    </div>`;
  }

  function choose(k) {
    const q = state.qs[state.i];
    if (q.picked != null) return;
    q.picked = k;
    const right = k === q.answer;
    const btns = app.querySelectorAll(".ans");
    btns.forEach((b, j) => {
      b.disabled = true;
      if (j === q.answer) { b.classList.add("correct"); b.querySelector(".mark").textContent = "✔"; }
      else if (j === k) { b.classList.add("wrong"); b.querySelector(".mark").textContent = "✘"; }
      else b.classList.add("dim");
    });
    let pts = 0;
    if (right) {
      pts = q.hinted ? 5 : 10;
      state.score += pts; state.streak++; state.bestStreak = Math.max(state.bestStreak, state.streak);
      Sound.play("good");
    } else {
      state.streak = 0;
      Sound.play("bad");
    }
    q.pts = pts;
    const fb = $("#fb");
    fb.className = "feedback show " + (right ? "good" : "bad");
    fb.innerHTML = `
      <div class="fb-top">${right ? pick(PRAISE) : pick(OOPS)}<span class="pts">${right ? "+" + pts + " pts" : "+0 pts"}</span></div>
      <div class="fb-body">${right ? "" : `<b class="lbl">Correct answer:</b> ${q.c[0]}<br>`}<b class="lbl">Why?</b> ${q.e}</div>`;
    $("#tools").style.display = "none";
    $("#nextRow").style.display = "flex";
    // refresh HUD numbers
    const sv = $("#scoreV"), st = $("#streakV");
    sv.textContent = state.score; st.textContent = state.streak;
    sv.classList.remove("bump"); st.classList.remove("bump"); void sv.offsetWidth;
    sv.classList.add("bump"); st.classList.add("bump");
    const dots = app.querySelectorAll(".track i");
    dots[state.i].className = right ? "ok" : "no";
    if (right && state.streak > 0 && state.streak % 5 === 0) confetti();
    $("#nextBtn").focus({ preventScroll: true });
  }

  function next() {
    Sound.play("click");
    if (state.i < state.qs.length - 1) { state.i++; renderQuestion(); }
    else renderResults();
  }

  /* ---------- RESULTS ---------- */
  function renderResults() {
    const n = state.qs.length;
    const correct = state.qs.filter((q) => q.picked === q.answer).length;
    const pct = Math.round((correct / n) * 100);
    const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
    const badge = pct === 100 ? "🏆 PERFECT SCORE" : pct >= 90 ? "🥇 Math Master" : pct >= 70 ? "🥈 Strong Thinker" : pct >= 50 ? "🥉 Getting There" : "📘 Keep Practising";
    const msg = pct >= 90 ? "Outstanding! You really understand this lesson." : pct >= 70 ? "Great job! Review the ones you missed to reach 3 stars." : pct >= 50 ? "Good effort! Read the explanations below and try again." : "Every mistake is a lesson. Review the explanations and have another go!";
    const secs = Math.round((Date.now() - state.t0) / 1000);
    const time = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
    try {
      const prev = JSON.parse(localStorage.getItem("mq-best-" + id) || "null");
      if (!prev || pct > prev.pct) localStorage.setItem("mq-best-" + id, JSON.stringify({ pct, stars }));
    } catch (e) {}
    /* send the score to the teacher's gradebook (matched privately to the class list; nothing is read back) */
    if (state.name && state.cls && L.subject !== "english" && !location.hostname.match(/^(localhost|127\.)/)) {
      try {
        fetch("https://math-department-platform.vercel.app/api/records", { method: "POST", keepalive: true, headers: { "Content-Type": "text/plain" },
          body: JSON.stringify({ action: "submit", grade: L.grade || 6, cls: state.cls, name: state.name, lesson: L.num, pct }) }).catch(() => {});
      } catch (e) {}
    }
    const date = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
    const C = 2 * Math.PI * 78;
    app.innerHTML = `
      <div class="card result screen active">
        <div class="head">
          <div style="font-weight:800;color:#c9d3ee">LESSON ${L.num} · ${L.title}</div>
          <div class="ring">
            <svg width="180" height="180" viewBox="0 0 180 180">
              <circle cx="90" cy="90" r="78" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="16"/>
              <circle id="arc" cx="90" cy="90" r="78" fill="none" stroke="url(#g)" stroke-width="16" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" style="transition:stroke-dashoffset 1.4s cubic-bezier(.2,.8,.2,1)"/>
              <defs><linearGradient id="g"><stop offset="0" stop-color="${L.theme.a}"/><stop offset="1" stop-color="${L.theme.b}"/></linearGradient></defs>
            </svg>
            <div class="val"><span id="pctV">0</span>%</div>
          </div>
          <div class="stars">${[1, 2, 3].map((s) => `<span class="${s <= stars ? "" : "off"}">⭐</span>`).join("")}</div>
          <div class="badge">${badge}</div>
          <h2>${state.name ? "Well done, " + escapeHtml(state.name) + "!" : "Quiz complete!"}</h2>
          <div class="sub">${msg}</div>
          <div class="sub" style="margin-top:10px;font-size:14px">${state.cls ? "Class " + state.cls + " · " : ""}${date}</div>
        </div>
        <div class="stats">
          <div class="stat"><b>${correct}/${n}</b><span>correct</span></div>
          <div class="stat"><b>${state.score}</b><span>points</span></div>
          <div class="stat"><b>${state.bestStreak}</b><span>best streak 🔥</span></div>
          <div class="stat"><b>${time}</b><span>time taken</span></div>
        </div>
        <div class="btns">
          <button class="btn primary" id="again">🔁 Try again</button>
          <a class="btn" href="${SITE_ROOT}?topic=${(L.grade || 6) + "-" + (L.topic || id.split("-")[0])}">🏠 All lessons</a>
          ${nextLesson() ? `<a class="btn dark" href="${lessonUrl(nextLesson())}">Next: Lesson ${LESSONS[nextLesson()].num} →</a>` : ""}
        </div>
        <div class="review">
          <h3>📝 Review your answers</h3>
          ${state.qs.map((q, k) => {
            const ok = q.picked === q.answer;
            return `<div class="rv ${ok ? "" : "no"}">
              <div class="q">${ok ? "✅" : "❌"} ${k + 1}. ${q.q}</div>
              <div class="a">${ok ? "" : `Your answer: <b>${q.c[q.order[q.picked]]}</b> · `}Correct: <b>${q.c[0]}</b><br>${q.e}</div>
            </div>`;
          }).join("")}
        </div>
      </div>`;
    requestAnimationFrame(() => setTimeout(() => {
      $("#arc").style.strokeDashoffset = C * (1 - pct / 100);
      let v = 0; const el = $("#pctV");
      const t = setInterval(() => { v = Math.min(pct, v + Math.max(1, Math.ceil(pct / 40))); el.textContent = v; if (v >= pct) clearInterval(t); }, 30);
    }, 100));
    if (pct >= 70) { Sound.play("win"); setTimeout(confetti, 500); }
    $("#again").onclick = () => start(state.name, state.cls);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function nextLesson() {
    const same = (k) => (LESSONS[k].grade || 6) === (L.grade || 6) && (LESSONS[k].subject || "math") === (L.subject || "math");
    const ord = (k) => { const [t, n] = String(LESSONS[k].num).split("-").map(Number); return (t || 0) * 100 + (n || 0); };
    const ids = Object.keys(LESSONS).filter(same).sort((a, b) => ord(a) - ord(b));
    return ids[ids.indexOf(id) + 1];
  }
  function escapeHtml(s) { return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

  // keyboard: 1–4 or A–D to answer, Enter for next
  document.addEventListener("keydown", (e) => {
    if (!state || e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
    if (e.key === "Enter" && e.target.tagName === "BUTTON") return; // the focused button handles Enter itself
    const q = state.qs[state.i];
    const k = "1234".indexOf(e.key) >= 0 ? "1234".indexOf(e.key) : "abcd".indexOf(e.key.toLowerCase());
    if (q && q.picked == null && k >= 0 && e.key.length === 1) choose(k);
    else if (e.key === "Enter" && q && q.picked != null && $("#nextBtn")) next();
  });

  // sound toggle
  const sb = $("#soundBtn");
  const setIcon = () => (sb.textContent = Sound.muted ? "🔇" : "🔊");
  setIcon();
  sb.onclick = () => { Sound.toggle(); setIcon(); };

  renderIntro();
})();
