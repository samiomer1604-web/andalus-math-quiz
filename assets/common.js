/* Shared helpers: site root, theme, floating symbols, sound */
(function () {
  const src = document.currentScript.src;
  const ROOT = src.slice(0, src.lastIndexOf("/assets/") + 1);
  window.SITE_ROOT = ROOT;
  // QUIZ_PREFIX is "" for the Topic 3 quizzes and "final/" for the Term 1 Final section
  window.QUIZ_PREFIX = window.QUIZ_PREFIX || "";
  window.lessonUrl = (id, prefix) => ROOT + (prefix == null ? window.QUIZ_PREFIX : prefix) + id + "/";
  window.hubUrl = () => ROOT + window.QUIZ_PREFIX;

  window.applyTheme = (el, t) => {
    el.style.setProperty("--a", t.a);
    el.style.setProperty("--b", t.b);
    el.style.setProperty("--soft", t.soft);
    el.style.setProperty("--deep", t.ink);
  };

  // floating maths symbols
  document.addEventListener("DOMContentLoaded", () => {
    const box = document.createElement("div");
    box.className = "floaters";
    const syms = ["×", "÷", "+", "−", "=", "x²", "π", "%", "√", "( )", "n", "3³", "½", "LCM", "GCF", "≠"];
    const cols = ["#ff5a5f", "#00b894", "#7c5cff", "#ff9f1c", "#3dd6f5", "#ff6fd8", "#14213d"];
    for (let i = 0; i < 18; i++) {
      const s = document.createElement("span");
      s.textContent = syms[i % syms.length];
      s.style.left = Math.random() * 100 + "vw";
      s.style.fontSize = 22 + Math.random() * 40 + "px";
      s.style.color = cols[i % cols.length];
      s.style.animationDuration = 26 + Math.random() * 30 + "s";
      s.style.animationDelay = -Math.random() * 50 + "s";
      box.appendChild(s);
    }
    document.body.prepend(box);
  });

  // little sound effects (Web Audio, no files)
  let ctx = null;
  let muted = false;
  try { muted = localStorage.getItem("mq-muted") === "1"; } catch (e) {}
  window.Sound = {
    get muted() { return muted; },
    toggle() {
      muted = !muted;
      try { localStorage.setItem("mq-muted", muted ? "1" : "0"); } catch (e) {}
      return muted;
    },
    play(kind) {
      if (muted) return;
      try {
        ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
        const notes = { good: [523, 659, 784], bad: [220, 185], click: [660], win: [523, 659, 784, 1047] }[kind] || [440];
        notes.forEach((freq, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = kind === "bad" ? "sawtooth" : "triangle";
          o.frequency.value = freq;
          const t = ctx.currentTime + i * 0.09;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(kind === "bad" ? 0.06 : 0.12, t + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
          o.connect(g).connect(ctx.destination);
          o.start(t); o.stop(t + 0.25);
        });
      } catch (e) {}
    }
  };

  // confetti
  window.confetti = function () {
    const c = document.createElement("canvas");
    c.id = "confetti";
    document.body.appendChild(c);
    const x = c.getContext("2d");
    const W = (c.width = innerWidth), H = (c.height = innerHeight);
    const cols = ["#ff5a5f", "#ffb347", "#ffd60a", "#00b894", "#3dd6f5", "#7c5cff", "#ff6fd8"];
    const P = Array.from({ length: 160 }, () => ({
      x: W / 2 + (Math.random() - 0.5) * 200, y: H * 0.35, vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 16 - 4,
      s: 6 + Math.random() * 8, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: cols[(Math.random() * cols.length) | 0]
    }));
    let frame = 0;
    (function tick() {
      x.clearRect(0, 0, W, H);
      P.forEach((p) => {
        p.vy += 0.4; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore();
      });
      if (++frame < 220) requestAnimationFrame(tick); else c.remove();
    })();
  };
})();
