/* Grade 3 · Reveal Math · Unit 12: Measurement and Data (Lessons 12-1 to 12-11)
   Questions follow the Student Edition (Vol. 2, pp. 187–232). First choice is correct (shuffled on screen).
   Pictures: clock() from g3kit.js, plus beaker, picture graph, bar graph, ruler and line plot below. */
(function () {
  const { svg, clock } = window.G3;
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) =>
    ({ num, grade: 3, topic: 12, title, short, pin, pages, theme, icon, goal, questions });
  const X = "×", D = "÷", LN = "#1d2346", F = 'font-family="Nunito,Arial"';
  const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 12}" text-anchor="${o.a || "middle"}" fill="${o.fill || LN}" ${F} font-weight="${o.w || 700}">${s}</text>`;

  /* beaker marked every `step` up to `max` (unit u), filled to `val` */
  const beaker = (max, step, val, u) => {
    const H = 150, top = 12, bot = top + H, x = 40, W = 90, n = max / step;
    const fy = bot - (val / max) * H;
    let b = `<rect x="${x}" y="${fy}" width="${W}" height="${bot - fy}" fill="#7dd3fc"/>`;
    b += `<path d="M${x} ${top - 6} L${x} ${bot} L${x + W} ${bot} L${x + W} ${top - 6}" fill="none" stroke="${LN}" stroke-width="3"/>`;
    for (let i = 1; i <= n; i++) { const y = bot - (i * H) / n; b += `<line x1="${x + W - 22}" y1="${y}" x2="${x + W}" y2="${y}" stroke="${LN}" stroke-width="2"/>` + t(x + W + 6, y + 4, `${i * step} ${u}`, { a: "start", size: 12 }); }
    return svg(190, 172, b, 1.2);
  };
  /* picture graph as an HTML table */
  const pgraph = (title, rows, icon, key) =>
    `<div class="qfig"><table style="border-collapse:collapse;font-size:16px;background:#fff;border:2px solid ${LN}">
      <tr><th colspan="2" style="background:${LN};color:#fff;padding:5px 10px">${title}</th></tr>
      ${rows.map(([lab, n]) => `<tr><td style="border:1px solid #cbd5e1;padding:5px 10px;font-weight:800">${lab}</td><td style="border:1px solid #cbd5e1;padding:5px 10px;letter-spacing:2px;min-width:170px">${icon.repeat(Math.floor(n))}${n % 1 ? `<span style="display:inline-block;width:.55em;overflow:hidden;vertical-align:bottom">${icon}</span>` : ""}</td></tr>`).join("")}
      <tr><td colspan="2" style="text-align:right;padding:4px 10px;font-size:14px">Key: ${icon} = ${key}</td></tr></table></div>`;
  /* vertical bar graph: data [[label, value]], axis 0..max by step */
  const bgraph = (title, data, max, step, o = {}) => {
    const H = 150, x0 = 44, y0 = 18 + H, bw = 40, gap = 22, W = x0 + data.length * (bw + gap) + 10;
    let b = t(W / 2, 12, title, { size: 13, w: 800 });
    for (let v = 0; v <= max; v += step) { const y = y0 - (v / max) * H; b += `<line x1="${x0}" y1="${y}" x2="${W - 6}" y2="${y}" stroke="#cbd5e1"/>` + t(x0 - 6, y + 4, v, { a: "end", size: 11 }); }
    data.forEach(([lab, v], i) => { const x = x0 + gap / 2 + i * (bw + gap), h = (v / max) * H; b += `<rect x="${x}" y="${y0 - h}" width="${bw}" height="${h}" fill="${o.color || "#1f8fa6"}"/>` + t(x + bw / 2, y0 + 15, lab, { size: 11 }); });
    b += `<line x1="${x0}" y1="${y0}" x2="${W - 6}" y2="${y0}" stroke="${LN}" stroke-width="2"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="18" stroke="${LN}" stroke-width="2"/>`;
    return svg(W, y0 + 24, b, 1.25);
  };
  /* inch ruler 0..len with quarter marks and an object of `q` quarter-inches */
  const ruler = (q, len = 4) => {
    const s = 60, x0 = 16, W = x0 * 2 + len * s;
    let b = `<rect x="${x0}" y="10" width="${(q / 4) * s}" height="22" rx="6" fill="#f59e0b" stroke="${LN}" stroke-width="1.5"/>`;
    b += `<rect x="4" y="38" width="${W - 8}" height="46" fill="#14335d" rx="3"/>`;
    for (let i = 0; i <= len * 4; i++) { const x = x0 + (i * s) / 4, h = i % 4 === 0 ? 16 : i % 2 === 0 ? 11 : 7; b += `<line x1="${x}" y1="38" x2="${x}" y2="${38 + h}" stroke="#fff" stroke-width="1.5"/>`; if (i % 4 === 0) b += t(x, 72, i / 4, { fill: "#fff", size: 13 }); }
    b += t(x0 + 2, 82, "inches", { fill: "#fff", size: 9, a: "start", w: 600 });
    return svg(W, 90, b, 1.35);
  };
  /* line plot: labels along the line, counts of Xs above each */
  const lplot = (labels, counts, title) => {
    const s = 46, x0 = 26, W = x0 * 2 + (labels.length - 1) * s, maxc = Math.max(...counts), y = 22 + maxc * 15;
    let b = `<line x1="6" y1="${y}" x2="${W - 6}" y2="${y}" stroke="${LN}" stroke-width="2"/>`;
    labels.forEach((lab, i) => { const x = x0 + i * s; b += `<line x1="${x}" y1="${y - 5}" x2="${x}" y2="${y + 5}" stroke="${LN}" stroke-width="2"/>` + t(x, y + 20, lab, { size: 12 }); for (let k = 0; k < counts[i]; k++) b += t(x, y - 9 - k * 15, "✕", { size: 13, fill: "#db2777" }); });
    b += t(W / 2, y + 38, title, { size: 12, w: 800 });
    return svg(W, y + 44, b, 1.3);
  };

  const liq = M("Liquid volume", `<b>Liquid volume</b> is the amount of liquid in a container. Use <b>milliliters (mL)</b> for small amounts and <b>liters (L)</b> for large amounts. 1 L = 1,000 mL.`,
    `The liquid is halfway between the 100 mL and 200 mL marks.`, [`Halfway between 100 and 200`, `is 150`], "150 mL");
  const liqEst = M("Estimate liquid volume", `Use everyday containers: a dropper ≈ 1 mL, a milk carton ≈ 240 mL, a water bottle ≈ 1 L. Then write an equation to solve.`,
    `10 pitchers, about 4 L each`, [`10 ${X} 4 = t`, `t = 40`], "about 40 L");
  const mass = M("Mass", `<b>Mass</b> is the amount of matter in an object. Use <b>grams (g)</b> and <b>kilograms (kg)</b>. 1 kg = 1,000 g. On a balance scale, add the gram weights that balance the object.`,
    `Weights: 100 g, 20 g, 20 g, 5 g`, [`100 + 20 + 20 + 5`, `= 145`], "145 grams");
  const massEst = M("Estimate mass", `Benchmarks: a paper clip ≈ 1 g, an apple ≈ 100 g, a book ≈ 1 kg. Write an equation to solve mass problems.`,
    `Soap ≈ 100 g, toothbrush ≈ 15 g. How much more?`, [`100 − 15 = d`, `d = 85`], "about 85 g");
  const time = M("Tell time to the minute", `Each number on the clock is 5 minutes. Count by 5s to the last number, then count on 1 minute for each tick mark.`,
    `Minute hand 3 ticks after the 6; hour hand past 9`, [`The 6 is 30 minutes`, `30 + 3 = 33`], "9:33");
  const elapsed = M("Elapsed time", `Use a clock or an open number line. Count on in friendly jumps (to the next 5 or 10, then by tens), and add the jumps.`,
    `8:15 to 8:48`, [`8:15 → 8:20 is 5 min`, `8:20 → 8:40 is 20 min`, `8:40 → 8:48 is 8 min`, `5 + 20 + 8 = 33`], "33 minutes");
  const pic = M("Scaled picture graphs", `The <b>key</b> shows the scale: how many each picture stands for. Multiply the number of pictures by the scale. Half a picture is half the scale.`,
    `Key: 1 book picture = 3 books. Nelson has 5 pictures.`, [`5 ${X} 3 = 15`], "15 books");
  const barg = M("Scaled bar graphs", `On a scaled bar graph each interval stands for more than 1. Read the top of the bar against the scale. Choose a scale that fits all the data.`,
    `Scale counts by 4. A bar ends at the 4th line.`, [`4, 8, 12, 16`], "16");
  const solve = M("Solve problems with graphs", `Read each value from the graph, then add or subtract. "How many more" means subtract.`,
    `Sandwiches 650; pizza 350 and soup 200`, [`350 + 200 = 550`, `650 − 550 = 100`], "100 more");
  const inch = M("Measure to ½ or ¼ inch", `Put one end of the object at 0. Find the nearest half-inch or quarter-inch mark at the other end. ${f(1, 2)} inch = ${f(2, 4)} inch.`,
    `The end is 3 marks past 1 on a ruler in fourths.`, [`1 inch`, `+ ${f(3, 4)} inch`], `1${f(3, 4)} inches`);
  const plot = M("Line plots", `A line plot shows data above a number line. Each X is one data point. Count the Xs above a value to see how many.`,
    `Xs: 3 above 9, 1 above 10`, [`3 + 1 = 4 data points`], "4");

  Object.assign(window.LESSONS, {
    "g3/12-1": L("12-1", "Measure Liquid Volume", "Liquid Volume", "3121", "pp. 187–190",
      { a: "#0ea5e9", b: "#7dd3fc", soft: "#e9f8ff", ink: "#0c4a6e" }, "🧃", "I can measure liquid volume in milliliters and liters.", [
      Q(`Jana thinks the tall glass has more juice. Both glasses are poured into the same measuring cup and each reaches 150 mL. Which glass had more?`, ["They had the same amount", "The tall glass", "The short glass", "You cannot tell"], liq, `Both are 150 mL, so they have the same liquid volume.`, 188),
      Q(`What is <b>liquid volume</b>?`, ["The amount of liquid in a container", "How tall a container is", "How heavy a container is", "The shape of a container"], liq, `The amount of liquid in a container is its liquid volume.`, 188),
      Q(`1 liter is equal to how many milliliters?`, ["1,000", "100", "10", "10,000"], liq, `1 L = 1,000 mL.`, 188),
      Q(`Which unit is best to measure a small amount of liquid, like a spoonful of medicine?`, ["Milliliters", "Liters", "Kilograms", "Meters"], liq, `Use milliliters for lesser amounts of liquid.`, 188),
      Q(`What is the liquid volume?${beaker(500, 100, 300, "mL")}`, ["300 mL", "200 mL", "400 mL", "3 L"], liq, `The liquid reaches the 300 mL mark.`, 189),
      Q(`What is the liquid volume?${beaker(5, 1, 2, "L")}`, ["2 liters", "3 liters", "1 liter", "20 liters"], liq, `The liquid reaches the 2 L mark.`, 189),
      Q(`What is the liquid volume?${beaker(50, 10, 20, "mL")}`, ["20 mL", "30 mL", "2 mL", "200 mL"], liq, `The liquid reaches the 20 mL mark.`, 189),
      Q(`What is the liquid volume?${beaker(400, 100, 150, "mL")}`, ["150 mL", "100 mL", "200 mL", "250 mL"], liq, `The liquid is halfway between 100 mL and 200 mL: 150 mL.`, 189),
      Q(`What is the liquid volume?${beaker(5, 1, 4, "L")}`, ["4 liters", "5 liters", "3 liters", "40 liters"], liq, `The liquid reaches the 4 L mark.`, 190),
      Q(`Alex's soup reaches halfway between the 300 mL and 400 mL marks. He says he has 400 mL. What should you tell him?`, ["He has about 350 mL, not 400 mL", "He is right", "He has 300 mL", "He has 3 liters"], liq, `Halfway between 300 and 400 is 350 mL.`, 189),
      Q(`Brayden's bottle is filled to a line with no label, between 200 mL and 300 mL, with one line in the middle. The water is at that middle line. How much water?`, ["250 mL", "200 mL", "300 mL", "225 mL"], liq, `The middle line between 200 and 300 is 250 mL.`, 190),
      Q(`You have two different glasses of water. How can you find which has more water?`, ["Pour each into the same measuring cup and compare", "Look at which glass is taller", "Look at which glass is wider", "Weigh the empty glasses"], liq, `Measuring both in milliliters lets you compare fairly.`, 190),
      Q(`Sameer drank 1 liter of water. Meredith drank 1,000 milliliters. Who drank more?`, ["They drank the same amount", "Sameer", "Meredith", "You cannot tell"], liq, `1 L = 1,000 mL.`, 190),
      Q(`Which unit would you use to measure the water in a bathtub?`, ["Liters", "Milliliters", "Grams", "Centimeters"], liq, `Use liters for greater amounts of liquid.`, 188),
      Q(`How much vegetable oil is in the container?${beaker(5, 1, 3, "L")}`, ["3 liters", "5 liters", "2 liters", "300 mL"], liq, `The oil reaches the 3 L mark.`, 188)
    ]),

    "g3/12-2": L("12-2", "Estimate and Solve Problems with Liquid Volume", "Liquid Volume Problems", "3122", "pp. 191–194",
      { a: "#0d9488", b: "#5eead4", soft: "#e8fbf8", ink: "#134e4a" }, "🐠", "I can estimate liquid volume and solve problems.", [
      Q(`Sawyer fills her fish tank with 10 pitchers of water. Each pitcher holds about 4 liters. About how many liters are in the tank?`, ["About 40 liters", "About 14 liters", "About 4 liters", "About 400 liters"], liqEst, `10 ${X} 4 = 40 liters.`, 192),
      Q(`About 4 water bottles of 1 liter fill a pitcher. About how much does the pitcher hold?`, ["4 liters", "1 liter", "40 liters", "400 mL"], liqEst, `4 ${X} 1 L = 4 L.`, 192),
      Q(`Which container holds about 1 liter?`, ["A large water bottle", "A medicine dropper", "A bathtub", "A teaspoon"], liqEst, `A large water bottle is a good benchmark for 1 liter.`, 192),
      Q(`What is the best estimate for a cup of tea?`, ["180 milliliters", "18 milliliters", "180 liters", "18 liters"], liqEst, `A cup holds a few hundred milliliters at most.`, 193),
      Q(`What is the best estimate for a bowl of soup?`, ["240 milliliters", "24 milliliters", "24 liters", "240 liters"], liqEst, `A bowl of soup is about the same as a milk carton.`, 193),
      Q(`What is the best estimate for a bathtub of water?`, ["300 liters", "3 liters", "300 milliliters", "30 milliliters"], liqEst, `A bathtub holds a very large amount, measured in liters.`, 193),
      Q(`What is the best estimate for a bucket of water?`, ["10 liters", "10 milliliters", "100 milliliters", "1,000 liters"], liqEst, `A bucket holds about 10 liters.`, 193),
      Q(`What is the best estimate for a bottle of ketchup?`, ["450 milliliters", "45 milliliters", "45 liters", "450 liters"], liqEst, `A ketchup bottle holds a few hundred milliliters.`, 193),
      Q(`Justin pours 95 mL of pineapple juice and 425 mL of cranberry juice into a pitcher. How much juice is in the pitcher?`, ["520 mL", "330 mL", "510 mL", "420 mL"], liqEst, `95 + 425 = 520 mL.`, 193),
      Q(`Bottle A has 235 mL of lotion and Bottle B has 475 mL. How much more is in Bottle B?`, ["240 mL", "710 mL", "250 mL", "230 mL"], liqEst, `475 − 235 = 240 mL.`, 194),
      Q(`Kim sells 3 liters of lemonade each day. How much does she sell in a week?`, ["21 liters", "10 liters", "7 liters", "30 liters"], liqEst, `1 week = 7 days: 7 ${X} 3 = 21 liters.`, 194),
      Q(`Wayne uses 40 liters of water for 10 tomato plants, the same for each. How much does each plant get?`, ["4 liters", "30 liters", "50 liters", "400 liters"], liqEst, `40 ${D} 10 = 4 liters.`, 194),
      Q(`Why is it helpful to know the liquid volume of everyday containers?`, ["They help you estimate other amounts", "They are always exactly 1 liter", "They show the mass", "It is not helpful"], liqEst, `Benchmarks like a 1-liter bottle help you estimate.`, 192),
      Q(`A jug holds 5 liters. Ana fills 3 jugs. How many liters is that?`, ["15 liters", "8 liters", "2 liters", "53 liters"], liqEst, `3 ${X} 5 = 15 liters.`, 194),
      Q(`What is the best estimate for a bottle of hand soap?`, ["200 milliliters", "20 liters", "200 liters", "2 milliliters"], liqEst, `A soap bottle is about the size of a cup.`, 193)
    ]),

    "g3/12-3": L("12-3", "Measure Mass", "Measure Mass", "3123", "pp. 195–198",
      { a: "#ca8a04", b: "#fde047", soft: "#fffbe6", ink: "#713f12" }, "⚖️", "I can measure mass in grams and kilograms.", [
      Q(`A baseball balances these gram weights: 100 g, 20 g, 20 g and 5 g. What is its mass?`, ["145 grams", "125 grams", "100 grams", "1,450 grams"], mass, `100 + 20 + 20 + 5 = 145 grams.`, 196),
      Q(`What is <b>mass</b>?`, ["The amount of matter in an object", "How long an object is", "How much liquid fits inside", "The size of an object"], mass, `Mass is the amount of matter in an object.`, 196),
      Q(`1 kilogram is equal to how many grams?`, ["1,000", "100", "10", "10,000"], mass, `1 kg = 1,000 g.`, 196),
      Q(`Tess uses a balance scale to find the mass of a marker. How does she know she has added the right weights?`, ["The scale is balanced, both sides level", "The marker side is lower", "The weights side is lower", "She uses all the weights"], mass, `When the two sides are level, the masses are equal.`, 196),
      Q(`A brick balances two 1 kg weights. What is its mass?`, ["2 kilograms", "1 kilogram", "2 grams", "11 kilograms"], mass, `1 + 1 = 2 kilograms.`, 197),
      Q(`A lightbulb balances three 10 g weights and one 5 g weight. What is its mass?`, ["35 grams", "30 grams", "15 grams", "40 grams"], mass, `10 + 10 + 10 + 5 = 35 grams.`, 197),
      Q(`An orange balances 100 g, 100 g, 50 g, 10 g and 1 g weights. What is its mass?`, ["261 grams", "251 grams", "160 grams", "2,611 grams"], mass, `100 + 100 + 50 + 10 + 1 = 261 grams.`, 197),
      Q(`A carrot balances 50 g, 10 g, 5 g, 1 g, 1 g and 1 g weights. What is its mass?`, ["68 grams", "66 grams", "65 grams", "78 grams"], mass, `50 + 10 + 5 + 1 + 1 + 1 = 68 grams.`, 197),
      Q(`How can you tell if a marker or a glue stick has more mass, without gram weights?`, ["Put them on the two sides of a balance scale; the lower side has more mass", "See which is longer", "See which is brighter", "You cannot tell"], mass, `A balance scale compares two masses directly.`, 198),
      Q(`Maeve says a balloon has more mass than a stapler because it is bigger. Do you agree?`, ["No, bigger objects do not always have more mass", "Yes, bigger means more mass", "Yes, balloons are heavy", "You cannot compare them"], mass, `A balloon is big but has very little matter; the stapler has more mass.`, 198),
      Q(`Faris measures the mass of a pencil. Which weight should he try first?`, ["A small gram weight, like 10 g", "1 kg", "500 g", "All of them at once"], mass, `A pencil is light, so start with small gram weights.`, 198),
      Q(`How can a balance scale show that two objects have the same mass?`, ["The two sides stay level", "One side goes down", "Both sides go down", "The scale spins"], mass, `Level sides mean equal masses.`, 198),
      Q(`Cherise has no gram weights, but each crayon has a mass of about 5 g. A toy balances 6 crayons. About what is its mass?`, ["About 30 grams", "About 6 grams", "About 11 grams", "About 5 grams"], mass, `6 ${X} 5 = 30 grams.`, 198),
      Q(`Which unit is best for the mass of a car?`, ["Kilograms", "Grams", "Milliliters", "Liters"], mass, `Use kilograms for objects with a large mass.`, 196),
      Q(`Which unit is best for the mass of a paper clip?`, ["Grams", "Kilograms", "Liters", "Meters"], mass, `A paper clip has a mass of about 1 gram.`, 196)
    ]),

    "g3/12-4": L("12-4", "Estimate and Solve Problems with Mass", "Mass Problems", "3124", "pp. 199–202",
      { a: "#16a34a", b: "#86efac", soft: "#ecfdf3", ink: "#14532d" }, "🍎", "I can estimate mass and solve problems.", [
      Q(`A toothbrush is about 15 g. A bar of soap is about 100 g. About how much more mass does the soap have?`, ["About 85 grams", "About 115 grams", "About 15 grams", "About 100 grams"], massEst, `100 − 15 = 85 grams.`, 200),
      Q(`Which object has a mass of about 1 gram?`, ["A paper clip", "An apple", "A book", "A bicycle"], massEst, `A paper clip ≈ 1 g, an apple ≈ 100 g, a book ≈ 1 kg.`, 200),
      Q(`Which object has a mass of about 1 kilogram?`, ["A thick book", "A paper clip", "A grape", "A feather"], massEst, `A thick book is about 1 kilogram.`, 200),
      Q(`What is the best estimate for the mass of a nickel?`, ["5 grams", "50 grams", "5 kilograms", "500 grams"], massEst, `A coin is light: about 5 grams.`, 201),
      Q(`What is the best estimate for the mass of a loaf of bread?`, ["500 grams", "50 grams", "5 kilograms", "5 grams"], massEst, `A loaf of bread is about 500 grams.`, 201),
      Q(`What is the best estimate for three oranges?`, ["600 grams", "6 grams", "6 kilograms", "60 kilograms"], massEst, `Each orange is about 200 grams.`, 201),
      Q(`What is the best estimate for a hamster?`, ["200 grams", "20 grams", "2 kilograms", "20 kilograms"], massEst, `A hamster is about the mass of 2 apples.`, 201),
      Q(`What is the best estimate for a cantaloupe?`, ["1 kilogram", "10 kilograms", "100 kilograms", "10 grams"], massEst, `A cantaloupe is about as heavy as a thick book.`, 201),
      Q(`What is the best estimate for a sandwich?`, ["250 grams", "2 grams", "25 kilograms", "2 kilograms"], massEst, `A sandwich is a few hundred grams.`, 201),
      Q(`Sylvia feeds her dog 128 grams of food two times each day. How much food each day?`, ["256 grams", "130 grams", "64 grams", "226 grams"], massEst, `2 ${X} 128 = 256 grams.`, 201),
      Q(`Eight apple slices have a mass of 32 grams. Each slice has the same mass. What is the mass of each slice?`, ["4 grams", "24 grams", "40 grams", "8 grams"], massEst, `32 ${D} 8 = 4 grams.`, 201),
      Q(`Rakesh buys 4 kilograms each of 4 types of berries. How many kilograms of berries?`, ["16 kilograms", "8 kilograms", "4 kilograms", "44 kilograms"], massEst, `4 ${X} 4 = 16 kilograms.`, 202),
      Q(`Vince's backpack is 850 grams. He removes a 415-gram book. What is its mass now?`, ["435 grams", "1,265 grams", "445 grams", "425 grams"], massEst, `850 − 415 = 435 grams.`, 202),
      Q(`Shoshi's bag must be less than 15 kg. The empty bag is 2 kg, and she packs 5 items of 3 kg each. Is it less than 15 kg?`, ["No, it is 17 kg", "Yes, it is 10 kg", "Yes, it is 15 kg", "Yes, it is 5 kg"], massEst, `5 ${X} 3 = 15 kg, plus 2 kg = 17 kg, more than 15 kg.`, 202),
      Q(`A box of markers is 100 grams and a thumbtack is 1 gram. Shane uses them to estimate a notebook. Which is the better benchmark?`, ["The box of markers, because a notebook is closer to 100 g", "The thumbtack", "Neither", "Both are the same"], massEst, `Choose a benchmark close in size to the object.`, 202)
    ]),

    "g3/12-5": L("12-5", "Tell Time to the Nearest Minute", "Tell Time", "3125", "pp. 203–206",
      { a: "#4f46e5", b: "#a5b4fc", soft: "#eef0ff", ink: "#1e1b4b" }, "🕘", "I can tell and write time to the nearest minute.", [
      Q(`Landon's train leaves at the time shown. What time is it?${clock(9, 33)}`, ["9:33", "9:30", "6:45", "10:33"], time, `The minute hand is 3 ticks after the 6 (30 minutes): 9:33.`, 204),
      Q(`On a clock, each number stands for how many minutes?`, ["5 minutes", "1 minute", "10 minutes", "60 minutes"], time, `Count by 5s: 5, 10, 15, … at each number.`, 204),
      Q(`How many minutes does each small tick mark between the numbers show?`, ["1 minute", "5 minutes", "10 minutes", "2 minutes"], time, `There are 60 tick marks around the clock, one for each minute.`, 204),
      Q(`9:33 can also be read as how many minutes before 10?`, ["27 minutes before 10", "33 minutes before 10", "23 minutes before 10", "3 minutes before 10"], time, `60 − 33 = 27, so 9:33 is 27 minutes before 10.`, 204),
      Q(`What time is shown?${clock(4, 7)}`, ["4:07", "4:35", "1:20", "7:20"], time, `The minute hand is 2 ticks after the 1 (5 minutes): 4:07.`, 205),
      Q(`What time is shown?${clock(2, 52)}`, ["2:52", "3:52", "10:10", "2:47"], time, `The minute hand is 2 ticks after the 10 (50 minutes). The hour hand is almost at 3: 2:52.`, 205),
      Q(`What time is shown?${clock(11, 18)}`, ["11:18", "3:55", "11:03", "12:18"], time, `3 ticks after the 3 (15 minutes): 11:18.`, 205),
      Q(`Tina went to bed at the time shown. What time was it?${clock(9, 38)}`, ["9:38", "7:45", "9:08", "10:38"], time, `3 ticks after the 7 (35 minutes): 9:38.`, 205),
      Q(`Tim went to bed at 9:12. Where is the minute hand?`, ["2 ticks after the 2", "On the 12", "2 ticks after the 9", "On the 12 and the 2"], time, `The 2 is 10 minutes; 2 more ticks make 12 minutes.`, 205),
      Q(`Ray went for a walk at 8:54. Which clock shows 8:54?${clock(8, 54)}`, ["This clock: 4 ticks after the 10, hour hand nearly at 9", "It shows 10:40", "It shows 8:10", "It shows 9:54"], time, `The minute hand is 4 ticks after the 10 (50 minutes): 8:54.`, 206),
      Q(`One clock shows 8:54 and another shows 8:46. What is the difference between the two times?`, ["8 minutes", "10 minutes", "6 minutes", "1 hour"], elapsed, `54 − 46 = 8 minutes.`, 206),
      Q(`Maya arrived at 8:51. Lamar arrived at 8:46. Who arrived first?`, ["Lamar, 5 minutes earlier", "Maya, 5 minutes earlier", "They arrived together", "Lamar, 15 minutes earlier"], elapsed, `8:46 is before 8:51.`, 206),
      Q(`Jenette went outside at 11:27. Camden went outside 2 hours later. When did Camden go outside?`, ["1:27", "11:29", "12:27", "1:29"], elapsed, `11:27 + 1 hour = 12:27, + 1 more hour = 1:27.`, 206),
      Q(`What time is shown?${clock(6, 41)}`, ["6:41", "8:30", "6:08", "7:41"], time, `1 tick after the 8 (40 minutes): 6:41.`, 205),
      Q(`A digital clock shows 9:33. Which words match?`, ["33 minutes past 9", "33 minutes before 9", "9 minutes past 33", "3 minutes past 9"], time, `9:33 is 33 minutes after 9 o'clock.`, 204)
    ]),

    "g3/12-6": L("12-6", "Solve Problems Involving Time", "Time Problems", "3126", "pp. 207–210",
      { a: "#ea580c", b: "#fdba74", soft: "#fff4ec", ink: "#7c2d12" }, "⏱️", "I can solve problems about elapsed time.", [
      Q(`Chloe's hike started at 8:15 a.m. and ended at 8:48 a.m. How many minutes was her hike?`, ["33 minutes", "48 minutes", "15 minutes", "23 minutes"], elapsed, `8:15 → 8:20 (5) → 8:40 (20) → 8:48 (8): 5 + 20 + 8 = 33.`, 208),
      Q(`Kendrick gets on the bus at 3:15. The ride takes 25 minutes, then he walks 17 minutes. What time does he get home?`, ["3:57", "3:40", "4:02", "3:42"], elapsed, `3:15 + 25 = 3:40, and 3:40 + 17 = 3:57.`, 208),
      Q(`George walked from 7:15 a.m. to 7:35 a.m. How long was his walk?`, ["20 minutes", "35 minutes", "15 minutes", "50 minutes"], elapsed, `7:35 − 7:15 = 20 minutes.`, 209),
      Q(`Band practice started at 3:08 p.m. and ended at 3:56. How long was it?`, ["48 minutes", "56 minutes", "52 minutes", "38 minutes"], elapsed, `3:08 → 3:56 is 48 minutes.`, 209),
      Q(`Rita visited her friend from 4:12 p.m. to 4:49 p.m. How long was her visit?`, ["37 minutes", "49 minutes", "33 minutes", "47 minutes"], elapsed, `4:12 → 4:49 is 37 minutes.`, 209),
      Q(`A party started at 3:25 p.m. and lasted 45 minutes. When did it end?`, ["4:10 p.m.", "3:70 p.m.", "4:25 p.m.", "3:45 p.m."], elapsed, `3:25 + 35 = 4:00, + 10 = 4:10 p.m.`, 209),
      Q(`Sam's art class started at 4:05 p.m. and lasted 48 minutes. When did it end?`, ["4:53 p.m.", "4:48 p.m.", "5:05 p.m.", "4:43 p.m."], elapsed, `4:05 + 48 minutes = 4:53 p.m.`, 209),
      Q(`Aaron's game lasted 37 minutes and ended at 12:59 p.m. When did it start?`, ["12:22 p.m.", "12:37 p.m.", "1:36 p.m.", "12:32 p.m."], elapsed, `Count back 37 minutes from 12:59: 12:22.`, 209),
      Q(`Raj got home at 4:41 p.m. and Erik at 4:28 p.m. Who arrived earlier, and by how many minutes?`, ["Erik, by 13 minutes", "Raj, by 13 minutes", "Erik, by 23 minutes", "Raj, by 7 minutes"], elapsed, `4:28 is earlier; 41 − 28 = 13 minutes.`, 210),
      Q(`Wen walked home for 23 minutes, then did homework for 25 minutes, finishing at 3:48 p.m. When did she start walking?`, ["3:00 p.m.", "3:23 p.m.", "3:25 p.m.", "2:48 p.m."], elapsed, `3:48 − 25 = 3:23, and 3:23 − 23 = 3:00 p.m.`, 210),
      Q(`An earthquake was at 11:05 a.m. An aftershock came 43 minutes later. When was the aftershock?`, ["11:48 a.m.", "11:43 a.m.", "12:48 p.m.", "11:38 a.m."], elapsed, `11:05 + 43 = 11:48 a.m.`, 210),
      Q(`Gia's concert starts at 7:35 p.m. and lasts 45 minutes. When does it end?`, ["8:20 p.m.", "7:80 p.m.", "8:35 p.m.", "8:10 p.m."], elapsed, `7:35 + 25 = 8:00, + 20 = 8:20 p.m.`, 210),
      Q(`Which way can you find how much time has passed?`, ["Count on along an open number line in jumps", "Subtract the hours from the minutes", "Add the two times together", "Count the numbers on the clock face"], elapsed, `Jumps on a number line (or a clock) add up to the elapsed time.`, 208),
      Q(`Dion read from 11:55 a.m. to 12:40 p.m. How long did he read?`, ["45 minutes", "15 minutes", "1 hour 45 minutes", "35 minutes"], elapsed, `11:55 → 12:00 is 5 minutes, then 40 more: 45 minutes.`, 210),
      Q(`A movie starts at 2:10 and lasts 1 hour 30 minutes. When does it end?`, ["3:40", "3:10", "2:40", "4:40"], elapsed, `2:10 + 1 hour = 3:10, + 30 minutes = 3:40.`, 208)
    ]),

    "g3/12-7": L("12-7", "Understand Scaled Picture Graphs", "Picture Graphs", "3127", "pp. 211–214",
      { a: "#db2777", b: "#f9a8d4", soft: "#fff0f6", ink: "#831843" }, "📚", "I can read and make scaled picture graphs.", [
      Q(`How many books did Nelson read?${pgraph("Books Read", [["Nelson", 5], ["Emma", 3], ["Grace", 4], ["Parker", 2]], "📗", "3 books")}`, ["15", "5", "8", "12"], pic, `5 pictures ${X} 3 = 15 books.`, 212),
      Q(`In the same graph, how many books did Parker read?`, ["6", "2", "3", "5"], pic, `2 pictures ${X} 3 = 6 books.`, 212),
      Q(`What does the <b>key</b> on a scaled picture graph show?`, ["How many each picture stands for", "The title of the graph", "Who collected the data", "The number of rows"], pic, `The key shows the scale.`, 212),
      Q(`The key says ⭐ = 2 students. 12 students are in 3rd grade. How many stars?`, ["6", "12", "24", "4"], pic, `12 ${D} 2 = 6 stars.`, 212),
      Q(`The key says ⭐ = 2 students. 11 students are in 4th grade. How many stars?`, ["5 and a half stars", "11 stars", "6 stars", "5 stars"], pic, `11 ${D} 2 = 5 with 1 left over, so 5 stars and half a star.`, 212),
      Q(`How many days of rain does each drop represent?${pgraph("Days of Rain", [["June", 5], ["August", 3], ["September", 2]], "💧", "2 days")}`, ["2 days", "1 day", "5 days", "3 days"], pic, `The key says each drop is 2 days.`, 213),
      Q(`In the same graph, how many days did it rain in June?`, ["10", "5", "7", "12"], pic, `5 drops ${X} 2 = 10 days.`, 213),
      Q(`In the same graph, how many more rainy days were in June than in September?`, ["6", "3", "4", "10"], pic, `June 10 days, September 4 days: 10 − 4 = 6.`, 213),
      Q(`Favorite subjects: Math 9, Reading 12, Social Studies 6, Science 15. The key is ▲ = 3 students. How many triangles for Science?`, ["5", "15", "3", "45"], pic, `15 ${D} 3 = 5 triangles.`, 213),
      Q(`With ▲ = 3 students, how many triangles for Reading (12 students)?`, ["4", "12", "3", "36"], pic, `12 ${D} 3 = 4.`, 213),
      Q(`Points: Matt 12, Alexa 6, Jim 9, Heidi 18. Which key works best?`, ["1 picture = 3 points", "1 picture = 5 points", "1 picture = 4 points", "1 picture = 10 points"], pic, `All the numbers are multiples of 3: 4, 2, 3 and 6 pictures.`, 214),
      Q(`Votes: 24, 16, 32, 8 and 40. Which scale could you use?`, ["1 picture = 8 votes", "1 picture = 3 votes", "1 picture = 5 votes", "1 picture = 7 votes"], pic, `All are multiples of 8 (also of 2 or 4).`, 214),
      Q(`Beach days: May 15, June 5, July 10. With a key of 1 picture = 5 days, how many pictures for May?`, ["3", "15", "5", "1"], pic, `15 ${D} 5 = 3 pictures.`, 211),
      Q(`Why might you use a scaled picture graph instead of 1 picture for each item?`, ["It uses fewer pictures for large numbers", "It is more colorful", "It shows less data", "It does not need a key"], pic, `A scale lets each picture stand for more than one.`, 212),
      Q(`How many books did Grace read?${pgraph("Books Read", [["Grace", 4]], "📗", "3 books")}`, ["12", "4", "7", "3"], pic, `4 ${X} 3 = 12 books.`, 212)
    ]),

    "g3/12-8": L("12-8", "Understand Scaled Bar Graphs", "Bar Graphs", "3128", "pp. 215–218",
      { a: "#0ea5e9", b: "#67e8f9", soft: "#e9f8ff", ink: "#0c4a6e" }, "📊", "I can read and make scaled bar graphs.", [
      Q(`How many friends chose fishing?${bgraph("Favorite Outdoor Activity", [["Hiking", 8], ["Jogging", 4], ["Fishing", 16], ["Biking", 14]], 20, 4)}`, ["16", "4", "14", "12"], barg, `The fishing bar ends at 16.`, 216),
      Q(`In the same graph, how many friends chose biking?`, ["14", "16", "12", "4"], barg, `The biking bar ends halfway between 12 and 16: 14.`, 216),
      Q(`In the same graph, how much does each interval on the scale represent?`, ["4 friends", "1 friend", "2 friends", "20 friends"], barg, `The scale counts 0, 4, 8, 12, 16, 20.`, 216),
      Q(`Bus riders: K 10, 1st 25, 2nd 45, 3rd 30, 4th 40. Which scale fits best?`, ["Intervals of 10", "Intervals of 1", "Intervals of 3", "Intervals of 100"], barg, `All the data fit on 0 to 50 counting by 10s.`, 216),
      Q(`With a scale of 10, where does the bar for 25 riders end?`, ["Halfway between 20 and 30", "At 25 lines", "At 20", "At 30"], barg, `25 is halfway between 20 and 30.`, 216),
      Q(`Goldfish names: Flash 8, Bubbles 6, Squirt 16, Cheese 10. Which scale works well?`, ["Intervals of 2", "Intervals of 5", "Intervals of 3", "Intervals of 10"], barg, `All the votes are even, so count by 2s.`, 217),
      Q(`Sports teams: soccer 5, basketball 6, swim 2. Cameron's bars end at 10, 12 and 4. What did he do wrong?`, ["He doubled every value", "He used the wrong title", "He swapped soccer and swim", "Nothing is wrong"], barg, `Each bar is twice the data value.`, 217),
      Q(`Summer trips: City 15, Lake 10, Beach 30, State Park 25. Which scale fits?`, ["Intervals of 5", "Intervals of 4", "Intervals of 3", "Intervals of 7"], barg, `All the numbers are multiples of 5.`, 218),
      Q(`What must you complete before drawing the bars?`, ["The title, labels and scale", "The colors", "The answers to the questions", "Nothing"], barg, `You need the scale and labels to know how tall each bar is.`, 218),
      Q(`What is the difference between a scaled bar graph and a bar graph?`, ["In a scaled bar graph, each interval stands for more than 1", "A scaled bar graph has no bars", "A bar graph has a key", "There is no difference"], barg, `Scaled bar graphs use intervals greater than 1.`, 218),
      Q(`Why might you show data in a bar graph instead of a picture graph?`, ["It is easier to show exact and large numbers", "It needs a key", "It uses pictures", "It cannot show numbers"], barg, `Bars can end anywhere on the scale.`, 218),
      Q(`How many more friends chose fishing than jogging?${bgraph("Favorite Outdoor Activity", [["Hiking", 8], ["Jogging", 4], ["Fishing", 16], ["Biking", 14]], 20, 4)}`, ["12", "20", "4", "16"], barg, `16 − 4 = 12.`, 216),
      Q(`Is it always true that bar graphs cannot display data with greater numbers?`, ["No, a scale lets bars show greater numbers", "Yes, always", "Only for numbers over 10", "Only with pictures"], barg, `Choose a larger scale, like intervals of 10 or 100.`, 215),
      Q(`A bar ends at the third line on a scale that counts by 5s (0, 5, 10, 15, …). What value is it?`, ["15", "3", "5", "8"], barg, `5, 10, 15: the third line is 15.`, 216),
      Q(`Which activity was chosen by the fewest friends?${bgraph("Favorite Outdoor Activity", [["Hiking", 8], ["Jogging", 4], ["Fishing", 16], ["Biking", 14]], 20, 4)}`, ["Jogging", "Hiking", "Biking", "Fishing"], barg, `Jogging has the shortest bar: 4.`, 216)
    ]),

    "g3/12-9": L("12-9", "Solve Problems Involving Scaled Graphs", "Graph Problems", "3129", "pp. 219–222",
      { a: "#7c3aed", b: "#c4b5fd", soft: "#f5f0ff", ink: "#3b0764" }, "🥪", "I can solve problems using scaled graphs.", [
      Q(`Weekly lunch sales: pizza 350, salad 400, sandwich 650, soup 200. How many more sandwiches than pizza and soup together?`, ["100", "300", "550", "450"], solve, `350 + 200 = 550, and 650 − 550 = 100.`, 220),
      Q(`In the lunch sales, how many pieces of pizza and bowls of soup together?`, ["550", "150", "650", "500"], solve, `350 + 200 = 550.`, 220),
      Q(`How many more books did Jessica check out than Luis?${bgraph("Books Checked Out", [["Luis", 24], ["Andy", 12], ["Jessica", 30], ["Gia", 18]], 36, 6)}`, ["6", "30", "24", "12"], solve, `30 − 24 = 6.`, 221),
      Q(`In the same graph, what is the difference between the greatest and the fewest books?`, ["18", "30", "12", "42"], solve, `30 − 12 = 18.`, 221),
      Q(`In the same graph, Jessica's books equal the total of which two students?`, ["Andy and Gia", "Luis and Andy", "Luis and Gia", "Andy and Luis"], solve, `12 + 18 = 30.`, 221),
      Q(`Muffin sales (key 🧁 = 6 muffins): corn 2 pictures, blueberry 3, chocolate 6, banana nut 1. How many fewer banana nut than blueberry?`, ["12", "2", "18", "6"], pic, `Blueberry 18, banana nut 6: 18 − 6 = 12.`, 221),
      Q(`In the muffin graph, how many more chocolate than corn and blueberry combined?`, ["6", "36", "30", "12"], pic, `Chocolate 36; corn 12 + blueberry 18 = 30; 36 − 30 = 6.`, 221),
      Q(`In the muffin graph, how do blueberry sales compare with corn and banana nut combined?`, ["They are equal: 18 = 12 + 6", "Blueberry is more", "Blueberry is less", "You cannot tell"], pic, `12 + 6 = 18.`, 221),
      Q(`How many fewer gypsum samples than limestone samples?${bgraph("Samples Collected", [["Quartz", 25], ["Limestone", 30], ["Shale", 15], ["Gypsum", 5]], 30, 5)}`, ["25", "5", "30", "35"], solve, `30 − 5 = 25.`, 222),
      Q(`In the same graph, which two samples together equal the limestone samples?`, ["Quartz and gypsum", "Shale and gypsum", "Quartz and shale", "Shale and limestone"], solve, `25 + 5 = 30.`, 222),
      Q(`Maya collects 5 fewer of each type at a second site (quartz 25, limestone 30, shale 15, gypsum 5). How many samples in all at the second site?`, ["55", "75", "70", "60"], solve, `20 + 25 + 10 + 0 = 55.`, 222),
      Q(`Sam spent 30 minutes on homework on Tuesday and 10 fewer on Thursday. With 1 pencil = 5 minutes, how many pencils for Thursday?`, ["4", "20", "2", "6"], pic, `30 − 10 = 20 minutes, and 20 ${D} 5 = 4 pencils.`, 220),
      Q(`How does the scale of a graph help you find the number of items?`, ["It tells what each interval or picture is worth", "It shows the title", "It makes the bars longer", "It is not needed"], solve, `Use the scale to read each value.`, 220),
      Q(`"How many more" problems are solved with…`, ["subtraction", "addition", "multiplication", "division"], solve, `Find the difference between two values.`, 220),
      Q(`Pizza sold 350 and salad sold 400. How many more salads than pizza?`, ["50", "750", "100", "40"], solve, `400 − 350 = 50.`, 220)
    ]),

    "g3/12-10": L("12-10", "Measure to Halves or Fourths of an Inch", "Measure Length", "3210", "pp. 223–226",
      { a: "#ea580c", b: "#fdba74", soft: "#fff4ec", ink: "#7c2d12" }, "📏", "I can measure lengths to the nearest half or quarter inch.", [
      Q(`How long is the crayon?${ruler(14)}`, [`3${f(1, 2)} inches`, "3 inches", "4 inches", `3${f(1, 4)} inches`], inch, `The crayon ends halfway between 3 and 4: 3${f(1, 2)} inches.`, 224),
      Q(`How long is the paper clip?${ruler(7, 3)}`, [`1${f(3, 4)} inches`, `1${f(1, 2)} inches`, "2 inches", `1${f(1, 4)} inches`], inch, `3 quarter marks past 1: 1${f(3, 4)} inches.`, 224),
      Q(`On an inch ruler, ${f(1, 2)} inch is equal to…`, [`${f(2, 4)} inch`, `${f(1, 4)} inch`, `${f(3, 4)} inch`, "1 inch"], inch, `${f(1, 2)} and ${f(2, 4)} are at the same mark.`, 224),
      Q(`Where should one end of the object be when you measure?`, ["At the 0 mark", "At the 1 mark", "At the end of the ruler", "Anywhere"], inch, `Line up one end at 0.`, 224),
      Q(`What is the length to the nearest half inch?${ruler(10)}`, [`2${f(1, 2)} inches`, "2 inches", "3 inches", `2${f(1, 4)} inches`], inch, `The bar ends at the half mark after 2.`, 225),
      Q(`What is the length to the nearest half inch?${ruler(6, 3)}`, [`1${f(1, 2)} inches`, "1 inch", "2 inches", `6 inches`], inch, `Halfway between 1 and 2.`, 225),
      Q(`What is the length to the nearest quarter inch?${ruler(13)}`, [`3${f(1, 4)} inches`, `3${f(1, 2)} inches`, "3 inches", `3${f(3, 4)} inches`], inch, `1 quarter mark past 3.`, 225),
      Q(`What is the length to the nearest quarter inch?${ruler(9, 3)}`, [`2${f(1, 4)} inches`, `2${f(3, 4)} inches`, "2 inches", `9 inches`], inch, `1 quarter mark past 2.`, 225),
      Q(`What is the length to the nearest quarter inch?${ruler(15)}`, [`3${f(3, 4)} inches`, `3${f(1, 4)} inches`, "4 inches", `3${f(1, 2)} inches`], inch, `3 quarter marks past 3.`, 225),
      Q(`Tyler did not line up the leaf with 0; it starts at the 1 mark and ends at 7${f(3, 4)}. How long is the leaf?`, [`6${f(3, 4)} inches`, `7${f(3, 4)} inches`, `8${f(3, 4)} inches`, `6${f(1, 4)} inches`], inch, `He must subtract the 1 inch before the leaf starts: 7${f(3, 4)} − 1 = 6${f(3, 4)}.`, 226),
      Q(`Which measurement is the most precise?`, [`To the nearest quarter inch`, "To the nearest inch", "To the nearest half inch", "They are all the same"], inch, `Quarter inches are the smallest marks, so they are the most precise.`, 224),
      Q(`How many quarter inches make 1 inch?`, ["4", "2", "1", "8"], inch, `4 fourths = 1 whole inch.`, 224),
      Q(`What is the length of the toy car to the nearest quarter inch?${ruler(17, 5)}`, [`4${f(1, 4)} inches`, `4${f(1, 2)} inches`, "4 inches", `4${f(3, 4)} inches`], inch, `1 quarter mark past 4.`, 225),
      Q(`How long is the tape dispenser?${ruler(11)}`, [`2${f(3, 4)} inches`, `2${f(1, 4)} inches`, "3 inches", `2${f(1, 2)} inches`], inch, `3 quarter marks past 2.`, 224),
      Q(`Which mark comes right after 2${f(1, 2)} on a ruler marked in fourths?`, [`2${f(3, 4)}`, "3", `2${f(1, 4)}`, `2${f(2, 3)}`], inch, `2${f(2, 4)} (= 2${f(1, 2)}), then 2${f(3, 4)}.`, 224)
    ]),

    "g3/12-11": L("12-11", "Show Measurement Data on a Line Plot", "Line Plots", "3211", "pp. 229–232",
      { a: "#0d9488", b: "#5eead4", soft: "#e8fbf8", ink: "#134e4a" }, "✏️", "I can show measurement data on a line plot.", [
      Q(`15 pencils are measured. These are longer than 5 inches: 5${f(3, 4)}, 5${f(3, 4)}, 6 and 5${f(1, 2)}. How many pencils are longer than 5 inches?`, ["4", "5", "3", "15"], plot, `There are 4 Xs to the right of 5.`, 230),
      Q(`What does each X on a line plot represent?`, ["One data point", "Ten data points", "The scale", "The title"], plot, `Each X represents one measurement.`, 230),
      Q(`How many shoes were measured?${lplot([`8½`, "9", `9½`, "10", `10½`], [1, 2, 3, 2, 2], "Shoe Lengths (in.)")}`, ["10", "5", "9", "3"], plot, `1 + 2 + 3 + 2 + 2 = 10 Xs.`, 230),
      Q(`In the same line plot, which shoe length is most common?`, [`9${f(1, 2)} inches`, "9 inches", "10 inches", `8${f(1, 2)} inches`], plot, `9${f(1, 2)} has the most Xs (3).`, 230),
      Q(`Brody's crayons: 1${f(1, 2)} in. (3 crayons), 2 in. (4), 2${f(1, 2)} in. (2), 3 in. (6), 3${f(1, 2)} in. (5). How many crayons are 2${f(1, 2)} inches long?${lplot([`1½`, "2", `2½`, "3", `3½`], [3, 4, 2, 6, 5], "Lengths of Crayons (in.)")}`, ["2", "3", "4", "6"], plot, `There are 2 Xs above 2${f(1, 2)}.`, 231),
      Q(`In Brody's line plot, how many more 3-inch crayons are there than 1${f(1, 2)}-inch crayons?`, ["3", "6", "9", "2"], plot, `6 − 3 = 3.`, 231),
      Q(`In Brody's line plot, how many crayons are shorter than 3 inches?`, ["9", "6", "11", "5"], plot, `3 + 4 + 2 = 9.`, 231),
      Q(`In Brody's line plot, how many crayons did he measure in all?`, ["20", "15", "5", "18"], plot, `3 + 4 + 2 + 6 + 5 = 20.`, 231),
      Q(`In Brody's line plot, which length is most common?`, ["3 inches", `3${f(1, 2)} inches`, "2 inches", `1${f(1, 2)} inches`], plot, `3 inches has 6 Xs.`, 231),
      Q(`Meg's number line goes 1${f(1, 4)}, 1${f(1, 2)}, 1${f(3, 4)}, 2, 2${f(1, 2)}. What is wrong?`, [`2${f(1, 4)} is missing; the marks must go up by equal steps`, "Nothing is wrong", "It should start at 0", "1 is missing"], plot, `Counting by fourths, 2${f(1, 4)} comes between 2 and 2${f(1, 2)}.`, 232),
      Q(`Plant heights: 2${f(1, 2)}, 3, 4${f(1, 2)}, 2, 4${f(1, 2)}, 6, 5${f(1, 2)}, 5${f(1, 2)} inches. How many plants are 4${f(1, 2)} inches?`, ["2", "1", "3", "4"], plot, `4${f(1, 2)} appears twice.`, 229),
      Q(`What is the first step to make a line plot?`, ["Label a number line with the values in the data set", "Draw all the Xs", "Write the answer", "Make a bar graph"], plot, `Label the number line first, then place one X for each data point.`, 230),
      Q(`How can a line plot help someone understand data?`, ["It shows how often each measurement happens", "It shows the exact time", "It shows money", "It hides the data"], plot, `You can see the most common values and the spread.`, 232),
      Q(`In the pencil data, there are 4 pencils longer than 5 inches out of 15. How many are 5 inches or shorter?`, ["11", "4", "15", "10"], plot, `15 − 4 = 11.`, 230),
      Q(`How many shoes are longer than 9${f(1, 2)} inches?${lplot([`8½`, "9", `9½`, "10", `10½`], [1, 2, 3, 2, 2], "Shoe Lengths (in.)")}`, ["4", "3", "7", "2"], plot, `10 (2) + 10${f(1, 2)} (2) = 4.`, 230)
    ])
  });
})();
