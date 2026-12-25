/* Math Quest Game Arcade: seven classroom games built from a lesson's Math Quest questions.
   Open with ?l=<lesson key> (e.g. ?l=g3/2-1 or ?l=4-3) and optionally &g=<game id> to open one game directly. */
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const COLORS = ["#e63946", "#1d7fd8", "#e0a400", "#12a150"];
  const TEAM_ICONS = ["🦁", "🐬", "🦅", "🐢"];
  const app = $("app"), extra = $("lanes");
  const params = new URLSearchParams(location.search);
  const key = params.get("l");
  let L, tick = null;

  const GAMES = {
    race: { icon: "🚀", name: "Team Race", who: "2–4 teams", fit: "any lesson", text: "Teams answer on mini whiteboards. Every right answer moves their rocket towards the finish line." },
    tug: { icon: "🪢", name: "Tug of War", who: "2 teams", fit: "comparing, ordering, integers and inequalities", text: "Two teams pull the rope. A right answer pulls it one step their way; pull it over the line to win." },
    board: { icon: "🏆", name: "Quiz Show Board", who: "2–4 teams", fit: "expressions, equations and multi-step problems", text: "Teams take turns choosing a tile worth 100, 200 or 300 points. Watch out for the hidden ⭐ double tile and steal points when another team misses." },
    ttt: { icon: "⭕", name: "Tic-Tac-Toe Battle", who: "2 teams", fit: "shapes, area, grids and the coordinate plane", text: "Each square hides a question. Answer it right to claim the square. Three in a row wins!" },
    balloons: { icon: "🎈", name: "Balloon Pop", who: "whole class or one student at the board", fit: "fractions, facts and quick recall", text: "Answers float up in balloons. Pop the right balloon before it flies away. Three lives, and the balloons get faster!" },
    treasure: { icon: "💰", name: "Treasure Chests", who: "2–4 teams", fit: "money, decimals, percent and measurement", text: "A right answer lets the team open a treasure chest: points, double, swap… or a pirate's skull!" },
    climb: { icon: "🏔️", name: "Summit Climb", who: "whole class", fit: "data, statistics and review lessons", text: "The class climbs a 10-step mountain together. Use lifelines (50:50, hint, skip) wisely; a wrong answer slides you back to the last camp." },
  };
  const ORDER = ["race", "tug", "board", "ttt", "balloons", "treasure", "climb"];

  /* the game that best suits the lesson's content */
  function recommend(L) {
    const t = (L.title + " " + (L.short || "")).toLowerCase();
    const rules = [
      [/compar|order|integer|opposite|absolute|inequal|greater|round/, "tug"],
      [/area|perimeter|polygon|shape|quadrilateral|triangle|angle|coordinate|plane|net|surface|volume|array|symmetr|geometr|line/, "ttt"],
      [/equation|expression|variable|propert|pattern|two-step|multi-step/, "board"],
      [/money|decimal|percent|tenth|hundredth|unit|measure|mass|liquid|capacity|conver|time|rate/, "treasure"],
      [/data|statistic|mean|median|box plot|histogram|graph|plot|distribution|variab/, "climb"],
      [/fraction|mixed|multipl|divi|facts?|ratio|exponent|factor|place value|add|subtract/, "balloons"],
    ];
    for (const [re, g] of rules) if (re.test(t)) return g;
    return ORDER[[...L.num].reduce((a, c) => a + c.charCodeAt(0), 0) % ORDER.length];
  }

  $("soundBtn").textContent = Sound.muted ? "🔇" : "🔊";
  $("soundBtn").onclick = () => { $("soundBtn").textContent = Sound.toggle() ? "🔇" : "🔊"; };
  $("fsBtn").onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); };

  loadLesson(key).then((lesson) => {
    L = lesson;
    applyTheme(document.body, L.theme);
    L.rec = recommend(L);
    const g = params.get("g");
    if (GAMES[g]) start(g); else menu();
  }).catch(() => { app.innerHTML = `<div class="stage"><h2>Lesson not found</h2><p>Open the game from a lesson page on the Math Department platform.</p></div>`; });

  function title(g) {
    const G = GAMES[g];
    document.title = `${G ? G.name : "Game Arcade"} · Lesson ${L.num} · Math Quest`;
    $("gTitle").innerHTML = `${G ? G.icon + " " + G.name.toUpperCase() : "🎮 GAME ARCADE"} · GRADE ${L.grade}<b>Lesson ${esc(L.num)}: ${esc(L.title)}</b>`;
  }
  function setG(g) { const u = new URL(location.href); if (g) u.searchParams.set("g", g); else u.searchParams.delete("g"); history.replaceState(null, "", u); }

  /* ---------- arcade menu ---------- */
  function menu() {
    clearInterval(tick); extra.innerHTML = ""; title(null); setG(null);
    const list = [L.rec, ...ORDER.filter((g) => g !== L.rec)];
    app.innerHTML = `<div class="stage">
      <h2 style="margin:0 0 4px;font-size:30px">${L.icon || "🎮"} Choose a game</h2>
      <p class="meta" style="font-weight:700;margin:0 0 14px">${L.questions.length} questions from this lesson · textbook ${esc(L.pages || "")}</p>
      <div class="arcade">${list.map((g) => { const G = GAMES[g]; return `<button class="gcard${g === L.rec ? " rec" : ""}" data-g="${g}">
        ${g === L.rec ? `<span class="recb">⭐ Best for this lesson</span>` : ""}
        <span class="gi">${G.icon}</span><span class="gn">${G.name}</span><span class="gw">👥 ${G.who}</span><span class="gt">${G.text}</span>
        <span class="gf">Great for ${G.fit}</span></button>`; }).join("")}</div></div>`;
    app.querySelectorAll(".gcard").forEach((b) => b.onclick = () => { Sound.play("click"); start(b.dataset.g); });
  }

  function start(g) { setG(g); title(g); extra.innerHTML = ""; ({ race, tug, board, ttt, balloons, treasure, climb })[g](); }
  const back = `<button class="btn" id="toMenu">🎮 Other games</button>`;
  const wireBack = () => { const b = $("toMenu"); if (b) b.onclick = menu; };

  /* ---------- shared pieces ---------- */
  const pick = (n) => shuffleWith(L.questions, Math.random).slice(0, Math.min(n, L.questions.length));
  const optsOf = (q) => shuffleWith(q.c.map((c, i) => ({ c, right: i === 0 })), Math.random);
  function teamSetup({ min, max, icon, extraHtml = "", how, go, defaults = {} }) {
    let teams = Math.max(min, Math.min(max, defaults.teams || 2)), secs = 30;
    const names = ["Team Red", "Team Blue", "Team Gold", "Team Green"];
    const draw = () => {
      app.innerHTML = `<div class="stage setup"><div>
        <h2>${icon} Get ready!</h2>
        ${max > min ? `<div class="field">Number of teams<div class="seg" id="tSeg">${Array.from({ length: max - min + 1 }, (_, i) => min + i).map((n) => `<button data-n="${n}" aria-pressed="${n === teams}">${n} teams</button>`).join("")}</div></div>` : ""}
        ${names.slice(0, teams).map((n, i) => `<label class="field"><span style="color:${COLORS[i]}">${TEAM_ICONS[i]} Team ${i + 1} name</span><input data-i="${i}" value="${esc(n)}" maxlength="18"></label>`).join("")}
        ${extraHtml}
        <div class="field">Thinking time<div class="seg" id="sSeg">${[20, 30, 45, 0].map((n) => `<button data-n="${n}" aria-pressed="${n === secs}">${n ? n + " s" : "No timer"}</button>`).join("")}</div></div>
        <div class="row"><button class="btn primary" id="go" style="font-size:22px">▶ Start</button>${back}</div></div>
        <div><h3 style="margin-top:6px">How to play</h3><ol class="how">${how.map((h) => `<li>${h}</li>`).join("")}</ol></div></div>`;
      wireBack();
      const save = () => app.querySelectorAll("input[data-i]").forEach((inp) => { names[+inp.dataset.i] = inp.value; });
      app.querySelectorAll("#tSeg button").forEach((b) => b.onclick = () => { save(); teams = +b.dataset.n; draw(); });
      app.querySelectorAll("#sSeg button").forEach((b) => b.onclick = () => { save(); secs = +b.dataset.n; draw(); });
      app.querySelectorAll(".seg[data-opt] button").forEach((b) => b.onclick = () => { save(); b.parentNode.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b)); });
      $("go").onclick = () => {
        save(); Sound.play("click");
        const opt = {}; app.querySelectorAll(".seg[data-opt]").forEach((s) => { const on = s.querySelector('[aria-pressed="true"]'); opt[s.dataset.opt] = on ? +on.dataset.n : 0; });
        go(names.slice(0, teams).map((n, i) => ({ name: n.trim() || `Team ${i + 1}`, pts: 0, i })), secs, opt);
      };
    };
    draw();
  }
  const segOpt = (id, label, vals, on, fmt = (n) => n) => `<div class="field">${label}<div class="seg" data-opt="${id}">${vals.map((n) => `<button data-n="${n}" aria-pressed="${n === on}">${fmt(n)}</button>`).join("")}</div></div>`;
  function timer(secs) {
    clearInterval(tick); if (!secs) return;
    let left = secs;
    tick = setInterval(() => {
      left--; const tm = $("tm"); if (!tm) return clearInterval(tick);
      tm.textContent = Math.max(left, 0); tm.classList.toggle("low", left <= 5);
      if (left <= 5 && left > 0) Sound.play("click");
      if (left <= 0) { clearInterval(tick); Sound.play("bad"); tm.textContent = "Time!"; }
    }, 1000);
  }
  /* question card for whiteboard games: shows the question, reveal button, then onReveal(container) */
  function askCard(q, label, secs, onReveal, headExtra = "") {
    const opts = optsOf(q);
    app.innerHTML = `<div class="stage">
      <div class="qhead2"><span>${label}${q.p ? ` · p. ${q.p}` : ""}</span>${headExtra}<span class="timer" id="tm">${secs || "∞"}</span></div>
      <div class="gq">${q.q}</div>
      <div class="opts">${opts.map((o, i) => `<div class="opt" data-right="${o.right}"><span class="ltr">${"ABCD"[i]}</span><span>${o.c}</span></div>`).join("")}</div>
      <div id="after"></div><div class="row" id="ctl"><button class="btn dark" id="rev" style="font-size:20px">👀 Reveal answer</button></div></div>`;
    timer(secs);
    $("rev").onclick = () => {
      clearInterval(tick); Sound.play("good");
      app.querySelectorAll(".opt").forEach((o) => o.classList.add(o.dataset.right === "true" ? "win" : "dim"));
      $("after").innerHTML = q.e ? `<div class="why">✅ ${q.e}</div>` : "";
      onReveal($("after"), $("ctl"));
    };
  }
  function chips(teams, holder, label = "Which teams got it right?") {
    const right = new Set();
    holder.insertAdjacentHTML("beforeend", `<div class="who">${label} ${teams.map((t) => `<button class="tchip" data-i="${t.i}" aria-pressed="false" style="border-color:${COLORS[t.i]}">${TEAM_ICONS[t.i]} ${esc(t.name)}</button>`).join("")}</div>`);
    holder.querySelectorAll(".tchip").forEach((b) => b.onclick = () => { const i = +b.dataset.i; right.has(i) ? right.delete(i) : right.add(i); b.setAttribute("aria-pressed", right.has(i)); Sound.play("click"); });
    return right;
  }
  function podium(teams, unit = "points") {
    clearInterval(tick);
    const ranked = teams.slice().sort((a, b) => b.pts - a.pts);
    const top = ranked[0].pts, winners = ranked.filter((t) => t.pts === top);
    const order = ranked.length >= 3 ? [ranked[1], ranked[0], ranked[2]] : ranked.length === 2 ? [ranked[1], ranked[0]] : ranked;
    const h = [200, 150, 110, 80];
    Sound.play("win"); setTimeout(confetti, 300);
    return `<h2 style="font-size:34px;margin:4px 0">${winners.length > 1 ? "🤝 It's a tie!" : `🏆 ${esc(winners[0].name)} wins!`}</h2>
      <div class="podium">${order.map((t) => { const r = ranked.indexOf(t); return `<div class="pod"><div style="font-size:42px">${TEAM_ICONS[t.i]}</div><div>${esc(t.name)}</div><div class="blk" style="height:${h[r]}px;background:${COLORS[t.i]}">${t.pts}</div></div>`; }).join("")}</div>
      ${ranked.length > 3 ? `<p class="msg">4th: ${esc(ranked[3].name)} with ${ranked[3].pts} ${unit}</p>` : ""}`;
  }
  function endScreen(html, again) {
    app.innerHTML = `<div class="stage" style="text-align:center">${html}<div class="row" style="justify-content:center"><button class="btn primary" id="again">🔁 Play again</button>${back}</div></div>`;
    $("again").onclick = again; wireBack();
  }
  const scoreBar = (teams, unit = "") => `<div class="scorebar">${teams.map((t) => `<div class="sb" style="border-color:${COLORS[t.i]}"><span>${TEAM_ICONS[t.i]} ${esc(t.name)}</span><b>${t.pts}${unit}</b></div>`).join("")}</div>`;

  /* ---------- 🚀 Team Race ---------- */
  function race() {
    teamSetup({ min: 2, max: 4, icon: "🚀", extraHtml: segOpt("n", "Questions", [5, 10, 15], 10),
      how: ["Split the class into teams. Each team needs a mini whiteboard.", "Read the question together. Teams agree and write A, B, C or D.", "When time is up, everyone holds up their board.", "Click <b>Reveal</b>, then tick every team that was right.", "Right answers move the rocket forward. Most points wins!"],
      go: (teams, secs, opt) => { const S = { teams, qs: pick(opt.n || 10), at: 0 }; round(S, secs); } });
    const lanes = (S) => { extra.innerHTML = S.teams.map((t) => `<div class="lane"><div class="nm" style="color:${COLORS[t.i]}">${TEAM_ICONS[t.i]} ${esc(t.name)}</div><div class="road"><span class="rk" style="left:calc(${(t.pts / S.qs.length) * 100}% * .86)">🚀</span></div><div class="pts">${t.pts}</div></div>`).join(""); };
    function round(S, secs) {
      lanes(S);
      askCard(S.qs[S.at], `Question ${S.at + 1} of ${S.qs.length}`, secs, (after, ctl) => {
        const right = chips(S.teams, after);
        const last = S.at === S.qs.length - 1;
        ctl.innerHTML = `<button class="btn primary" id="nx" style="font-size:20px">${last ? "🏆 Award points and finish" : "➡ Award points and next question"}</button>`;
        $("nx").onclick = () => { S.teams.forEach((t) => { if (right.has(t.i)) t.pts++; }); if (right.size) Sound.play("good"); lanes(S);
          setTimeout(() => { if (last) { lanes(S); endScreen(podium(S.teams), () => { S.teams.forEach((t) => (t.pts = 0)); S.qs = pick(S.qs.length); S.at = 0; round(S, secs); }); } else { S.at++; round(S, secs); } }, right.size ? 900 : 100); };
      });
    }
  }

  /* ---------- 🪢 Tug of War ---------- */
  function tug() {
    teamSetup({ min: 2, max: 2, icon: "🪢", extraHtml: segOpt("w", "Steps to win", [3, 4, 5], 4),
      how: ["Two teams, each with a mini whiteboard.", "Both teams answer every question.", "Tick the teams that were right. If only one team is right, the rope moves one step towards them.", "If both are right, the team that showed their board first gets the pull.", "Pull the flag over your line to win. If the questions run out, the side the flag is on wins."],
      go: (teams, secs, opt) => { const S = { teams, pos: 0, win: opt.w || 4, qs: pick(15), at: 0 }; round(S, secs); } });
    const rope = (S, jolt) => {
      const pct = 50 + (S.pos / S.win) * 40;
      extra.innerHTML = `<div class="tug">
        <div class="tside" style="color:${COLORS[0]}">${TEAM_ICONS[0]}<b>${esc(S.teams[0].name)}</b></div>
        <div class="tfield"><div class="tline" style="left:10%"></div><div class="tline" style="left:90%"></div><div class="tmid"></div>
          <div class="trope${jolt ? " jolt" : ""}" style="left:${pct - 50}%"><span class="tpull l">🧍🧍🧍</span><span class="tflag">🚩</span><span class="tpull r">🧍🧍🧍</span></div></div>
        <div class="tside" style="color:${COLORS[1]}">${TEAM_ICONS[1]}<b>${esc(S.teams[1].name)}</b></div></div>`;
    };
    function round(S, secs) {
      rope(S);
      askCard(S.qs[S.at], `Pull ${S.at + 1}`, secs, (after, ctl) => {
        after.insertAdjacentHTML("beforeend", `<div class="who">Who wins this pull? ${S.teams.map((t) => `<button class="tchip" data-i="${t.i}" style="border-color:${COLORS[t.i]}">${TEAM_ICONS[t.i]} ${esc(t.name)}</button>`).join("")}<button class="tchip" data-i="-1">🤷 Nobody</button></div>`);
        ctl.innerHTML = "";
        after.querySelectorAll(".tchip").forEach((b) => b.onclick = () => {
          const i = +b.dataset.i; if (i >= 0) { S.pos += i === 0 ? -1 : 1; Sound.play("good"); } else Sound.play("bad");
          rope(S, i >= 0);
          const done = Math.abs(S.pos) >= S.win || S.at === S.qs.length - 1;
          setTimeout(() => {
            if (!done) { S.at++; return round(S, secs); }
            const w = S.pos < 0 ? S.teams[0] : S.pos > 0 ? S.teams[1] : null;
            if (w) { Sound.play("win"); setTimeout(confetti, 200); }
            endScreen(`<h2 style="font-size:36px">${w ? `🏆 ${esc(w.name)} pulls it over!` : "🤝 The rope is in the middle: it's a draw!"}</h2><div style="font-size:70px">🪢</div>`, () => { S.pos = 0; S.at = 0; S.qs = pick(15); round(S, secs); });
          }, 1000);
        });
      });
    }
  }

  /* ---------- 🏆 Quiz Show Board ---------- */
  function board() {
    teamSetup({ min: 2, max: 4, icon: "🏆",
      how: ["Teams take turns choosing a tile. Higher points mean a later (usually harder) question.", "Only the team whose turn it is answers first.", "If they are right, they win the tile's points.", "If they are wrong, any other team that wrote the right answer can <b>steal</b> half the points.", "One tile hides a ⭐ <b>double</b>. Most points when the board is empty wins!"],
      go: (teams, secs) => {
        const qs = L.questions.slice(0, 15), n = qs.length, cols = 5, rows = Math.ceil(n / cols);
        const tiles = qs.map((q, i) => ({ q, pts: 100 * (Math.floor(i / cols) + 1), used: false }));
        tiles[Math.floor(Math.random() * n)].dbl = true;
        const S = { teams, tiles, turn: 0, cols, rows };
        grid(S, secs);
      } });
    function grid(S, secs) {
      clearInterval(tick);
      const t = S.teams[S.turn];
      app.innerHTML = `<div class="stage">${scoreBar(S.teams)}
        <p class="msg" style="text-align:center;margin:10px 0">Turn: <span style="color:${COLORS[t.i]}">${TEAM_ICONS[t.i]} ${esc(t.name)}</span> · choose a tile</p>
        <div class="qboard" style="grid-template-columns:repeat(${S.cols},1fr)">${S.tiles.map((x, i) => `<button class="tile" data-i="${i}" ${x.used ? "disabled" : ""}>${x.used ? "✔" : x.pts}</button>`).join("")}</div>
        <div class="row">${back}</div></div>`;
      wireBack();
      app.querySelectorAll(".tile:not([disabled])").forEach((b) => b.onclick = () => { Sound.play("click"); ask(S, +b.dataset.i, secs); });
    }
    function ask(S, i, secs) {
      const x = S.tiles[i], t = S.teams[S.turn]; x.used = true;
      const val = x.dbl ? x.pts * 2 : x.pts;
      if (x.dbl) { Sound.play("win"); }
      askCard(x.q, `${x.dbl ? "⭐ DOUBLE! " : ""}${val} points for ${esc(t.name)}`, secs, (after, ctl) => {
        after.insertAdjacentHTML("beforeend", `<div class="who">Was ${TEAM_ICONS[t.i]} ${esc(t.name)} right? <button class="tchip" id="yes">✅ Yes (+${val})</button><button class="tchip" id="no">❌ No</button></div><div id="steal"></div>`);
        ctl.innerHTML = "";
        const next = () => { S.turn = (S.turn + 1) % S.teams.length; if (S.tiles.every((y) => y.used)) endScreen(podium(S.teams), () => board()); else grid(S, secs); };
        $("yes").onclick = () => { t.pts += val; Sound.play("good"); next(); };
        $("no").onclick = () => {
          Sound.play("bad");
          const others = S.teams.filter((o) => o !== t);
          const right = chips(others, $("steal"), `Steal ${val / 2}! Which other teams were right?`);
          $("steal").insertAdjacentHTML("beforeend", `<div class="row"><button class="btn primary" id="nx">➡ Back to the board</button></div>`);
          $("no").disabled = $("yes").disabled = true;
          $("nx").onclick = () => { others.forEach((o) => { if (right.has(o.i)) o.pts += val / 2; }); next(); };
        };
      }, `<span class="ptag">${x.dbl ? "⭐ " : ""}${val}</span>`);
    }
  }

  /* ---------- ⭕ Tic-Tac-Toe Battle ---------- */
  function ttt() {
    teamSetup({ min: 2, max: 2, icon: "⭕",
      how: ["Team ❌ and team ⭕ take turns.", "On your turn, choose a square. It hides a question.", "Answer on your board. If you are right, you claim the square.", "If you are wrong, the square stays open for later.", "Three in a row (across, down or diagonal) wins! A full board with no line: most squares wins."],
      go: (teams) => { teams[0].mark = "❌"; teams[1].mark = "⭕"; const S = { teams, cells: Array(9).fill(null), qs: pick(15), qi: 0, turn: 0, secs: 30 }; draw(S); } });
    const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    function draw(S, line) {
      clearInterval(tick);
      const t = S.teams[S.turn];
      app.innerHTML = `<div class="stage" style="text-align:center">
        <div class="scorebar">${S.teams.map((x) => `<div class="sb" style="border-color:${COLORS[x.i]}"><span>${x.mark} ${esc(x.name)}</span><b>${S.cells.filter((c) => c === x.i).length}</b></div>`).join("")}</div>
        ${line ? "" : `<p class="msg">Turn: <span style="color:${COLORS[t.i]}">${t.mark} ${esc(t.name)}</span> · choose a square</p>`}
        <div class="ttt">${S.cells.map((c, i) => `<button class="cell${line && line.includes(i) ? " wline" : ""}" data-i="${i}" ${c !== null || line ? "disabled" : ""}>${c === null ? `<span class="qm">${L.icon || "?"}</span>` : S.teams[c].mark}</button>`).join("")}</div>
        <div class="row" style="justify-content:center">${back}</div></div>`;
      wireBack();
      app.querySelectorAll(".cell:not([disabled])").forEach((b) => b.onclick = () => { Sound.play("click"); ask(S, +b.dataset.i); });
    }
    function ask(S, cell) {
      const q = S.qs[S.qi++ % S.qs.length], t = S.teams[S.turn];
      askCard(q, `${t.mark} ${esc(t.name)} · square ${cell + 1}`, S.secs, (after, ctl) => {
        after.insertAdjacentHTML("beforeend", `<div class="who">Was ${t.mark} ${esc(t.name)} right? <button class="tchip" id="yes">✅ Yes, claim it</button><button class="tchip" id="no">❌ No</button></div>`);
        ctl.innerHTML = "";
        const next = (claimed) => {
          if (claimed) { S.cells[cell] = t.i; Sound.play("good"); } else Sound.play("bad");
          const line = LINES.find((l) => l.every((c) => S.cells[c] === t.i));
          if (line) { draw(S, line); Sound.play("win"); setTimeout(confetti, 200); return setTimeout(() => endScreen(`<h2 style="font-size:36px">🏆 ${t.mark} ${esc(t.name)} wins with three in a row!</h2>`, () => ttt()), 1600); }
          if (S.cells.every((c) => c !== null)) { const a = S.cells.filter((c) => c === 0).length, b = 9 - a; const w = a > b ? S.teams[0] : S.teams[1]; Sound.play("win"); return endScreen(`<h2 style="font-size:34px">No three in a row… ${w.mark} ${esc(w.name)} wins on squares (${Math.max(a, b)}–${Math.min(a, b)})!</h2>`, () => ttt()); }
          S.turn = 1 - S.turn; draw(S);
        };
        $("yes").onclick = () => next(true); $("no").onclick = () => next(false);
      });
    }
  }

  /* ---------- 🎈 Balloon Pop ---------- */
  function balloons() {
    app.innerHTML = `<div class="stage setup"><div><h2>🎈 Balloon Pop</h2>
      ${segOpt("n", "Questions", [5, 10, 15], 10)}
      ${segOpt("sp", "Speed", [1, 2, 3], 1, (n) => ["", "🐢 Gentle", "🐇 Quick", "🚀 Turbo"][n])}
      <div class="row"><button class="btn primary" id="go" style="font-size:22px">▶ Start</button>${back}</div></div>
      <div><h3>How to play</h3><ol class="how"><li>Read the question at the top.</li><li>The four answers float up in balloons.</li><li>Click (or tap the board on) the right balloon before it escapes!</li><li>A wrong balloon or an escaped right answer costs a ❤️.</li><li>Faster pops score more points. You have 3 lives.</li></ol></div></div>`;
    wireBack();
    app.querySelectorAll(".seg[data-opt] button").forEach((b) => b.onclick = () => b.parentNode.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b)));
    $("go").onclick = () => {
      const get = (id) => +app.querySelector(`.seg[data-opt="${id}"] [aria-pressed="true"]`).dataset.n;
      const S = { qs: pick(get("n")), at: 0, lives: 3, score: 0, sp: get("sp"), streak: 0 };
      Sound.play("click"); round(S);
    };
    const BC = ["#e63946", "#1d7fd8", "#e0a400", "#12a150"];
    function round(S) {
      const q = S.qs[S.at], opts = optsOf(q);
      const dur = Math.max(5, 14 - S.sp * 2.5 - S.at * 0.25);
      app.innerHTML = `<div class="stage">
        <div class="qhead2"><span>Balloon ${S.at + 1} of ${S.qs.length}</span><span class="hud">${"❤️".repeat(S.lives)}${"🤍".repeat(3 - S.lives)} · ⭐ ${S.score}${S.streak > 1 ? ` · 🔥 ${S.streak}` : ""}</span></div>
        <div class="gq" style="margin-bottom:8px">${q.q}</div>
        <div class="sky" id="sky">${opts.map((o, i) => `<button class="balloon" data-right="${o.right}" style="--c:${BC[i]};left:${4 + i * 24}%;animation-duration:${dur + i * 0.6}s;animation-delay:${i * 0.25}s"><span class="bt">${o.c}</span></button>`).join("")}</div>
        <div id="after"></div></div>`;
      const t0 = performance.now(); let done = false;
      const finish = (ok, msg) => {
        if (done) return; done = true;
        app.querySelectorAll(".balloon").forEach((b) => { b.style.animationPlayState = "paused"; if (b.dataset.right === "true") b.classList.add("good"); else b.classList.add("fade"); });
        $("after").innerHTML = `<div class="why">${ok ? "🎉" : "💥"} ${msg}${q.e ? ` ${q.e}` : ""}</div><div class="row"><button class="btn primary" id="nx">${S.lives <= 0 || S.at === S.qs.length - 1 ? "🏁 See score" : "➡ Next balloon"}</button></div>`;
        $("nx").onclick = () => { if (S.lives <= 0 || S.at === S.qs.length - 1) end(S); else { S.at++; round(S); } };
      };
      app.querySelectorAll(".balloon").forEach((b) => {
        b.onclick = () => {
          if (done) return;
          if (b.dataset.right === "true") { const pts = Math.max(5, Math.round(20 - (performance.now() - t0) / 1000)); S.streak++; S.score += pts + (S.streak > 2 ? 5 : 0); b.classList.add("pop"); Sound.play("good"); finish(true, `Pop! +${pts}${S.streak > 2 ? " (+5 streak bonus)" : ""}.`); }
          else { S.lives--; S.streak = 0; b.classList.add("pop"); Sound.play("bad"); finish(false, "Oops, wrong balloon!"); }
        };
        if (b.dataset.right === "true") b.addEventListener("animationend", () => { if (!done) { S.lives--; S.streak = 0; Sound.play("bad"); finish(false, "The right balloon flew away!"); } });
      });
    }
    function end(S) {
      Sound.play("win"); if (S.lives > 0) setTimeout(confetti, 200);
      endScreen(`<h2 style="font-size:36px">${S.lives > 0 ? "🎉 All balloons done!" : "💥 Out of lives!"}</h2><div style="font-size:64px">🎈</div><p class="msg">Score: ⭐ ${S.score} · balloons answered: ${S.at + 1} of ${S.qs.length}</p>`, () => balloons());
    }
  }

  /* ---------- 💰 Treasure Chests ---------- */
  function treasure() {
    teamSetup({ min: 2, max: 4, icon: "💰", extraHtml: segOpt("n", "Questions", [8, 12, 15], 12),
      how: ["Teams answer every question on their boards.", "Tick the teams that were right: each wins 1 point.", "Then each right team opens a chest (choose a number).", "Chests hold +1, +2, +3, ×2, a swap with the leader… or a 💀 that takes 2 points away!", "Most points at the end wins."],
      go: (teams, secs, opt) => {
        const prizes = shuffleWith(["+1", "+1", "+2", "+2", "+2", "+3", "+3", "+5", "×2", "💀", "💀", "🔄", "🎁", "+1", "+2", "+3"], Math.random);
        const S = { teams, qs: pick(opt.n || 12), at: 0, chests: prizes.map((p) => ({ p, open: false })), secs };
        round(S);
      } });
    function round(S) {
      extra.innerHTML = scoreBar(S.teams);
      askCard(S.qs[S.at], `Question ${S.at + 1} of ${S.qs.length}`, S.secs, (after, ctl) => {
        const right = chips(S.teams, after);
        ctl.innerHTML = `<button class="btn primary" id="nx" style="font-size:20px">💰 Award points and open chests</button>`;
        $("nx").onclick = () => { const winners = S.teams.filter((t) => right.has(t.i)); winners.forEach((t) => t.pts++); extra.innerHTML = scoreBar(S.teams); chests(S, winners); };
      });
    }
    function chests(S, queue) {
      clearInterval(tick);
      const nextQ = () => { if (S.at === S.qs.length - 1) endScreen(podium(S.teams), () => treasure()); else { S.at++; round(S); } };
      if (!queue.length) return nextQ();
      if (S.chests.every((c) => c.open)) S.chests.forEach((c) => (c.open = false, c.p = shuffleWith(["+1", "+2", "+3", "×2", "💀", "🔄", "🎁", "+2"], Math.random)[0]));
      const t = queue[0];
      app.innerHTML = `<div class="stage" style="text-align:center"><p class="msg"><span style="color:${COLORS[t.i]}">${TEAM_ICONS[t.i]} ${esc(t.name)}</span>, choose a treasure chest!</p>
        <div class="chests">${S.chests.map((c, i) => `<button class="chest" data-i="${i}" ${c.open ? "disabled" : ""}>${c.open ? `<span class="open">${c.p}</span>` : `🧰<small>${i + 1}</small>`}</button>`).join("")}</div><div id="res"></div></div>`;
      app.querySelectorAll(".chest:not([disabled])").forEach((b) => b.onclick = () => {
        const c = S.chests[+b.dataset.i]; c.open = true; let msg;
        const leader = S.teams.slice().sort((a, b2) => b2.pts - a.pts)[0];
        if (c.p[0] === "+") { t.pts += +c.p.slice(1); msg = `${c.p} points!`; Sound.play("good"); }
        else if (c.p === "×2") { t.pts *= 2; msg = "Double your points!"; Sound.play("win"); }
        else if (c.p === "💀") { t.pts = Math.max(0, t.pts - 2); msg = "A pirate's skull! −2 points."; Sound.play("bad"); }
        else if (c.p === "🔄") { if (leader !== t) { [t.pts, leader.pts] = [leader.pts, t.pts]; msg = `Swap points with ${esc(leader.name)}!`; } else msg = "You are the leader, so nothing to swap. Lucky!"; Sound.play("click"); }
        else { const giftTo = S.teams.filter((x) => x !== t).sort((a, b2) => a.pts - b2.pts)[0]; giftTo.pts += 1; t.pts += 1; msg = `Gift! You and ${esc(giftTo.name)} both get +1.`; Sound.play("good"); }
        b.outerHTML = `<button class="chest" disabled><span class="open boom">${c.p}</span></button>`;
        extra.innerHTML = scoreBar(S.teams);
        $("res").innerHTML = `<p class="msg">${msg}</p><div class="row" style="justify-content:center"><button class="btn primary" id="nx">➡ Continue</button></div>`;
        app.querySelectorAll(".chest").forEach((x) => (x.disabled = true));
        $("nx").onclick = () => chests(S, queue.slice(1));
      });
    }
  }

  /* ---------- 🏔️ Summit Climb ---------- */
  function climb() {
    const S = { step: 0, qs: shuffleWith(L.questions, Math.random), qi: 0, life: { half: true, hint: true, skip: true }, camps: [0, 4, 7], wrong: 0 };
    const mountain = () => {
      extra.innerHTML = `<div class="mtn">${Array.from({ length: 11 }, (_, i) => i).map((s) => `<div style="height:${34 + s * 13}px" class="step${s === S.step ? " here" : ""}${S.camps.includes(s) && s ? " camp" : ""}${s < S.step ? " done" : ""}">${s === S.step ? `<span class="me">🧗</span>` : ""}<span>${s === 10 ? "🏁" : s === 0 ? "⛺" : s}${S.camps.includes(s) && s ? " ⛺" : ""}</span></div>`).join("")}</div>`;
    };
    function ask() {
      clearInterval(tick); mountain();
      const q = S.qs[S.qi++ % S.qs.length], opts = optsOf(q);
      app.innerHTML = `<div class="stage">
        <div class="qhead2"><span>Step ${S.step + 1} of 10</span><span class="life"><button class="btn small" id="lh" ${S.life.half ? "" : "disabled"}>✂️ 50:50</button><button class="btn small" id="lt" ${S.life.hint && q.h ? "" : "disabled"}>💡 Hint</button><button class="btn small" id="ls" ${S.life.skip ? "" : "disabled"}>⏭ Skip</button></span></div>
        <div class="gq">${q.q}</div><div id="hintBox"></div>
        <div class="opts">${opts.map((o, i) => `<button class="opt" data-right="${o.right}"><span class="ltr">${"ABCD"[i]}</span><span>${o.c}</span></button>`).join("")}</div>
        <div id="after"></div><div class="row">${back}</div></div>`;
      wireBack();
      $("lh").onclick = () => { S.life.half = false; $("lh").disabled = true; shuffleWith([...app.querySelectorAll('.opt[data-right="false"]')], Math.random).slice(0, 2).forEach((o) => { o.classList.add("dim"); o.disabled = true; }); Sound.play("click"); };
      $("lt").onclick = () => { S.life.hint = false; $("lt").disabled = true; $("hintBox").innerHTML = `<div class="why" style="background:#fff8e1;border-color:#e0a400">💡 ${q.h}</div>`; };
      $("ls").onclick = () => { S.life.skip = false; ask(); };
      app.querySelectorAll(".opt").forEach((o) => o.onclick = () => {
        const ok = o.dataset.right === "true";
        app.querySelectorAll(".opt").forEach((x) => { x.disabled = true; x.classList.add(x.dataset.right === "true" ? "win" : "dim"); });
        if (ok) { S.step++; Sound.play("good"); } else { S.wrong++; S.step = S.camps.filter((c) => c <= S.step).pop(); Sound.play("bad"); }
        mountain();
        const top = S.step >= 10;
        $("after").innerHTML = `<div class="why" ${ok ? "" : 'style="background:#fde3e1;border-color:#e63946"'}>${ok ? "✅ Climb!" : `❌ Slide back to ${S.step ? "camp at step " + S.step : "base camp"}.`} ${q.e || ""}</div><div class="row"><button class="btn primary" id="nx">${top ? "🏁 Reach the summit!" : "⬆ Next step"}</button></div>`;
        $("nx").onclick = () => { if (top) { Sound.play("win"); setTimeout(confetti, 200); endScreen(`<h2 style="font-size:38px">🏔️ The class reached the summit!</h2><div style="font-size:70px">🧗🏁</div><p class="msg">${S.wrong} slip${S.wrong === 1 ? "" : "s"} on the way up.</p>`, climb); } else ask(); };
      });
    }
    app.innerHTML = `<div class="stage setup"><div><h2>🏔️ Summit Climb</h2><p class="msg">The whole class climbs together. Can you reach the top?</p><div class="row"><button class="btn primary" id="go" style="font-size:22px">▶ Start climbing</button>${back}</div></div>
      <div><h3>How to play</h3><ol class="how"><li>Discuss each question, then click the class's answer on the board.</li><li>A right answer climbs one step. Reach step 10 to win.</li><li>A wrong answer slides the class back to the last camp ⛺ (steps 4 and 7 are safe camps).</li><li>Each lifeline can be used once: ✂️ 50:50, 💡 Hint and ⏭ Skip.</li></ol></div></div>`;
    wireBack(); $("go").onclick = () => { Sound.play("click"); ask(); };
  }
})();
