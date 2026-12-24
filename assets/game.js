/* Team Race: a teacher-led classroom game built from a lesson's Math Quest questions.
   Teams answer on mini whiteboards; the teacher reveals the answer, ticks the teams that were right,
   and their rockets race to the finish. Open with ?l=<lesson key>, e.g. ?l=g3/2-1 */
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const COLORS = ["#e63946", "#1d7fd8", "#e0a400", "#12a150"];
  const ROCKETS = ["🚀", "🛸", "🏎️", "🐎"];
  const app = $("app");
  const key = new URLSearchParams(location.search).get("l");
  let L, S;

  $("soundBtn").textContent = Sound.muted ? "🔇" : "🔊";
  $("soundBtn").onclick = () => { $("soundBtn").textContent = Sound.toggle() ? "🔇" : "🔊"; };
  $("fsBtn").onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); };

  loadLesson(key).then((lesson) => {
    L = lesson;
    applyTheme(document.body, L.theme);
    document.title = `Team Race · Lesson ${L.num} · Math Quest`;
    $("gTitle").innerHTML = `🚀 TEAM RACE · GRADE ${L.grade}<b>Lesson ${esc(L.num)}: ${esc(L.title)}</b>`;
    setup();
  }).catch(() => { app.innerHTML = `<div class="stage"><h2>Lesson not found</h2><p>Open the game from a lesson page on the Math Department platform.</p></div>`; });

  function setup() {
    let teams = 2, rounds = 10, secs = 30;
    const names = ["Team Red", "Team Blue", "Team Gold", "Team Green"];
    $("lanes").innerHTML = "";
    const draw = () => {
      app.innerHTML = `<div class="stage setup">
        <div><h2>${L.icon || "🚀"} Get ready to race!</h2>
          <div class="field">Number of teams<div class="seg" id="tSeg">${[2, 3, 4].map((n) => `<button data-n="${n}" aria-pressed="${n === teams}">${n} teams</button>`).join("")}</div></div>
          ${names.slice(0, teams).map((n, i) => `<label class="field"><span style="color:${COLORS[i]}">${ROCKETS[i]} Team ${i + 1} name</span><input data-i="${i}" value="${esc(n)}" maxlength="18"></label>`).join("")}
          <div class="field">Questions<div class="seg" id="rSeg">${[5, 10, 15].map((n) => `<button data-n="${n}" aria-pressed="${n === rounds}">${n}</button>`).join("")}</div></div>
          <div class="field">Thinking time<div class="seg" id="sSeg">${[20, 30, 45, 0].map((n) => `<button data-n="${n}" aria-pressed="${n === secs}">${n ? n + " s" : "No timer"}</button>`).join("")}</div></div>
          <div class="row"><button class="btn primary" id="go" style="font-size:22px">▶ Start the race</button></div>
        </div>
        <div><h3 style="margin-top:6px">How to play</h3><ol class="how">
          <li>Split the class into teams. Each team needs a mini whiteboard.</li>
          <li>Read the question together. Teams agree and write A, B, C or D.</li>
          <li>When time is up, everyone holds up their board.</li>
          <li>Click <b>Reveal</b>, then tick every team that was right.</li>
          <li>Right answers move the rocket forward. Most points wins!</li></ol>
          <p class="meta" style="font-weight:700">${L.questions.length} questions in this lesson · textbook ${esc(L.pages || "")}</p></div></div>`;
      app.querySelectorAll("#tSeg button").forEach((b) => b.onclick = () => { save(); teams = +b.dataset.n; draw(); });
      app.querySelectorAll("#rSeg button").forEach((b) => b.onclick = () => { save(); rounds = +b.dataset.n; draw(); });
      app.querySelectorAll("#sSeg button").forEach((b) => b.onclick = () => { save(); secs = +b.dataset.n; draw(); });
      $("go").onclick = () => {
        save(); Sound.play("click");
        const qs = shuffleWith(L.questions, Math.random).slice(0, Math.min(rounds, L.questions.length));
        S = { teams: names.slice(0, teams).map((n, i) => ({ name: n.trim() || `Team ${i + 1}`, pts: 0, i })), qs, at: 0, secs };
        round();
      };
    };
    const save = () => app.querySelectorAll("input[data-i]").forEach((inp) => { names[+inp.dataset.i] = inp.value; });
    draw();
  }

  function lanes() {
    const n = S.qs.length;
    $("lanes").innerHTML = S.teams.map((t) => `<div class="lane"><div class="nm" style="color:${COLORS[t.i]}">${ROCKETS[t.i]} ${esc(t.name)}</div>
      <div class="road"><span class="rk" style="left:calc(${(t.pts / n) * 100}% * .86)">${ROCKETS[t.i]}</span></div><div class="pts">${t.pts}</div></div>`).join("");
  }

  let tick = null;
  function round() {
    clearInterval(tick); lanes();
    const q = S.qs[S.at];
    const opts = shuffleWith(q.c.map((c, i) => ({ c, right: i === 0 })), Math.random);
    app.innerHTML = `<div class="stage">
      <div class="qhead2"><span>Question ${S.at + 1} of ${S.qs.length}${q.p ? ` · p. ${q.p}` : ""}</span><span class="timer" id="tm">${S.secs || "∞"}</span></div>
      <div class="gq">${q.q}</div>
      <div class="opts">${opts.map((o, i) => `<div class="opt" data-right="${o.right}"><span class="ltr">${"ABCD"[i]}</span><span>${o.c}</span></div>`).join("")}</div>
      <div id="after"></div>
      <div class="row" id="ctl"><button class="btn dark" id="rev" style="font-size:20px">👀 Reveal answer</button></div></div>`;
    let left = S.secs;
    if (S.secs) tick = setInterval(() => {
      left--; const tm = $("tm"); if (!tm) return clearInterval(tick);
      tm.textContent = Math.max(left, 0); tm.classList.toggle("low", left <= 5);
      if (left <= 5 && left > 0) Sound.play("click");
      if (left <= 0) { clearInterval(tick); Sound.play("bad"); tm.textContent = "Time!"; }
    }, 1000);
    $("rev").onclick = () => reveal(q);
  }

  function reveal(q) {
    clearInterval(tick); Sound.play("good");
    app.querySelectorAll(".opt").forEach((o) => o.classList.add(o.dataset.right === "true" ? "win" : "dim"));
    const right = new Set();
    $("after").innerHTML = (q.e ? `<div class="why">✅ ${q.e}</div>` : "") +
      `<div class="who">Which teams got it right? ${S.teams.map((t) => `<button class="tchip" data-i="${t.i}" aria-pressed="false" style="border-color:${COLORS[t.i]}">${ROCKETS[t.i]} ${esc(t.name)}</button>`).join("")}</div>`;
    app.querySelectorAll(".tchip").forEach((b) => b.onclick = () => {
      const i = +b.dataset.i; right.has(i) ? right.delete(i) : right.add(i);
      b.setAttribute("aria-pressed", right.has(i)); Sound.play("click");
    });
    const last = S.at === S.qs.length - 1;
    $("ctl").innerHTML = `<button class="btn primary" id="nx" style="font-size:20px">${last ? "🏆 Award points and finish" : "➡ Award points and next question"}</button>`;
    $("nx").onclick = () => {
      S.teams.forEach((t) => { if (right.has(t.i)) t.pts++; });
      if (right.size) Sound.play("good");
      lanes();
      setTimeout(() => { if (last) finish(); else { S.at++; round(); } }, right.size ? 900 : 100);
    };
  }

  function finish() {
    lanes();
    const ranked = S.teams.slice().sort((a, b) => b.pts - a.pts);
    const top = ranked[0].pts, winners = ranked.filter((t) => t.pts === top);
    const order = ranked.length >= 3 ? [ranked[1], ranked[0], ranked[2]] : ranked.length === 2 ? [ranked[1], ranked[0]] : ranked;
    const h = { 0: 200, 1: 150, 2: 110, 3: 80 };
    Sound.play("win"); setTimeout(confetti, 300);
    app.innerHTML = `<div class="stage" style="text-align:center">
      <h2 style="font-size:34px;margin:4px 0">${winners.length > 1 ? "🤝 It's a tie!" : `🏆 ${esc(winners[0].name)} wins!`}</h2>
      <div class="podium">${order.map((t) => { const r = ranked.indexOf(t); return `<div class="pod"><div style="font-size:42px">${ROCKETS[t.i]}</div><div>${esc(t.name)}</div><div class="blk" style="height:${h[r]}px;background:${COLORS[t.i]}">${["🥇", "🥈", "🥉", "4"][r]}</div><div style="font-size:22px">${t.pts} point${t.pts === 1 ? "" : "s"}</div></div>`; }).join("")}</div>
      ${ranked.length > 3 ? `<p class="msg">4th: ${esc(ranked[3].name)} with ${ranked[3].pts}</p>` : ""}
      <div class="row" style="justify-content:center"><button class="btn primary" id="again">🔁 Play again</button><button class="btn" id="new">⚙️ New teams</button></div></div>`;
    $("again").onclick = () => { S.teams.forEach((t) => (t.pts = 0)); S.qs = shuffleWith(L.questions, Math.random).slice(0, S.qs.length); S.at = 0; round(); };
    $("new").onclick = setup;
  }
})();
