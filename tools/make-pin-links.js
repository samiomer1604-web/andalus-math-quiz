/* Rebuilds vercel.json so every quiz PIN is also a short link: /6023 → that lesson's quiz.
   Run after adding lessons:  node tools/make-pin-links.js */
const vm = require("vm"), fs = require("fs"), path = require("path");
const A = path.join(__dirname, "..", "assets");
const c = { console }; c.window = c; vm.createContext(c);
const run = (f) => vm.runInContext(fs.readFileSync(path.join(A, f), "utf8"), c);
run("lessons.js"); run("g3kit.js");
fs.readdirSync(A).filter((f) => /^lessons-.+\.js$/.test(f)).sort().forEach(run);
const seen = {}, redirects = [];
for (const [key, L] of Object.entries(c.LESSONS)) {
  if (!/^\d{4}$/.test(L.pin)) throw new Error(`Lesson ${key}: PIN ${L.pin} is not 4 digits`);
  if (seen[L.pin]) throw new Error(`PIN ${L.pin} is used by ${seen[L.pin]} and ${key}`);
  seen[L.pin] = key;
  redirects.push({ source: "/" + L.pin, destination: "/" + key + "/", permanent: false });
}
const file = path.join(__dirname, "..", "vercel.json");
const cfg = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
cfg.redirects = redirects;
fs.writeFileSync(file, JSON.stringify(cfg, null, 2) + "\n");
console.log(`${redirects.length} PIN links written to vercel.json`);
