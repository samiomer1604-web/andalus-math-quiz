/* Exit ticket built from a lesson's Math Quest questions: 3 multiple-choice questions, an optional
   "show your thinking" task (?task=…, sent by the platform from the lesson plan) and a self-check.
   ?l=<key>                 board view with a QR code for students
   ?l=<key>&mode=student    students answer on a device and show the teacher their result
   The same 3 questions and letters are used everywhere (seeded by the lesson key). */
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const P = new URLSearchParams(location.search);
  const key = P.get("l"), mode = P.get("mode") || "board", task = (P.get("task") || "").slice(0, 300);
  const app = $("app");

  loadLesson(key).then((L) => {
    applyTheme(document.body, L.theme);
    document.title = `Exit Ticket · Lesson ${L.num} · Math Quest`;
    $("xTitle").innerHTML = `🎟️ EXIT TICKET · GRADE ${L.grade}<b>Lesson ${esc(L.num)}: ${esc(L.title)}</b>`;
    const rnd = seeded("exit:" + key);
    const n = L.questions.length;
    /* one question from each third of the lesson, so the ticket covers the whole lesson */
    const pick = [0, 1, 2].map((k) => Math.floor((k * n) / 3 + rnd() * (n / 3)));
    const items = pick.map((i) => {
      const q = L.questions[Math.min(i, n - 1)];
      const ch = shuffleWith(q.c.map((c, j) => ({ c, right: j === 0 })), rnd);
      return { q, ch, ans: ch.findIndex((x) => x.right) };
    });
    if (mode === "student") student(L, items); else board(L, items);
    printable(L, items);
  }).catch(() => { app.innerHTML = `<div class="ticket"><h2>Lesson not found</h2><p>Open the exit ticket from a lesson page on the Math Department platform.</p></div>`; });

  const choices = (it, show) => `<div class="ch">${it.ch.map((x, i) => `<div class="${show && x.right ? "ok" : ""}"><b>${"ABCD"[i]}</b><span>${x.c}</span></div>`).join("")}</div>`;

  function board(L, items) {
    const url = location.origin + location.pathname + "?l=" + encodeURIComponent(key) + "&mode=student";
    let show = false;
    const draw = () => {
      app.innerHTML = `<div class="board"><div class="ticket">
        <h2>${L.icon || "🎟️"} Before you leave…</h2><div class="goal">🎯 ${esc(L.goal || "")}</div>
        ${items.map((it, k) => `<div class="xq"><div class="qt">${k + 1}. ${it.q.q}</div>${choices(it, show)}${show && it.q.e ? `<div class="why">✔ ${it.q.e}</div>` : ""}</div>`).join("")}
        ${task ? `<div class="xq open">4. Show your thinking: ${esc(task)}<div class="lines"></div></div>` : ""}
        <div class="self">How well can I do this? <span class="f">😀</span> I can teach it <span class="f">🙂</span> I can do it <span class="f">😕</span> I need help</div></div>
        <div class="side"><div class="card"><div style="font-weight:900">📱 Scan to answer</div><div class="qr-frame">${QR.svg(url, { color: "#14213d" })}</div><div class="meta" style="font-size:13px">Students answer on a tablet or phone and show you their result.</div></div>
        <div class="card"><div style="font-weight:900;margin-bottom:8px">Teacher</div><button class="btn small" id="showBtn" style="width:100%">${show ? "🙈 Hide answers" : "👀 Show answers"}</button></div></div></div>`;
      $("showBtn").onclick = () => { show = !show; draw(); };
    };
    $("tools").innerHTML = `<button class="btn small" id="pBtn">🖨️ Print tickets</button><button class="btn small" id="kBtn">🔑 Print answer key</button>`;
    $("pBtn").onclick = () => { document.body.dataset.print = "tickets"; printable(L, items); window.print(); };
    $("kBtn").onclick = () => { document.body.dataset.print = "key"; printable(L, items); window.print(); };
    draw();
  }

  function student(L, items) {
    const pickd = items.map(() => -1);
    const draw = () => {
      app.innerHTML = `<div class="ticket"><h2>${L.icon || "🎟️"} Exit ticket</h2><div class="goal">🎯 ${esc(L.goal || "")}</div>
        <input class="nm" id="nm" placeholder="Your name" maxlength="40" value="${esc(sessionStorage.getItem("xt-name") || "")}">
        ${items.map((it, k) => `<div class="xq"><div class="qt">${k + 1}. ${it.q.q}</div><div class="ch">${it.ch.map((x, i) => `<button data-k="${k}" data-i="${i}" aria-pressed="${pickd[k] === i}"><b>${"ABCD"[i]}</b><span>${x.c}</span></button>`).join("")}</div></div>`).join("")}
        <div style="margin-top:16px"><button class="btn primary" id="chk" style="width:100%;font-size:20px">✅ Check my answers</button></div></div>`;
      app.querySelectorAll(".ch button").forEach((b) => b.onclick = () => { pickd[+b.dataset.k] = +b.dataset.i; Sound.play("click"); keep(); draw(); });
      $("chk").onclick = () => {
        if (pickd.includes(-1)) { alert("Answer all 3 questions first."); return; }
        keep(); result();
      };
    };
    const keep = () => { const v = $("nm")?.value.trim(); if (v != null) sessionStorage.setItem("xt-name", v); };
    const result = () => {
      const score = items.filter((it, k) => pickd[k] === it.ans).length;
      const look = score === 3 ? ["#12a150", "🌟 Got it!", "You are ready for the next lesson."] : score === 2 ? ["#e0a400", "👍 Nearly there", "Check the question you missed."] : ["#e63946", "🙋 Let's practise", "Ask your teacher for help with this lesson."];
      Sound.play(score === 3 ? "win" : score === 2 ? "good" : "bad"); if (score === 3) setTimeout(confetti, 300);
      const name = sessionStorage.getItem("xt-name") || "";
      app.innerHTML = `<div class="res" style="background:${look[0]}"><div style="font-weight:900">${esc(name)}${name ? " · " : ""}Lesson ${esc(L.num)}</div><h2>${score} / 3</h2><div style="font-size:26px;font-weight:900">${look[1]}</div><div style="font-weight:700">${look[2]}</div><div style="margin-top:8px;font-weight:800">Show this screen to your teacher.</div></div>
        <div class="ticket" style="margin-top:16px">${items.map((it, k) => `<div class="xq"><div class="qt">${pickd[k] === it.ans ? "✅" : "❌"} ${k + 1}. ${it.q.q}</div>
          <div class="ch">${it.ch.map((x, i) => `<div class="${x.right ? "ok" : i === pickd[k] ? "no" : ""}"><b>${"ABCD"[i]}</b><span>${x.c}</span></div>`).join("")}</div>${pickd[k] !== it.ans && it.q.e ? `<div class="why">✔ ${it.q.e}</div>` : ""}</div>`).join("")}
          <div class="self">How well can I do this? <span class="f">😀</span> <span class="f">🙂</span> <span class="f">😕</span></div></div>`;
    };
    draw();
  }

  function printable(L, items) {
    const out = $("print");
    if (document.body.dataset.print === "key") {
      out.innerHTML = `<div class="key"><h2>Answer key · Exit ticket · Grade ${L.grade} Lesson ${esc(L.num)}: ${esc(L.title)}</h2><ol>${items.map((it) => `<li><b>${"ABCD"[it.ans]}</b> · ${it.ch[it.ans].c}${it.q.e ? `<br><span style="font-size:10.5pt">${it.q.e}</span>` : ""}</li>`).join("")}${task ? `<li>Show your thinking: ${esc(task)}</li>` : ""}</ol></div>`;
      return;
    }
    const one = `<div class="pt"><div class="hd"><span>🎟️ Exit ticket · Grade ${L.grade} · Lesson ${esc(L.num)}: ${esc(L.title)}</span><span>${esc(L.pages || "")}</span></div>
      <div class="nmrow">Name: ______________________ &nbsp; Class: ______ &nbsp; Date: __________</div>
      ${items.map((it, k) => `<div class="q">${k + 1}. ${it.q.q}</div><div class="cs">${it.ch.map((x, i) => `<div>${"ABCD"[i]}. ${x.c}</div>`).join("")}</div>`).join("")}
      ${task ? `<div class="q">4. Show your thinking: ${esc(task)}</div><div class="ln"></div>` : ""}
      <div class="sf">How well can I do this? ☐ 😀 I can teach it &nbsp; ☐ 🙂 I can do it &nbsp; ☐ 😕 I need help</div></div>`;
    out.innerHTML = one + one;
  }
})();
