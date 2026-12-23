/* Grade 3 picture helpers for Math Quest questions (Units 8–13). Each returns HTML with a small inline SVG.
   window.G3 = { bar, pie, nl, dots, groups, clock, rect, poly, svg, tri, lp, coord }; lp and coord are used by Grade 5 */
(function () {
  const SH = "#2bb3a3", LN = "#1d2346", PK = "#ff5c8a", FONT = 'font-family="Nunito,Arial"';
  const svg = (w, h, body, scale = 1.6) =>
    `<div class="qfig"><svg viewBox="0 0 ${w} ${h}" width="${Math.round(w * scale)}" height="${Math.round(h * scale)}" style="max-width:100%;height:auto" role="img" aria-hidden="true">${body}</svg></div>`;
  const txt = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 13}" text-anchor="${o.anchor || "middle"}" fill="${o.fill || LN}" ${FONT} font-weight="${o.weight || 700}">${t}</text>`;
  const fr = (x, y, n, d, size = 11) => txt(x, y, n, { size }) + `<line x1="${x - 6}" y1="${y + 3}" x2="${x + 6}" y2="${y + 3}" stroke="${LN}" stroke-width="1.2"/>` + txt(x, y + 15, d, { size });

  /* strips: [[n, k], [n, k], …] equal-length strips stacked, each cut into n parts with first k shaded */
  const bar = (strips, o = {}) => {
    if (!Array.isArray(strips[0])) strips = [strips];
    const W = o.w || 240, H = 32, gap = 10; let b = "";
    strips.forEach(([n, k], r) => {
      const pw = W / n, y = 2 + r * (H + gap);
      for (let i = 0; i < n; i++) b += `<rect x="${2 + i * pw}" y="${y}" width="${pw}" height="${H}" fill="${i < k ? (r % 2 ? "#f59e0b" : SH) : "#fff"}" stroke="${LN}" stroke-width="2"/>`;
    });
    return svg(W + 4, strips.length * (H + gap) - gap + 4, b);
  };
  /* circles: [[n, k], …] side by side */
  const pie = (circles) => {
    if (!Array.isArray(circles[0])) circles = [circles];
    let b = "";
    circles.forEach(([n, k], j) => {
      const r = 42, cx = 46 + j * 100, cy = 46;
      if (n === 1) { b += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${k ? SH : "#fff"}" stroke="${LN}" stroke-width="2"/>`; return; }
      for (let i = 0; i < n; i++) {
        const a0 = -Math.PI / 2 + (i * 2 * Math.PI) / n, a1 = a0 + (2 * Math.PI) / n;
        const p = (a) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
        b += `<path d="M${cx} ${cy} L${p(a0)} A${r} ${r} 0 0 1 ${p(a1)} Z" fill="${i < k ? SH : "#fff"}" stroke="${LN}" stroke-width="2"/>`;
      }
    });
    return svg(circles.length * 100 - 8, 92, b);
  };
  /* number lines: lines = [{d, wholes, pt, label, fr}] stacked, all the same length so equal points line up */
  const nl = (lines, o = {}) => {
    if (!Array.isArray(lines)) lines = [lines];
    const W = o.w || 320, x0 = 18, x1 = W - 18, LH = o.fr ? 66 : 56; let b = "";
    lines.forEach((L, r) => {
      const y = 24 + r * LH, wh = L.wholes || 1, n = L.d * wh, step = (x1 - x0) / n;
      b += `<line x1="4" y1="${y}" x2="${W - 4}" y2="${y}" stroke="${LN}" stroke-width="2"/>`;
      for (let i = 0; i <= n; i++) {
        const x = x0 + i * step, whole = i % L.d === 0;
        b += `<line x1="${x}" y1="${y - (whole ? 9 : 6)}" x2="${x}" y2="${y + (whole ? 9 : 6)}" stroke="${LN}" stroke-width="2"/>`;
        if (whole) b += txt(x, y + 25, i / L.d, { size: 14 });
        else if (L.fr || o.fr) b += fr(x, y + 22, i, L.d);
      }
      if (L.pt != null) {
        const x = x0 + L.pt * step;
        b += `<circle cx="${x}" cy="${y}" r="6" fill="${PK}" stroke="${LN}" stroke-width="1.5"/>`;
        if (L.label) b += txt(x, y - 12, L.label, { fill: PK, weight: 800, size: 14 });
      }
    });
    return svg(W, lines.length * LH + 6, b);
  };
  /* an array of dots: rows × cols */
  const dots = (rows, cols) => {
    let b = "";
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) b += `<circle cx="${14 + c * 24}" cy="${14 + r * 24}" r="8" fill="${SH}" stroke="${LN}" stroke-width="1.5"/>`;
    return svg(cols * 24 + 4, rows * 24 + 4, b, 1.3);
  };
  /* g equal groups (circles) with n counters in each */
  const groups = (g, n) => {
    let b = "";
    const per = Math.ceil(Math.sqrt(n)), R = 12 + per * 9;
    for (let i = 0; i < g; i++) {
      const cx = R + 4 + i * (2 * R + 8), cy = R + 4;
      b += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff" stroke="${LN}" stroke-width="2"/>`;
      for (let k = 0; k < n; k++) {
        const rr = Math.floor(k / per), cc = k % per, rowsN = Math.ceil(n / per);
        b += `<circle cx="${cx + (cc - (per - 1) / 2) * 15}" cy="${cy + (rr - (rowsN - 1) / 2) * 15}" r="5.5" fill="${SH}" stroke="${LN}" stroke-width="1"/>`;
      }
    }
    return svg(g * (2 * R + 8), 2 * R + 8, b, 1.2);
  };
  /* analog clock showing h:m */
  const clock = (h, m) => {
    const c = 60, r = 54; let b = `<circle cx="${c}" cy="${c}" r="${r}" fill="#fff" stroke="${LN}" stroke-width="3"/>`;
    for (let i = 0; i < 60; i++) {
      const a = (i * Math.PI) / 30, big = i % 5 === 0, r0 = big ? r - 8 : r - 4;
      b += `<line x1="${c + r0 * Math.sin(a)}" y1="${c - r0 * Math.cos(a)}" x2="${c + r * Math.sin(a)}" y2="${c - r * Math.cos(a)}" stroke="${LN}" stroke-width="${big ? 2 : 1}"/>`;
    }
    for (let n = 1; n <= 12; n++) { const a = (n * Math.PI) / 6; b += txt(c + (r - 17) * Math.sin(a), c - (r - 17) * Math.cos(a) + 4.5, n, { size: 11 }); }
    const am = (m * Math.PI) / 30, ah = (((h % 12) + m / 60) * Math.PI) / 6;
    b += `<line x1="${c}" y1="${c}" x2="${c + 27 * Math.sin(ah)}" y2="${c - 27 * Math.cos(ah)}" stroke="${LN}" stroke-width="5" stroke-linecap="round"/>`;
    b += `<line x1="${c}" y1="${c}" x2="${c + 42 * Math.sin(am)}" y2="${c - 42 * Math.cos(am)}" stroke="${PK}" stroke-width="3" stroke-linecap="round"/>`;
    b += `<circle cx="${c}" cy="${c}" r="4" fill="${LN}"/>`;
    return svg(120, 120, b, 1.4);
  };
  /* rectangle with side labels (top, right, bottom, left); o.grid = [cols, rows] draws unit squares */
  const rect = (w, h, labels = [], o = {}) => {
    const s = o.unit || 22, W = w * s, H = h * s, x = 34, y = 22; let b = `<rect x="${x}" y="${y}" width="${W}" height="${H}" fill="${o.fill || "#e6f7f5"}" stroke="${LN}" stroke-width="2.5"/>`;
    if (o.grid) { for (let i = 1; i < w; i++) b += `<line x1="${x + i * s}" y1="${y}" x2="${x + i * s}" y2="${y + H}" stroke="${LN}" stroke-width="0.8"/>`; for (let j = 1; j < h; j++) b += `<line x1="${x}" y1="${y + j * s}" x2="${x + W}" y2="${y + j * s}" stroke="${LN}" stroke-width="0.8"/>`; }
    const [t, r, bo, l] = labels;
    if (t) b += txt(x + W / 2, y - 7, t); if (bo) b += txt(x + W / 2, y + H + 16, bo);
    if (r) b += txt(x + W + 6, y + H / 2 + 4, r, { anchor: "start" }); if (l) b += txt(x - 6, y + H / 2 + 4, l, { anchor: "end" });
    return svg(W + x + 60, H + y + 24, b, 1.3);
  };
  /* polygon from points [[x,y],…] (0–100 box) with optional side labels placed at edge midpoints */
  const poly = (pts, labels = [], o = {}) => {
    const sc = o.scale || 1.4, P = pts.map(([px, py]) => [30 + px * sc, 26 + py * sc]);
    let b = `<polygon points="${P.map((p) => p.join(",")).join(" ")}" fill="${o.fill || "#e6f7f5"}" stroke="${LN}" stroke-width="2.5" stroke-linejoin="round"/>`;
    const area2 = P.reduce((a, p, i) => { const q = P[(i + 1) % P.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0), sgn = area2 > 0 ? 1 : -1;
    labels.forEach((t, i) => {
      if (!t) return;
      const a = P[i], c = P[(i + 1) % P.length], mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2, ex = c[0] - a[0], ey = c[1] - a[1], el = Math.hypot(ex, ey) || 1;
      const nx = (ey / el) * sgn, ny = (-ex / el) * sgn;
      b += txt(mx + nx * 15 + (Math.abs(nx) > 0.5 ? nx * 6 : 0), my + ny * 13 + 4, t, { size: 12 });
    });
    const maxX = Math.max(...P.map((p) => p[0])), maxY = Math.max(...P.map((p) => p[1]));
    return svg(maxX + 46, maxY + 34, b, 1.2);
  };
  /* fact triangle: product on top, factors at the bottom corners ("?" for unknown) */
  const tri = (top, l, r) => {
    const b = `<path d="M70 6 L134 112 Q136 118 128 118 L12 118 Q4 118 6 112 Z" fill="#1f8fa6" stroke="#14607a" stroke-width="2" stroke-linejoin="round"/>` +
      [[70, 54, top], [34, 104, l], [106, 104, r]].map(([x, y, t]) => t === "?" ? `<circle cx="${x}" cy="${y - 6}" r="12" fill="#fff"/>` + txt(x, y, "?", { size: 17, fill: "#1f8fa6", weight: 900 }) : txt(x, y, t, { size: 20, fill: "#fff", weight: 900 })).join("");
    return svg(140, 124, b, 1.1);
  };
  /* line plot (Grade 5): labels like ["4 1/4", "4 1/2", …], counts = number of Xs above each label */
  const lp = (labels, counts, o = {}) => {
    const step = o.step || 46, W = labels.length * step + 20, top = Math.max(...counts, 1) * 15 + 8, y0 = top + 6;
    let b = `<line x1="6" y1="${y0}" x2="${W - 6}" y2="${y0}" stroke="${LN}" stroke-width="2"/>`;
    labels.forEach((l, i) => {
      const x = 16 + i * step + step / 2 - 6;
      b += `<line x1="${x}" y1="${y0 - 5}" x2="${x}" y2="${y0 + 5}" stroke="${LN}" stroke-width="2"/>`;
      const m = String(l).match(/^(?:(\d+) )?(\d+)\/(\d+)$/);
      if (m) b += (m[1] ? txt(x - 9, y0 + 25, m[1], { size: 13 }) : "") + fr(m[1] ? x + 5 : x, y0 + 18, m[2], m[3], 10);
      else b += txt(x, y0 + 22, l, { size: 13 });
      for (let k = 0; k < counts[i]; k++) b += txt(x, y0 - 8 - k * 15, "✕", { size: 13, fill: PK, weight: 900 });
    });
    if (o.title) b += txt(W / 2, y0 + 48, o.title, { size: 12 });
    return svg(W, y0 + (o.title ? 56 : 42), b, o.scale || 1.25);
  };
  /* coordinate grid (Grade 5): n×n first quadrant, pts = [[x, y, "A"], …] */
  const coord = (n, pts = [], o = {}) => {
    const c = o.cell || 24, P = 26, T = 24, S = n * c; let b = "";
    for (let i = 0; i <= n; i++) {
      b += `<line x1="${P + i * c}" y1="${T}" x2="${P + i * c}" y2="${T + S}" stroke="#cfd6e4" stroke-width="1"/><line x1="${P}" y1="${T + i * c}" x2="${P + S}" y2="${T + i * c}" stroke="#cfd6e4" stroke-width="1"/>`;
      b += txt(P + i * c, T + S + 16, i, { size: 11 }) + (i ? txt(P - 10, T + S - i * c + 4, i, { size: 11 }) : "");
    }
    b += `<line x1="${P}" y1="${T + S}" x2="${P + S + 8}" y2="${T + S}" stroke="${LN}" stroke-width="2"/><line x1="${P}" y1="${T + S}" x2="${P}" y2="${T - 8}" stroke="${LN}" stroke-width="2"/>`;
    b += txt(P + S + 15, T + S + 4, "x", { size: 13 }) + txt(P, T - 12, "y", { size: 13 });
    pts.forEach(([x, y, l]) => { b += `<circle cx="${P + x * c}" cy="${T + S - y * c}" r="5" fill="${PK}"/>` + (l ? txt(P + x * c + 10, T + S - y * c - 8, l, { size: 13, fill: PK, weight: 900 }) : ""); });
    return svg(P + S + 26, T + S + 24, b, o.scale || 1.35);
  };
  window.G3 = { svg, bar, pie, nl, dots, groups, clock, rect, poly, tri, lp, coord };
})();
