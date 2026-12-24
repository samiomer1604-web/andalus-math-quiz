/* Grade 3 · Reveal Math · Unit 5: Use Properties to Multiply by 3, 4, 6, 7, 8, and 9 (Lessons 5-1 to 5-7)
   Questions follow the Student Edition (Vol. 1, pp. 163–192). First choice is correct (shuffled on screen).
   Pictures come from g3kit.js (window.G3). */
(function () {
  const { dots } = window.G3;
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) =>
    ({ num, grade: 3, topic: 5, title, short, pin, pages, theme, icon, goal, questions });
  const X = "×";
  const opts = (r, w) => { const out = [String(r)]; for (const v of w) if (out.length < 4 && v >= 0 && !out.includes(String(v))) out.push(String(v)); return out; };
  /* product: right answer, then one group off either way and the sum of the factors */
  const mul = (a, b) => opts(a * b, [a * b + b, a * b - b, a * b + a, a * b - a, a + b]);
  const fac = (r, w) => opts(r, w);

  const dp = M("Distributive property", `Break one factor into two parts you know. Multiply each part, then <b>add</b> the products.`,
    `6 ${X} 7`, [`6 = 5 + 1`, `5 ${X} 7 = 35, 1 ${X} 7 = 7`, `35 + 7 = 42`], "42");
  const t3 = M("Multiply by 3", `3 = 2 + 1. Find the <b>2s fact</b>, then add <b>one more group</b>.`,
    `3 ${X} 9`, [`2 ${X} 9 = 18`, `1 ${X} 9 = 9`, `18 + 9 = 27`], "27");
  const t4 = M("Multiply by 4", `4 = 2 + 2. Find the <b>2s fact</b> and <b>double</b> it.`,
    `4 ${X} 7`, [`2 ${X} 7 = 14`, `14 + 14 = 28`], "28");
  const t6 = M("Multiply by 6", `6 = 5 + 1 (a 5s fact plus one more group) or 6 = 3 + 3 (double a 3s fact).`,
    `6 ${X} 4`, [`5 ${X} 4 = 20`, `20 + 4 = 24`], "24");
  const t8 = M("Multiply by 8", `8 = 4 + 4 (<b>double</b> a 4s fact) or 8 = 5 + 3 (add a 5s fact and a 3s fact).`,
    `8 ${X} 6`, [`4 ${X} 6 = 24`, `24 + 24 = 48`], "48");
  const t79 = M("Multiply by 7 and 9", `7 = 5 + 2 and 9 = 5 + 4. Start with the <b>5s fact</b>, then add the rest.`,
    `7 ${X} 9`, [`5 ${X} 9 = 45`, `2 ${X} 9 = 18`, `45 + 18 = 63`], "63");
  const arr = M("Solve problems with arrays", `Draw an array (rows ${X} columns), write the equation, then decompose a factor to find the product.`,
    `9 lanes with 8 flags each`, [`9 ${X} 8 = ?`, `5 ${X} 8 + 4 ${X} 8`, `40 + 32 = 72`], "72 flags");

  Object.assign(window.LESSONS, {
    "g3/5-1": L("5-1", "Understand the Distributive Property", "Distributive Property", "3051", "pp. 163–166",
      { a: "#0ea5e9", b: "#7dd3fc", soft: "#ecf8ff", ink: "#0c4a6e" }, "🃏", "I can decompose a factor to help me multiply.", [
      Q(`Rocco places game cards in 6 rows of 7. How many cards?${dots(6, 7)}`, mul(6, 7), dp, `6 ${X} 7 = 5 ${X} 7 + 1 ${X} 7 = 35 + 7 = 42.`, 164),
      Q(`Which shows 6 ${X} 7 with 6 decomposed into 5 and 1?`, [`5 ${X} 7 + 1 ${X} 7`, `5 ${X} 1 + 7`, `6 ${X} 5 + 1`, `5 + 1 + 7`], dp, `Multiply each part by 7, then add.`, 164),
      Q(`Which shows 6 ${X} 7 with 7 decomposed into 5 and 2?`, [`6 ${X} 5 + 6 ${X} 2`, `6 ${X} 5 + 2`, `5 ${X} 2 + 6`, `6 + 5 + 2`], dp, `30 + 12 = 42.`, 164),
      Q(`A crayon box has 3 rows of 8. Decompose 8 into 5 and 3. What is 3 ${X} 8?`, mul(3, 8), dp, `3 ${X} 5 + 3 ${X} 3 = 15 + 9 = 24.`, 164),
      Q(`Decompose 7 into 5 and 2 to find 4 ${X} 7.`, mul(4, 7), dp, `4 ${X} 5 + 4 ${X} 2 = 20 + 8 = 28.`, 165),
      Q(`9 ${X} 6 = 5 ${X} 6 + 4 ${X} 6 = 30 + 24 = ?`, mul(9, 6), dp, `30 + 24 = 54.`, 165),
      Q(`? ${X} 7 = 3 ${X} 7 + 3 ${X} 7`, fac(6, [3, 9, 21]), dp, `3 + 3 = 6.`, 165),
      Q(`7 ${X} ? = 5 ${X} 8 + 2 ${X} 8`, fac(8, [7, 5, 10]), dp, `The 8 was kept; 7 was split into 5 and 2.`, 165),
      Q(`1 ${X} 9 + 5 ${X} 9 = 9 ${X} ?`, fac(6, [5, 9, 14]), dp, `1 + 5 = 6 groups of 9.`, 165),
      Q(`6 ${X} 2 + 6 ${X} 2 = 6 ${X} ?`, fac(4, [2, 12, 6]), dp, `2 + 2 = 4.`, 165),
      Q(`8 ${X} 6 = ?`, mul(8, 6), dp, `5 ${X} 6 + 3 ${X} 6 = 30 + 18 = 48.`, 166),
      Q(`9 ${X} 7 = ?`, mul(9, 7), dp, `5 ${X} 7 + 4 ${X} 7 = 35 + 28 = 63.`, 166),
      Q(`9 ${X} 8 = ?`, mul(9, 8), dp, `5 ${X} 8 + 4 ${X} 8 = 40 + 32 = 72.`, 166),
      Q(`Some nurses work 8 hours each day for 7 days. How many hours?`, mul(7, 8), dp, `5 ${X} 8 + 2 ${X} 8 = 40 + 16 = 56.`, 166),
      Q(`If you decompose a factor in different ways, is the product always the same?`, ["Yes", "No, it changes", "Only with even numbers", "Only with 5"], dp, `6 ${X} 7 is 42 whether you split 6 or 7.`, 166)
    ]),
    "g3/5-2": L("5-2", "Use Properties to Multiply by 3", "Multiply by 3", "3052", "pp. 167–170",
      { a: "#22c55e", b: "#86efac", soft: "#effdf4", ink: "#14532d" }, "🪑", "I can decompose a 3s fact into a 2s fact and a 1s fact to multiply by 3.", [
      Q(`Yazmin sets up 3 rows of 9 chairs. How many chairs?${dots(3, 9)}`, mul(3, 9), t3, `2 ${X} 9 = 18 and 1 ${X} 9 = 9, so 27.`, 168),
      Q(`Which shows 3 ${X} 9 decomposed into a 2s fact and a 1s fact?`, [`2 ${X} 9 + 1 ${X} 9`, `2 ${X} 1 + 7 ${X} 9`, `3 ${X} 9 + 1 ${X} 9`, `3 ${X} 3 + 1 ${X} 2`], t3, `3 = 2 + 1.`, 168),
      Q(`James puts 7 cans on each of 3 shelves. How many cans?`, mul(3, 7), t3, `2 ${X} 7 + 1 ${X} 7 = 14 + 7 = 21.`, 168),
      Q(`3 ${X} 4 = ?`, mul(3, 4), t3, `8 + 4 = 12.`, 169),
      Q(`3 ${X} ___ = 6 ${X} 3`, fac(6, [3, 18, 9]), t3, `Order does not change the product.`, 169),
      Q(`24 = 3 ${X} ___`, fac(8, [7, 21, 9]), t3, `3 ${X} 8 = 24.`, 169),
      Q(`3 ${X} 10 = 10 ${X} ___`, fac(3, [10, 30, 13]), t3, `Same factors in a different order.`, 169),
      Q(`0 ${X} 3 = ?`, ["0", "3", "1", "30"], t3, `Any number ${X} 0 = 0.`, 169),
      Q(`Wyatt saves $5 each week. How much after 3 weeks?`, ["$15", "$8", "$20", "$10"], t3, `3 ${X} 5 = 15.`, 169),
      Q(`Otto has 7 packs of 3 erasers. How many erasers?`, mul(7, 3), t3, `7 ${X} 3 = 21.`, 169),
      Q(`Caitlyn walks dogs 3 times a day for 6 days. How many walks?`, mul(6, 3), t3, `2 ${X} 6 + 1 ${X} 6 = 12 + 6 = 18.`, 169),
      Q(`Which is equal to 3 ${X} 6?`, [`2 ${X} 6 + 1 ${X} 6`, `2 ${X} 1 + 3 ${X} 3`, `3 ${X} 6 + 1 ${X} 6`, `3 ${X} 3 + 1 ${X} 2`], t3, `12 + 6 = 18.`, 170),
      Q(`Doris scored 4 baskets. If each was a 3-pointer, how many points did she score?`, mul(4, 3), t3, `4 ${X} 3 = 12 points.`, 170),
      Q(`Moustafa knows 3 ${X} 8 = 24. What is 8 ${X} 3?`, ["24", "11", "32", "21"], t3, `8 ${X} 2 = 16, plus 8 = 24.`, 170),
      Q(`3 ${X} 8 = 2 ${X} 8 + 1 ${X} 8. What is the product?`, mul(3, 8), t3, `16 + 8 = 24.`, 168)
    ]),
    "g3/5-3": L("5-3", "Use Properties to Multiply by 4", "Multiply by 4", "3053", "pp. 171–174",
      { a: "#f97316", b: "#fdba74", soft: "#fff5ec", ink: "#7c2d12" }, "🏖️", "I can decompose a 4s fact into two 2s facts, or double a 2s fact, to multiply by 4.", [
      Q(`Jane's vacation is in exactly 4 weeks. How many days is that?${dots(4, 7)}`, mul(4, 7), t4, `2 ${X} 7 = 14, double it: 28 days.`, 172),
      Q(`Sonya doubles 2 ${X} 6 to find 4 ${X} 6. Is that always true?`, ["Yes, 4 is double 2: 12 + 12 = 24", "No", "Only for 6", "No, add 2 instead"], t4, `A 4s fact is double a 2s fact.`, 171),
      Q(`What strategy finds 4 ${X} 8?`, [`Double 2 ${X} 8: 16 + 16 = 32`, `Add 4 + 8`, `Double 4: 8`, `2 ${X} 8 + 2`], t4, `4 ${X} 8 = 32.`, 172),
      Q(`8 ${X} 2 = 16, so 4 ${X} 8 = ?`, mul(4, 8), t4, `Double 16: 32.`, 173),
      Q(`2 ${X} 3 = 6, so 4 ${X} ___ = 12`, fac(3, [6, 2, 4]), t4, `Double 6 is 12.`, 173),
      Q(`2 ${X} 9 = 18, so 9 ${X} 4 = ?`, mul(9, 4), t4, `Double 18: 36.`, 173),
      Q(`5 ${X} 2 = 10, so 5 ${X} ___ = 20`, fac(4, [2, 10, 15]), t4, `Double 10: 20.`, 173),
      Q(`6 ${X} 2 = 12, so 6 ${X} 4 = ?`, mul(6, 4), t4, `Double 12: 24.`, 173),
      Q(`Mrs. Turner uses 9 eggs each week. How many in 4 weeks?`, mul(4, 9), t4, `18 + 18 = 36 eggs.`, 173),
      Q(`Tyler makes 4 bracelets for each of 8 friends. How many bracelets?`, mul(8, 4), t4, `8 ${X} 4 = 32.`, 173),
      Q(`Luis babysits for 4 hours and earns $6 each hour. How much does he earn?`, ["$24", "$10", "$20", "$28"], t4, `2 ${X} 6 = 12, doubled is 24.`, 173),
      Q(`Zara finds 4 ${X} 7: first 2 ${X} 7 = 14, then 14 + 14 = 28. Do you agree?`, ["Yes, doubling the 2s fact works", "No, it is 21", "No, it is 14", "No, she should add 4 + 7"], t4, `4 ${X} 7 = 28.`, 174),
      Q(`Which is equal to 9 ${X} 4?`, [`9 ${X} 2 + 9 ${X} 2`, `9 ${X} 4 + 9 ${X} 1`, `5 ${X} 2 + 4 ${X} 2`, `2 ${X} 4 + 2 ${X} 4`], t4, `18 + 18 = 36.`, 174),
      Q(`28 = ___ ${X} 4`, fac(7, [6, 8, 24]), t4, `7 ${X} 4 = 28.`, 174),
      Q(`16 = 4 ${X} ___`, fac(4, [8, 12, 2]), t4, `4 ${X} 4 = 16.`, 174)
    ]),
    "g3/5-4": L("5-4", "Use Properties to Multiply by 6", "Multiply by 6", "3054", "pp. 175–178",
      { a: "#ec4899", b: "#f9a8d4", soft: "#fff0f7", ink: "#831843" }, "🎢", "I can decompose 6 into 5 and 1, or 3 and 3, to multiply by 6.", [
      Q(`A roller coaster has 6 rows of 4 seats. How many people can ride?${dots(6, 4)}`, mul(6, 4), t6, `5 ${X} 4 = 20, plus 4 = 24.`, 176),
      Q(`Which way decomposes 6 to find 6 ${X} 4?`, [`3 ${X} 4 + 3 ${X} 4`, `6 ${X} 3 + 1`, `4 ${X} 4 + 1`, `5 + 1 + 4`], t6, `12 + 12 = 24.`, 176),
      Q(`Another coaster has 6 rows of 8 seats. How many riders?`, mul(6, 8), t6, `5 ${X} 8 + 1 ${X} 8 = 40 + 8 = 48.`, 176),
      Q(`3 ${X} 9 = 27, so 6 ${X} 9 = ?`, mul(6, 9), t6, `Double 27: 54.`, 177),
      Q(`15 = 3 ${X} 5, so ___ = 5 ${X} 6`, mul(5, 6), t6, `Double 15: 30.`, 177),
      Q(`24 = 8 ${X} 3, so 8 ${X} 6 = ?`, mul(8, 6), t6, `Double 24: 48.`, 177),
      Q(`6 ${X} 3 = 18, so 6 ${X} ___ = 36`, fac(6, [3, 9, 12]), t6, `Double 18 is 36, so the factor doubles: 6.`, 177),
      Q(`Paul packs 8 boxes with 6 snack bags in each. How many snack bags?`, mul(8, 6), t6, `8 ${X} 6 = 48.`, 177),
      Q(`Roger puts 5 basketballs in each of 6 crates. How many basketballs?`, mul(6, 5), t6, `6 ${X} 5 = 30.`, 177),
      Q(`Brittany writes 7 ${X} 6 = 4 ${X} 3 + 3 ${X} 3 = 21. Is she correct?`, ["No: 7 × 6 = 5 × 6 + 2 × 6 = 42", "Yes", "No, it is 36", "No, it is 49"], t6, `She changed both factors. 7 ${X} 6 = 42.`, 177),
      Q(`6 ${X} 7 = ?`, mul(6, 7), t6, `5 ${X} 7 + 7 = 35 + 7 = 42.`, 178),
      Q(`30 = ___ ${X} 6`, fac(5, [6, 24, 4]), t6, `5 ${X} 6 = 30.`, 178),
      Q(`9 ${X} 6 = ?`, mul(9, 6), t6, `5 ${X} 9 + 9 = 45 + 9 = 54.`, 178),
      Q(`Which is equal to 6 ${X} 5?`, [`5 ${X} 5 + 1 ${X} 5`, `5 ${X} 4 + 1 ${X} 1`, `3 ${X} 3 + 4 ${X} 1`, `6 ${X} 3`], t6, `25 + 5 = 30.`, 178),
      Q(`Why is a product of 6 also a product of 3?`, ["6 is double 3, so 6 × n = 3 × (2 × n)", "6 is odd", "3 + 3 = 9", "It is not"], t6, `For example 6 ${X} 4 = 24 = 3 ${X} 8.`, 178)
    ]),
    "g3/5-5": L("5-5", "Use Properties to Multiply by 8", "Multiply by 8", "3055", "pp. 179–182",
      { a: "#eab308", b: "#fde047", soft: "#fffbea", ink: "#713f12" }, "🌻", "I can double a 4s fact, or use a 5s fact and a 3s fact, to multiply by 8.", [
      Q(`A gardener plants 8 rows of 6 sunflowers. How many sunflowers?${dots(8, 6)}`, mul(8, 6), t8, `4 ${X} 6 = 24, doubled is 48.`, 180),
      Q(`Which uses a 5s fact and a 3s fact to find 8 ${X} 6?`, [`5 ${X} 6 + 3 ${X} 6`, `5 ${X} 3 + 6`, `8 ${X} 5 + 3`, `5 + 3 + 6`], t8, `30 + 18 = 48.`, 180),
      Q(`Why is an 8s fact always double a 4s fact?`, ["8 is 4 + 4", "8 is 5 + 3", "8 is odd", "4 is double 8"], t8, `8 groups is two sets of 4 groups.`, 180),
      Q(`3 ${X} 4 = 12. Use it to find 3 ${X} 8.`, mul(3, 8), t8, `8 is double 4, so double 12: 24.`, 181),
      Q(`Jonathan puts cubes in 8 rows of 6. How many cubes?`, mul(8, 6), t8, `8 ${X} 6 = 48.`, 181),
      Q(`2 ${X} 3 = 6, 4 ${X} 3 = 12, so 8 ${X} 3 = ?`, mul(8, 3), t8, `Double 12: 24.`, 181),
      Q(`2 ${X} 4 = 8, 4 ${X} 4 = 16, so 8 ${X} 4 = ?`, mul(8, 4), t8, `Double 16: 32.`, 181),
      Q(`2 ${X} 5 = 10, 4 ${X} 5 = 20, so 8 ${X} 5 = ?`, mul(8, 5), t8, `Double 20: 40.`, 181),
      Q(`5 ${X} 9 = 45 and 3 ${X} 9 = 27. What is 8 ${X} 9?`, mul(8, 9), t8, `45 + 27 = 72.`, 181),
      Q(`Tobias finds 4 ${X} 8 by splitting either factor into equal parts. Do you agree?`, ["Yes: 2 × 8 + 2 × 8 or 4 × 4 + 4 × 4", "No", "Only 4 can be split", "Only 8 can be split"], t8, `Both give 32.`, 182),
      Q(`7 ${X} 8 = ?`, mul(7, 8), t8, `5 ${X} 8 + 2 ${X} 8 = 40 + 16 = 56.`, 182),
      Q(`6 ${X} 8 = ?`, mul(6, 8), t8, `Double 3 ${X} 8: 24 + 24 = 48.`, 182),
      Q(`8 ${X} 8 = ?`, mul(8, 8), t8, `Double 4 ${X} 8: 32 + 32 = 64.`, 182),
      Q(`1 ${X} 8 = ?`, ["8", "1", "9", "0"], t8, `Any number ${X} 1 is itself.`, 181),
      Q(`7 players each have 8 tokens. How many tokens?`, mul(7, 8), t8, `7 ${X} 4 = 28, doubled is 56.`, 182)
    ]),
    "g3/5-6": L("5-6", "Use Properties to Multiply by 7 and 9", "Multiply by 7 and 9", "3056", "pp. 183–186",
      { a: "#8b5cf6", b: "#c4b5fd", soft: "#f5f1ff", ink: "#3b0764" }, "📚", "I can use a 5s fact to help me find 7s and 9s facts.", [
      Q(`Dustin places 9 books on each of 7 shelves. How many books?${dots(7, 9)}`, mul(7, 9), t79, `5 ${X} 9 + 2 ${X} 9 = 45 + 18 = 63.`, 184),
      Q(`Which decomposes 9 to find 7 ${X} 9?`, [`7 ${X} 5 + 7 ${X} 4`, `7 ${X} 5 + 4`, `5 ${X} 4 + 7`, `7 + 5 + 4`], t79, `35 + 28 = 63.`, 184),
      Q(`Is it always true that a 7s fact can be decomposed into a 5s fact and a 2s fact?`, ["Yes, because 7 = 5 + 2", "No", "Only for 7 × 7", "Only for even numbers"], t79, `For example 7 ${X} 4 = 5 ${X} 4 + 2 ${X} 4.`, 183),
      Q(`Carley hangs 9 photos in each of 6 rows. How many photos?`, mul(6, 9), t79, `6 ${X} 5 + 6 ${X} 4 = 30 + 24 = 54.`, 184),
      Q(`7 ${X} 9 = ?`, mul(7, 9), t79, `63.`, 185),
      Q(`9 ${X} 6 = ?`, mul(9, 6), t79, `5 ${X} 6 + 4 ${X} 6 = 30 + 24 = 54.`, 185),
      Q(`___ ${X} 9 = 18`, fac(2, [9, 3, 16]), t79, `2 ${X} 9 = 18.`, 185),
      Q(`5 ${X} 7 = 7 ${X} ___`, fac(5, [7, 35, 2]), t79, `Order does not change the product.`, 185),
      Q(`___ ${X} 7 = 21`, fac(3, [7, 14, 4]), t79, `3 ${X} 7 = 21.`, 185),
      Q(`7 ${X} 7 = ?`, mul(7, 7), t79, `5 ${X} 7 + 2 ${X} 7 = 35 + 14 = 49.`, 185),
      Q(`9 ${X} 9 = ?`, mul(9, 9), t79, `5 ${X} 9 + 4 ${X} 9 = 45 + 36 = 81.`, 185),
      Q(`8 ${X} 7 = ?`, mul(8, 7), t79, `8 ${X} 5 + 8 ${X} 2 = 40 + 16 = 56.`, 185),
      Q(`Alex arranges rocks in 9 rows of 4. How many rocks?`, mul(9, 4), t79, `5 ${X} 4 + 4 ${X} 4 = 20 + 16 = 36.`, 186),
      Q(`Lula's mother buys 7 packs of 6 smoothies. How many smoothies?`, mul(7, 6), t79, `5 ${X} 6 + 2 ${X} 6 = 30 + 12 = 42.`, 186),
      Q(`Ava has 10 packs of 6 erasers and gives 1 pack away. How many erasers are left?`, mul(9, 6), t79, `9 ${X} 6 = 54.`, 186)
    ]),
    "g3/5-7": L("5-7", "Solve Problems Using Arrays", "Arrays Problems", "3057", "pp. 189–192",
      { a: "#14b8a6", b: "#5eead4", soft: "#ecfdfb", ink: "#134e4a" }, "🏊", "I can solve problems using arrays.", [
      Q(`Kyla adds 8 flags to each of 9 swimming lanes. How many flags?${dots(9, 8)}`, mul(9, 8), arr, `5 ${X} 8 + 4 ${X} 8 = 40 + 32 = 72.`, 190),
      Q(`How could you decompose 8 instead of 9 to find 9 ${X} 8?`, [`9 ${X} 4 + 9 ${X} 4`, `9 ${X} 8 + 1`, `5 ${X} 4 + 8`, `9 + 4 + 4`], arr, `36 + 36 = 72.`, 190),
      Q(`An artist places 7 bowls on each of 6 shelves. How many bowls?`, mul(6, 7), arr, `5 ${X} 7 + 1 ${X} 7 = 35 + 7 = 42.`, 190),
      Q(`A box has 8 rows with 6 soup cans in each row. How many cans?`, mul(8, 6), arr, `8 ${X} 6 = 48.`, 191),
      Q(`The cafeteria has 6 tables with 4 seats each. How many seats?`, mul(6, 4), arr, `6 ${X} 4 = 24.`, 191),
      Q(`8 ${X} 5 = ?`, mul(8, 5), arr, `40.`, 191),
      Q(`? = 7 ${X} 6`, mul(7, 6), arr, `42.`, 191),
      Q(`6 ${X} ___ = 54`, fac(9, [8, 6, 48]), arr, `6 ${X} 9 = 54.`, 191),
      Q(`4 ${X} ___ = 36`, fac(9, [8, 32, 6]), arr, `4 ${X} 9 = 36.`, 191),
      Q(`___ ${X} 8 = 56`, fac(7, [6, 8, 48]), arr, `7 ${X} 8 = 56.`, 191),
      Q(`72 = ___ ${X} 8`, fac(9, [8, 7, 64]), arr, `9 ${X} 8 = 72.`, 191),
      Q(`The first hotel floor has 9 hallways with 9 doors each. How many doors?`, mul(9, 9), arr, `5 ${X} 9 + 4 ${X} 9 = 45 + 36 = 81.`, 192),
      Q(`The second floor has 9 hallways with 6 doors each. How many doors?`, mul(9, 6), arr, `9 ${X} 6 = 54.`, 192),
      Q(`Sawyer finds 7 ${X} 9. After drawing an array, what is her first step?`, ["Decompose 9 into 4 and 5", "Add 28 and 35", "Find 7 × 9 = 63", "Find 7 × 4 and 7 × 5"], arr, `Decompose, multiply the parts, add them, then write the product.`, 192),
      Q(`A garden has 7 rows of 8 plants. How many plants?`, mul(7, 8), arr, `7 ${X} 5 + 7 ${X} 3 = 35 + 21 = 56.`, 190)
    ])
  });
})();
