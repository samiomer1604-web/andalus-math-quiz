/* Grade 3 · Reveal Math · Unit 7: Fractions (Lessons 7-1 to 7-6)
   Questions follow the Student Edition (Vol. 2, pp. 3–28). First choice is correct (shuffled on screen).
   Compact form: Q(question, choices, mini-lesson, explanation, page); M(title, idea, example, steps, answer).
   Pictures are small inline SVGs: bar(), pie(), nl() and shape(). */
(function () {
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) =>
    ({ num, grade: 3, topic: 7, title, short, pin, pages, theme, icon, goal, questions });

  const SH = "#2bb3a3", LN = "#1d2346";
  const svg = (w, h, body) => `<div class="qfig"><svg viewBox="0 0 ${w} ${h}" width="${Math.round(w * 1.6)}" height="${Math.round(h * 1.6)}" style="max-width:100%;height:auto" role="img" aria-hidden="true">${body}</svg></div>`;
  /* bar(n, k): a strip cut into n equal parts, first k shaded. shadeIdx: list of shaded parts instead */
  const bar = (n, k, o = {}) => {
    const W = o.w || 240, H = 44, pw = W / n; let b = "";
    for (let i = 0; i < n; i++) {
      const on = o.idx ? o.idx.includes(i) : i < k;
      b += `<rect x="${2 + i * pw}" y="2" width="${pw}" height="${H}" fill="${on ? SH : "#fff"}" stroke="${LN}" stroke-width="2"/>`;
    }
    return svg(W + 4, H + 4, b);
  };
  /* pie(n, k): a circle cut into n equal sectors, first k shaded */
  const pie = (n, k) => {
    const r = 46, c = 50; let b = "";
    if (n === 1) return svg(100, 100, `<circle cx="${c}" cy="${c}" r="${r}" fill="${k ? SH : "#fff"}" stroke="${LN}" stroke-width="2"/>`);
    for (let i = 0; i < n; i++) {
      const a0 = -Math.PI / 2 + (i * 2 * Math.PI) / n, a1 = a0 + (2 * Math.PI) / n;
      const p = (a) => `${(c + r * Math.cos(a)).toFixed(2)} ${(c + r * Math.sin(a)).toFixed(2)}`;
      b += `<path d="M${c} ${c} L${p(a0)} A${r} ${r} 0 0 1 ${p(a1)} Z" fill="${i < k ? SH : "#fff"}" stroke="${LN}" stroke-width="2"/>`;
    }
    return svg(100, 100, b);
  };
  /* nl(d, wholes, pt, o): number line from 0 to `wholes`, d equal intervals per whole, a point at tick `pt` labelled o.label.
     Whole numbers are labelled; o.fr labels every tick with its fraction. */
  const nl = (d, wholes, pt, o = {}) => {
    const W = o.w || (wholes > 1 ? 340 : 280), x0 = 18, x1 = W - 18, y = 30, n = d * wholes, step = (x1 - x0) / n;
    let b = `<line x1="4" y1="${y}" x2="${W - 4}" y2="${y}" stroke="${LN}" stroke-width="2"/>`;
    for (let i = 0; i <= n; i++) {
      const x = x0 + i * step, whole = i % d === 0;
      b += `<line x1="${x}" y1="${y - (whole ? 9 : 6)}" x2="${x}" y2="${y + (whole ? 9 : 6)}" stroke="${LN}" stroke-width="2"/>`;
      if (whole) b += `<text x="${x}" y="${y + 26}" font-size="14" text-anchor="middle" fill="${LN}" font-family="Nunito,Arial" font-weight="700">${i / d}</text>`;
      else if (o.fr) b += `<text x="${x}" y="${y + 26}" font-size="11" text-anchor="middle" fill="${LN}" font-family="Nunito,Arial">${i}/${d}</text>`;
    }
    if (pt != null) {
      const x = x0 + pt * step;
      b += `<circle cx="${x}" cy="${y}" r="6" fill="#ff5c8a" stroke="${LN}" stroke-width="1.5"/>`;
      if (o.label) b += `<text x="${x}" y="${y - 13}" font-size="14" text-anchor="middle" fill="#ff5c8a" font-family="Nunito,Arial" font-weight="800">${o.label}</text>`;
    }
    return svg(W, 62, b);
  };
  /* row of k whole shapes (each one whole) */
  const wholes = (k, kind = "sq") => {
    let b = "";
    for (let i = 0; i < k; i++) {
      const x = 4 + i * 46;
      b += kind === "sq" ? `<rect x="${x}" y="4" width="38" height="38" rx="4" fill="${SH}" stroke="${LN}" stroke-width="2"/>`
                         : `<circle cx="${x + 19}" cy="23" r="19" fill="${SH}" stroke="${LN}" stroke-width="2"/>`;
    }
    return svg(k * 46 + 4, 46, b);
  };
  /* a rectangle cut into 4 parts that are NOT equal (two thin strips on the left, two halves on the right) – p. 6 #12 */
  const unequal4 = svg(244, 64, `<rect x="2" y="2" width="240" height="60" fill="#fff" stroke="${LN}" stroke-width="2"/>
    <line x1="122" y1="2" x2="122" y2="62" stroke="${LN}" stroke-width="2"/><line x1="2" y1="32" x2="122" y2="32" stroke="${LN}" stroke-width="2"/>
    <line x1="182" y1="2" x2="182" y2="62" stroke="${LN}" stroke-width="2"/>`);
  /* a circle cut by 3 straight lines into 4 strips of different sizes – p. 6 #8 */
  const circleStrips = svg(100, 100, `<circle cx="50" cy="50" r="46" fill="#fff" stroke="${LN}" stroke-width="2"/>
    <line x1="12" y1="24" x2="88" y2="24" stroke="${LN}" stroke-width="2"/><line x1="4" y1="50" x2="96" y2="50" stroke="${LN}" stroke-width="2"/>
    <line x1="12" y1="76" x2="88" y2="76" stroke="${LN}" stroke-width="2"/>`);
  /* square cut into 4 by its diagonals, 4 equal triangles */
  const diag4 = svg(100, 100, `<rect x="4" y="4" width="92" height="92" fill="#fff" stroke="${LN}" stroke-width="2"/>
    <line x1="4" y1="4" x2="96" y2="96" stroke="${LN}" stroke-width="2"/><line x1="96" y1="4" x2="4" y2="96" stroke="${LN}" stroke-width="2"/>`);

  // shared mini-lessons
  const equal = M("Equal parts", `Parts are <b>equal</b> when each part has the <b>same area</b>. The number of equal parts gives the name: 2 halves, 3 thirds, 4 fourths, 6 sixths, 8 eighths.`,
    `A rectangle is cut into 6 same-size parts.`, [`Count the parts: 6`, `Check: every part has the same area`, `6 equal parts are sixths`], "sixths");
  const frac = M("Naming a fraction", `The <b>denominator</b> (bottom) counts all the equal parts in the whole. The <b>numerator</b> (top) counts the parts you are talking about.`,
    `3 of 8 equal parts are shaded.`, [`All equal parts: 8 → denominator`, `Shaded parts: 3 → numerator`], f(3, 8));
  const unit = M("Unit fractions", `A <b>unit fraction</b> names ONE equal part. Its numerator is 1: ${f(1, 2)}, ${f(1, 3)}, ${f(1, 4)}, ${f(1, 6)}, ${f(1, 8)}.`,
    `A whole is cut into 6 equal parts.`, [`One part out of 6`, `Write 1 over 6`], f(1, 6));
  const line = M("Fractions on a number line", `The distance from 0 to 1 is one whole. Cut it into equal intervals (the denominator), then count intervals from 0 (the numerator).`,
    `Locate ${f(3, 4)}.`, [`Cut 0 to 1 into 4 equal intervals`, `Start at 0 and count 3 intervals`, `Mark the point`], f(3, 4));
  const one = M("One whole as a fraction", `A fraction equals 1 when the numerator and the denominator are the <b>same</b>: all the equal parts are counted.`,
    `Is ${f(6, 6)} equal to 1?`, [`6 parts counted`, `6 parts in the whole`, `All the parts → one whole`], "Yes");
  const whole = M("Whole numbers as fractions", `A whole number can be written with a denominator of <b>1</b>. Each whole is 1 equal part, and the numerator counts the wholes.`,
    `Write 3 as a fraction.`, [`3 wholes`, `Each whole is 1 part`], f(3, 1));
  const more = M("Fractions greater than 1", `Keep the intervals the same size after 1 and keep counting from 0. A fraction is greater than 1 when its numerator is greater than its denominator.`,
    `Thirds after 1`, [`${f(3, 3)} = 1`, `the next third is ${f(4, 3)}`, `then ${f(5, 3)}, then ${f(6, 3)} = 2`], f(4, 3));

  Object.assign(window.LESSONS, {
    "g3/7-1": L("7-1", "Partition Shapes into Equal Parts", "Equal Parts", "3071", "pp. 3–6",
      { a: "#7c3aed", b: "#c084fc", soft: "#f5efff", ink: "#3b0764" }, "🚩", "I can partition shapes into parts with equal areas.", [
      Q(`Arun partitions his rectangular flag into 4 equal parts. What are the parts called?${bar(4, 0)}`, ["Fourths", "Halves", "Sixths", "Eighths"], equal, `4 equal parts are called fourths.`, 4),
      Q(`What does it mean for the parts of a shape to be <b>equal</b>?`, ["Each part has the same area", "Each part has the same color", "There are exactly 4 parts", "The parts are all triangles"], equal, `Shapes have equal parts when each part has the same area.`, 4),
      Q(`How many equal parts are <b>sixths</b>?`, ["6", "4", "8", "3"], equal, `Sixths are 6 equal parts.`, 4),
      Q(`This rectangle is partitioned into equal parts. What are they called?${bar(8, 0)}`, ["Eighths", "Sixths", "Fourths", "Halves"], equal, `There are 8 equal parts, so they are eighths.`, 4),
      Q(`What does it mean to <b>partition</b> a shape?`, ["To divide it into parts", "To color it in", "To measure its sides", "To turn it around"], equal, `Partition means divide a shape into parts.`, 4),
      Q(`A square is cut along both diagonals. Are the 4 parts fourths?${diag4}`, ["Yes, the 4 triangles have equal areas", "No, triangles cannot be fourths", "No, there should be 8 parts", "Yes, because there are 4 corners"], equal, `The two diagonals make 4 triangles with the same area, so each is one fourth.`, 4),
      Q(`Work Together: Can a shape be partitioned into fourths in more than one way?`, ["Yes, as long as the 4 parts have equal areas", "No, there is only one way", "Only if the shape is a circle", "Only if the parts are squares"], equal, `There are many ways to partition a shape. Any way is correct if the parts have equal areas.`, 4),
      Q(`Wendy partitions three same-size rectangles into 4, 6 and 8 equal parts. What happens to the size of each part as the number of parts increases?`, ["Each part gets smaller", "Each part gets bigger", "The parts stay the same size", "The rectangles get bigger"], equal, `The whole stays the same, so cutting it into more parts makes each part smaller.`, 5),
      Q(`Kelly cuts a circle into 4 parts like this. She says it shows fourths. Do you agree?${circleStrips}`, ["No, the 4 parts do not have equal areas", "Yes, there are 4 parts", "Yes, the lines are straight", "No, a circle cannot show fourths"], equal, `The middle strips are bigger than the top and bottom strips, so the parts are not equal. They are not fourths.`, 6),
      Q(`Paul partitions a rectangle into 4 parts like this. Are the parts equal?${unequal4}`, ["No, the 2 parts on the left are smaller than the 2 on the right", "Yes, there are 4 parts", "Yes, they are all rectangles", "No, there should be 6 parts"], equal, `The left half is cut into 2 small parts, but the right half is cut into 2 bigger parts. The areas are different.`, 6),
      Q(`A shape is partitioned into 3 equal parts. What are the parts called?${pie(3, 0)}`, ["Thirds", "Threes", "Halves", "Sixths"], equal, `3 equal parts are called thirds.`, 6),
      Q(`Which shape is partitioned into <b>halves</b>?`, ["A rectangle cut into 2 equal parts", "A rectangle cut into 2 unequal parts", "A circle cut into 4 equal parts", "A square cut into 3 equal parts"], equal, `Halves are 2 equal parts.`, 4),
      Q(`A baker shares a tray equally among 4 children. How should the tray be partitioned?`, ["Into 4 equal parts", "Into 4 parts of any size", "Into 2 equal parts", "Into 8 unequal parts"], equal, `Equal sharing among 4 children means 4 equal parts, or fourths.`, 4),
      Q(`Two same-size flags are cut into 4 equal parts and 8 equal parts. Which flag has the smaller parts?`, ["The flag with 8 parts", "The flag with 4 parts", "They are the same size", "You cannot tell"], equal, `The same whole cut into more parts gives smaller parts.`, 5),
      Q(`How can you partition a shape into equal parts?`, ["Draw lines so every part has the same area", "Draw any 4 lines", "Color each part a different color", "Make every part a triangle"], equal, `Equal parts must have the same area, even if their shapes look different.`, 6)
    ]),

    "g3/7-2": L("7-2", "Understand Fractions", "Understand Fractions", "3072", "pp. 7–10",
      { a: "#f97316", b: "#fbbf24", soft: "#fff5e8", ink: "#7c2d12" }, "🥞", "I can represent and name equal parts of a whole as fractions.", [
      Q(`Maya cuts her pancake into 6 equal parts. What fraction names ONE part?${pie(6, 1)}`, [f(1, 6), f(6, 1), f(1, 5), f(6, 6)], unit, `One of 6 equal parts is ${f(1, 6)}.`, 8),
      Q(`Maya has 4 of the 6 parts of her pancake left. What fraction of the pancake is left?${pie(6, 4)}`, [f(4, 6), f(6, 4), f(2, 6), f(4, 10)], frac, `4 parts are counted out of 6 equal parts: ${f(4, 6)}.`, 8),
      Q(`In the fraction ${f(4, 6)}, what does the 6 tell you?`, ["The number of equal parts in the whole", "The number of parts being counted", "The number of parts left over", "The size of the pancake"], frac, `The denominator, 6, is the total number of equal parts in the whole.`, 8),
      Q(`Why is ${f(1, 6)} a <b>unit fraction</b>?`, ["Its numerator is 1", "Its denominator is 6", "It is less than 1", "It has two numbers"], unit, `A unit fraction has a numerator of 1. It names one equal part.`, 8),
      Q(`Does the shaded part of the rectangle represent ${f(3, 8)} of the whole?${bar(8, 3)}`, ["Yes, 3 of the 8 equal parts are shaded", "No, it shows " + f(8, 3), "No, it shows " + f(3, 5), "No, 5 parts are not shaded"], frac, `There are 8 equal parts and 3 are shaded, so it shows ${f(3, 8)}.`, 8),
      Q(`What unit fraction is represented by each part of the circle?${pie(2, 0)}`, [f(1, 2), f(2, 1), f(1, 1), f(2, 2)], unit, `The circle has 2 equal parts, so each part is ${f(1, 2)}.`, 9),
      Q(`What unit fraction is represented by each part of the rectangle?${bar(3, 0, { w: 150 })}`, [f(1, 3), f(3, 1), f(1, 4), f(3, 3)], unit, `3 equal parts, so each part is ${f(1, 3)}.`, 9),
      Q(`What fraction is represented by the shaded part?${bar(6, 2)}`, [f(2, 6), f(6, 2), f(4, 6), f(2, 4)], frac, `2 of the 6 equal parts are shaded: ${f(2, 6)}.`, 9),
      Q(`What fraction is represented by the shaded part?${pie(8, 7)}`, [f(7, 8), f(1, 8), f(8, 7), f(7, 7)], frac, `7 of the 8 equal parts are shaded: ${f(7, 8)}.`, 9),
      Q(`What fraction of this circle is <b>NOT</b> shaded?${pie(3, 1)}`, [f(2, 3), f(1, 3), f(3, 2), f(3, 3)], frac, `1 of 3 parts is shaded, so 2 of 3 parts are not shaded: ${f(2, 3)}.`, 9),
      Q(`What fraction is represented by the shaded part?${pie(6, 5)}`, [f(5, 6), f(1, 6), f(6, 5), f(5, 5)], frac, `5 of the 6 equal parts are shaded: ${f(5, 6)}.`, 9),
      Q(`Carrie's jewelry tray has 8 equal spaces. 3 spaces have earrings. She says ${f(3, 5)} of the tray is filled. Do you agree?`, [`No, the tray has 8 spaces, so ${f(3, 8)} is filled`, `Yes, ${f(3, 5)} is correct`, `No, ${f(5, 8)} is filled`, `No, ${f(8, 3)} is filled`], frac, `The denominator must count ALL the equal spaces: 8. Three are filled, so ${f(3, 8)}.`, 10),
      Q(`A pupil sees 3 shaded parts out of 8 equal parts and writes ${f(8, 3)}. What is the correct fraction?`, [f(3, 8), f(8, 3), f(5, 8), f(3, 5)], frac, `The numerator (top) counts the shaded parts and the denominator (bottom) counts all parts: ${f(3, 8)}.`, 10),
      Q(`To show ${f(2, 3)} on a circle cut into 3 equal parts, how many parts should you shade?`, ["2", "3", "1", "5"], frac, `The numerator, 2, tells how many of the 3 equal parts to shade.`, 10),
      Q(`What happens to the size of the parts as the denominator gets bigger?`, ["The parts get smaller", "The parts get bigger", "The parts stay the same", "The whole gets bigger"], unit, `A bigger denominator means the same whole is cut into more parts, so each part is smaller.`, 8)
    ]),

    "g3/7-3": L("7-3", "Represent Fractions on a Number Line", "Fractions on a Number Line", "3073", "pp. 13–16",
      { a: "#0ea5e9", b: "#67e8f9", soft: "#e9f8ff", ink: "#0c4a6e" }, "🚶", "I can locate and name fractions on a number line.", [
      Q(`Brice walked ${f(3, 4)} of the path to school. Into how many equal intervals should you partition the number line from 0 to 1?`, ["4", "3", "7", "1"], line, `The denominator, 4, tells how many equal intervals make one whole.`, 14),
      Q(`What fraction does point A represent?${nl(4, 1, 3, { label: "A" })}`, [f(3, 4), f(4, 3), f(1, 4), f(3, 5)], line, `0 to 1 is cut into 4 equal intervals. A is 3 intervals from 0: ${f(3, 4)}.`, 14),
      Q(`On a number line, what does the distance from 0 to 1 represent?`, ["One whole", "One half", "One interval", "Zero"], line, `The distance from 0 to 1 is one whole.`, 14),
      Q(`Where would you place ${f(3, 6)} on a number line from 0 to 1?`, ["Count 3 of the 6 equal intervals from 0", "Count 6 intervals from 0", "Put it at 3", "Count 3 intervals from 1"], line, `Cut 0 to 1 into 6 equal intervals and count 3 from 0. That is halfway between 0 and 1.`, 14),
      Q(`What fraction does point A represent?${nl(6, 1, 4, { label: "A" })}`, [f(4, 6), f(4, 5), f(2, 6), f(6, 4)], line, `There are 6 equal intervals. A is 4 intervals from 0: ${f(4, 6)}.`, 15),
      Q(`What fraction does point A represent?${nl(8, 1, 3, { label: "A" })}`, [f(3, 8), f(3, 9), f(5, 8), f(8, 3)], line, `Count the intervals, not the tick marks: 8 intervals. A is 3 from 0: ${f(3, 8)}.`, 15),
      Q(`What fraction does point A represent?${nl(3, 1, 2, { label: "A" })}`, [f(2, 3), f(2, 4), f(1, 3), f(3, 2)], line, `3 equal intervals. A is 2 intervals from 0: ${f(2, 3)}.`, 15),
      Q(`To locate ${f(5, 6)}, how many intervals do you count from 0?`, ["5", "6", "1", "11"], line, `The numerator, 5, tells how many intervals to count from 0.`, 15),
      Q(`Rhea placed point B on the number line. What fraction is represented by point B?${nl(6, 1, 4, { label: "B" })}`, [f(4, 6), f(5, 6), f(4, 7), f(2, 6)], line, `0 to 1 is cut into 6 equal intervals and B is 4 intervals from 0.`, 15),
      Q(`How would you represent ${f(3, 8)} on a number line?`, ["Cut 0 to 1 into 8 equal intervals and count 3 from 0", "Cut 0 to 1 into 3 intervals and count 8", "Put a point at 3", "Cut 0 to 1 into 11 intervals"], line, `Denominator 8 → 8 equal intervals; numerator 3 → count 3 from 0.`, 16),
      Q(`Julie's rope is cut into 8 equal sections. She climbs to the end of the 5th section. What fraction of the rope does she climb?`, [f(5, 8), f(8, 5), f(3, 8), f(5, 5)], line, `5 of the 8 equal sections: ${f(5, 8)}.`, 16),
      Q(`A rocket is ${f(3, 6)} of the way from Earth (0) to the moon (1). Where is the rocket?`, ["Halfway between Earth and the moon", "At the moon", "Just after Earth", "Past the moon"], line, `${f(3, 6)} is 3 of 6 equal intervals, which is halfway.`, 16),
      Q(`Brice has run ${f(1, 2)} of a race. Cassie has run ${f(4, 6)}. Who is ahead?${nl(6, 1, 4, { label: "C", w: 300 })}`, ["Cassie", "Brice", "They are tied", "You cannot tell"], line, `${f(1, 2)} is the same point as ${f(3, 6)}. ${f(4, 6)} is one more sixth along, so Cassie is ahead.`, 16),
      Q(`A pupil counts 5 tick marks from 0 to 1 (including 0 and 1) and says the parts are fifths. Is that right?`, ["No, 5 tick marks make 4 intervals, so the parts are fourths", "Yes, 5 marks means fifths", "No, they are sixths", "No, they are thirds"], line, `Count the spaces between the marks, not the marks. 5 marks make 4 equal intervals.`, 16),
      Q(`Is ${f(3, 4)} closer to 0 or to 1 on the number line?`, ["Closer to 1", "Closer to 0", "Exactly in the middle", "It is past 1"], line, `${f(3, 4)} is 3 of 4 intervals from 0, so only 1 interval away from 1.`, 15)
    ]),

    "g3/7-4": L("7-4", "Represent One Whole as a Fraction", "One Whole", "3074", "pp. 17–20",
      { a: "#16a34a", b: "#86efac", soft: "#ecfdf3", ink: "#14532d" }, "🍕", "I can represent one whole using fractions.", [
      Q(`Tess counts thirds on a number line: ${f(1, 3)}, ${f(2, 3)}, ${f(3, 3)}. Which number is at the same point as ${f(3, 3)}?${nl(3, 1, 3, { fr: true })}`, ["1", "0", "3", f(1, 3)], one, `${f(3, 3)} and 1 are at the same point, so ${f(3, 3)} = 1.`, 18),
      Q(`Six ${f(1, 6)} fraction tiles fit exactly under a 1-whole tile. What does this show?`, [`${f(6, 6)} = 1`, `${f(1, 6)} = 1`, `${f(6, 1)} = 1`, `${f(6, 6)} = 6`], one, `6 sixths cover the whole, so ${f(6, 6)} = 1.`, 18),
      Q(`When is a fraction equal to 1?`, ["When the numerator and denominator are the same", "When the numerator is 1", "When the denominator is 1", "When the numerator is bigger"], one, `A fraction equals 1 when the numerator and denominator represent the same number of parts.`, 18),
      Q(`Tyler counts: "one-sixth, two-sixths, three-sixths, four-sixths, five-sixths, one." Is his counting correct?`, [`Yes, six-sixths is one whole`, `No, he should say six-sixths, not one`, `No, he skipped a number`, `No, five-sixths is one whole`], one, `After ${f(5, 6)} comes ${f(6, 6)}, which equals 1. Tyler can say "one".`, 18),
      Q(`What fraction represents the shaded part?${pie(8, 8)}`, [f(8, 8), f(1, 8), f(8, 1), f(7, 8)], one, `All 8 of the 8 equal parts are shaded: ${f(8, 8)} = 1.`, 19),
      Q(`What fraction represents the shaded part?${bar(6, 6)}`, [f(6, 6), f(1, 6), f(6, 1), f(5, 6)], one, `All 6 equal parts are shaded: ${f(6, 6)} = 1.`, 19),
      Q(`What fraction represents the shaded part?${pie(4, 4)}`, [f(4, 4), f(1, 4), f(4, 1), f(3, 4)], one, `All 4 equal parts are shaded: ${f(4, 4)} = 1.`, 19),
      Q(`Label the number line. What fraction is at 1?${nl(4, 1, 4)}`, [f(4, 4), f(1, 4), f(3, 4), f(4, 1)], one, `0 to 1 has 4 equal intervals, so 1 is the 4th fourth: ${f(4, 4)}.`, 19),
      Q(`Label the number line. What fraction is at 1?${nl(2, 1, 2)}`, [f(2, 2), f(1, 2), f(2, 1), f(1, 1)], one, `0 to 1 has 2 equal intervals, so 1 = ${f(2, 2)}.`, 19),
      Q(`Which fraction is equal to 1?`, [f(3, 3), f(3, 4), f(1, 2), f(6, 8)], one, `Only ${f(3, 3)} has the same numerator and denominator.`, 19),
      Q(`Which fraction is NOT equal to 1?`, [f(6, 8), f(2, 2), f(4, 4), f(3, 3)], one, `${f(6, 8)} is 6 of 8 parts. Two eighths are missing, so it is less than 1.`, 19),
      Q(`The Harvey family eats ${f(6, 6)} of a pizza. How much pizza is left?`, ["None, they ate the whole pizza", f(1, 6) + " of the pizza", "6 pieces", "Half the pizza"], one, `${f(6, 6)} = 1 whole pizza, so nothing is left.`, 20),
      Q(`Haley studies every part of a map cut into 8 equal parts. What fraction of the map has she studied?`, [f(8, 8), f(1, 8), f(8, 1), f(7, 8)], one, `She studied all 8 of the 8 parts: ${f(8, 8)} = 1 whole map.`, 20),
      Q(`A pupil says ${f(6, 6)} means six wholes. Is that right?`, [`No, ${f(6, 6)} is 6 equal parts of ONE whole, so it equals 1`, "Yes, the numerator is 6", "No, it means 12 wholes", `No, it means ${f(1, 6)}`], one, `The 6 equal parts all belong to one whole, so ${f(6, 6)} = 1.`, 20),
      Q(`Complete: 1 = <b>?</b> / 3`, ["3", "1", "6", "0"], one, `${f(3, 3)} = 1, because all 3 thirds make one whole.`, 19)
    ]),

    "g3/7-5": L("7-5", "Represent Whole Numbers as Fractions", "Whole Numbers as Fractions", "3075", "pp. 21–24",
      { a: "#db2777", b: "#f9a8d4", soft: "#fff0f6", ink: "#831843" }, "🍘", "I can write whole numbers as fractions.", [
      Q(`Elijah has 3 crackers. Each cracker is one whole. Which fraction represents 3?`, [f(3, 1), f(1, 3), f(3, 3), f(1, 1)], whole, `3 wholes, each 1 part: 3 = ${f(3, 1)}.`, 22),
      Q(`In ${f(3, 1)}, what does the denominator 1 tell you?`, ["Each whole is 1 equal part", "There is 1 cracker", "The fraction is less than 1", "There are 3 parts in each whole"], whole, `The denominator 1 means each whole has 1 equal part. The numerator counts the wholes.`, 22),
      Q(`Which fraction is equal to 6?`, [f(6, 1), f(1, 6), f(6, 6), f(6, 0)], whole, `6 wholes = ${f(6, 1)}.`, 22),
      Q(`Show 7 as a fraction.`, [f(7, 1), f(1, 7), f(7, 7), f(7, 0)], whole, `7 = ${f(7, 1)}.`, 22),
      Q(`Each shape is one whole. What fraction represents the number of shapes?${wholes(4)}`, [f(4, 1), f(1, 4), f(4, 4), f(1, 1)], whole, `4 whole shapes: 4 = ${f(4, 1)}.`, 23),
      Q(`Each shape is one whole. What fraction represents the number of shapes?${wholes(5, "c")}`, [f(5, 1), f(1, 5), f(5, 5), f(5, 0)], whole, `5 whole circles: 5 = ${f(5, 1)}.`, 23),
      Q(`Which fraction is equal to a whole number?`, [f(7, 1), f(7, 8), f(3, 4), f(5, 6)], whole, `${f(7, 1)} = 7. The others are less than 1.`, 23),
      Q(`Lin has 2 blocks of cheese. How can you write the number of blocks as a fraction?`, [f(2, 1), f(1, 2), f(2, 2), f(1, 1)], whole, `2 whole blocks: 2 = ${f(2, 1)}.`, 23),
      Q(`Is ${f(1, 3)} less than or greater than ${f(3, 1)}?`, [`Less than, because ${f(1, 3)} is part of one whole and ${f(3, 1)} = 3`, "Greater than", "They are equal", "You cannot compare them"], whole, `${f(1, 3)} is less than 1, but ${f(3, 1)} = 3.`, 23),
      Q(`Use the digits 1, 3, 4, 5. Which fraction makes ? / ? = 4 true?`, [f(4, 1), f(1, 4), f(4, 4), f(5, 4)], whole, `${f(4, 1)} = 4.`, 24),
      Q(`Haley has learned about ${f(7, 1)} kinds of stars. How many kinds is that?`, ["7", "1", f(1, 7), "8"], whole, `${f(7, 1)} = 7.`, 24),
      Q(`A shelf holds 8 books. Each book is one whole. Which fraction shows the number of books?`, [f(8, 1), f(1, 8), f(8, 8), f(1, 1)], whole, `8 = ${f(8, 1)}.`, 24),
      Q(`There are 4 stars, and each star is 1 whole. Why is the number of stars NOT ${f(1, 4)}?`, [`${f(1, 4)} is one part of one whole, but there are 4 wholes, so it is ${f(4, 1)}`, `It is ${f(1, 4)}`, `It is ${f(4, 4)}`, "Because stars cannot be fractions"], whole, `${f(1, 4)} is less than 1. Four whole stars are 4 = ${f(4, 1)}.`, 24),
      Q(`What whole number does ${f(9, 1)} represent?`, ["9", "1", "10", f(1, 9)], whole, `${f(9, 1)} = 9 wholes.`, 23),
      Q(`Why is a fraction with a denominator of 1 equal to a whole number?`, ["Each whole is 1 part, so the numerator counts whole units", "Because 1 is the smallest number", "Because the numerator is always 1", "It is not equal to a whole number"], whole, `With denominator 1, each part is a whole, so the numerator is the number of wholes.`, 24)
    ]),

    "g3/7-6": L("7-6", "Represent a Fraction Greater Than One on a Number Line", "Fractions Greater Than 1", "3076", "pp. 25–28",
      { a: "#ea580c", b: "#fdba74", soft: "#fff4ec", ink: "#7c2d12" }, "🏃", "I can represent fractions greater than one on a number line.", [
      Q(`A race has water stops every ${f(1, 3)} mile. Marcus stopped after the 1-mile mark but before the 2-mile mark. Which distance could he have run?`, [f(4, 3) + " mile", f(2, 3) + " mile", f(3, 3) + " mile", f(6, 3) + " mile"], more, `Between 1 (${f(3, 3)}) and 2 (${f(6, 3)}) are ${f(4, 3)} and ${f(5, 3)}.`, 26),
      Q(`On a number line counting thirds, what fraction is at the 2-mile mark?${nl(3, 2, null, { fr: true })}`, [f(6, 3), f(2, 3), f(3, 2), f(5, 3)], more, `Count thirds from 0: 6 thirds reach 2, so 2 = ${f(6, 3)}.`, 26),
      Q(`How can you tell a fraction is greater than 1?`, ["Its numerator is greater than its denominator", "Its denominator is greater than its numerator", "Its numerator is 1", "Its denominator is 1"], more, `Fractions greater than 1 have a numerator greater than the denominator.`, 26),
      Q(`What fraction does point A represent? Each whole is cut into 8 equal parts.${nl(8, 2, 12, { label: "A" })}`, [f(12, 8), f(4, 8), f(12, 16), f(8, 12)], more, `Count eighths from 0: 8 reach 1, and 4 more reach A. A = ${f(12, 8)}.`, 26),
      Q(`What fraction is at the first tick mark after 1?${nl(2, 3, 3, { label: "?" })}`, [f(3, 2), f(1, 2), f(2, 3), f(3, 3)], more, `Halves: ${f(1, 2)}, ${f(2, 2)} = 1, then ${f(3, 2)}.`, 27),
      Q(`Which fraction is greater than 1?`, [f(6, 4), f(1, 2), f(4, 6), f(3, 8)], more, `${f(6, 4)}: 6 fourths is more than 4 fourths (1 whole).`, 27),
      Q(`Which fraction is greater than 1?`, [f(8, 3), f(3, 8), f(2, 2), f(4, 6)], more, `8 > 3, so ${f(8, 3)} is greater than 1. ${f(2, 2)} is equal to 1, not greater.`, 27),
      Q(`Is ${f(6, 6)} less than, equal to or greater than 1?`, ["Equal to 1", "Less than 1", "Greater than 1", "Equal to 6"], more, `Numerator and denominator are the same, so ${f(6, 6)} = 1.`, 27),
      Q(`Emily's goal is to walk her dog more than 1 mile. She walked ${f(7, 8)} mile. Did she meet her goal?`, [`No, ${f(7, 8)} is less than 1`, "Yes, 7 is a big number", `Yes, ${f(7, 8)} is more than 1`, `No, ${f(7, 8)} is exactly 1`], more, `7 < 8, so ${f(7, 8)} is less than 1 mile. She did not meet her goal.`, 28),
      Q(`What fraction does the point represent?${nl(3, 2, 5)}`, [f(5, 3), f(2, 3), f(5, 6), f(3, 5)], more, `Thirds: count 5 intervals from 0 to the point, so ${f(5, 3)}.`, 28),
      Q(`What fraction does the point represent?${nl(4, 2, 5)}`, [f(5, 4), f(1, 4), f(5, 8), f(4, 5)], more, `Fourths: 4 intervals reach 1, and 1 more reaches the point: ${f(5, 4)}.`, 28),
      Q(`What fraction does the point represent?${nl(6, 2, 3)}`, [f(3, 6), f(3, 12), f(6, 3), f(4, 6)], more, `Sixths: the point is 3 intervals from 0, which is ${f(3, 6)}. It is less than 1.`, 28),
      Q(`Jorge's dresser is ${f(7, 2)} feet long. Will it fit along a wall that is 4 feet long?`, [`Yes, ${f(7, 2)} is 3 and a half feet, which is less than 4 = ${f(8, 2)}`, "No, 7 is more than 4", `No, ${f(7, 2)} is 7 feet`, "You cannot tell"], more, `Count halves: 4 feet = ${f(8, 2)}. ${f(7, 2)} is one half less, so it fits.`, 28),
      Q(`A pupil labels the first third-size step after 1 as ${f(1, 3)}. What should it be?`, [f(4, 3), f(1, 3), f(2, 3), f(3, 4)], more, `Keep counting thirds from 0: ${f(3, 3)} = 1, so the next one is ${f(4, 3)}.`, 28),
      Q(`A walker goes five ${f(1, 4)}-mile intervals from the start. How far does the walker go?`, [f(5, 4) + " mile", f(4, 5) + " mile", f(1, 4) + " mile", "5 miles"], more, `5 fourths = ${f(5, 4)} mile, which is more than 1 mile.`, 27)
    ])
  });
})();
