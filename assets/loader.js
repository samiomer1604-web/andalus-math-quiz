/* Loads the question data for one lesson key ("g3/2-1", "g4/8-1", "g5/9-3" or a Grade 6 key like "3-5")
   and resolves with the lesson object. Used by the game and exit-ticket pages. */
(function () {
  const ROOT = window.SITE_ROOT;
  const add = (f) => new Promise((ok, bad) => {
    const s = document.createElement("script");
    s.src = ROOT + "assets/" + f; s.onload = ok; s.onerror = () => bad(new Error("Could not load " + f));
    document.head.appendChild(s);
  });
  window.loadLesson = async function (key) {
    if (!/^(g[345]\/)?\d{1,2}-\d{1,2}$/.test(key || "") && !/^en6\/[a-z]+-\d{1,2}$/.test(key || "")) throw new Error("Unknown lesson");
    await add("lessons.js");                           // defines f() and resets window.LESSONS
    const m = key.match(/^g([345])\/(\d+)-/);
    if (/^en6\//.test(key)) {
      await add("lessons-en6.js");                     // Grade 6 English
    } else if (m) {
      if (m[1] !== "4") await add("g3kit.js");          // pictures for Grades 3 and 5
      await add(`lessons-g${m[1]}u${m[2]}.js`);
    } else {
      for (const f of ["lessons-t1.js", "lessons-t2.js", "lessons-t4.js", "lessons-t5a.js", "lessons-t5b.js", "lessons-t6.js", "lessons-t8.js"]) await add(f);
    }
    const L = window.LESSONS[key];
    if (!L) throw new Error("Unknown lesson");
    L.key = key; L.grade = L.grade || 6;
    return L;
  };
  /* repeatable shuffle so a printed ticket and its answer key always match */
  window.seeded = function (seedText) {
    let h = 2166136261;
    for (const ch of seedText) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
    return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; };
  };
  window.shuffleWith = (arr, rnd) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
})();
