/* Grade 3 · Reveal Math · Unit 4: Use Patterns to Multiply by 0, 1, 2, 5, and 10 (Lessons 4-1 to 4-6)
   Questions follow the Student Edition (Vol. 1, pp. 129–154). First choice is correct (shuffled on screen).
   Pictures come from g3kit.js (window.G3). */
(function () {
  const { dots, groups } = window.G3;
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) =>
    ({ num, grade: 3, topic: 4, title, short, pin, pages, theme, icon, goal, questions });
  const X = "×", D = "÷";
  const opts = (r, w) => { const out = [String(r)]; for (const v of w) if (out.length < 4 && v >= 0 && !out.includes(String(v))) out.push(String(v)); return out; };
  const mul = (a, b) => opts(a * b, [a + b, a * b + b, a * b - b, a * b + a, a * b + 1]);
  const fac = (r, w) => opts(r, w);

  const two = M("Multiply by 2", `Multiplying by 2 is <b>doubling</b>. Multiples of 2 end in 0, 2, 4, 6 or 8.`,
    `2 ${X} 7`, [`Double 7: 7 + 7`, `= 14`], "14");
  const five = M("Multiply by 5", `Skip count by 5s. Multiples of 5 end in <b>0 or 5</b>.`,
    `6 ${X} 5`, [`5, 10, 15, 20, 25, 30`], "30");
  const ten = M("Multiply by 10", `10 ${X} a digit: the digit goes in the <b>tens</b> place and a <b>0</b> in the ones place.`,
    `8 ${X} 10`, [`8 tens`, `= 80`], "80");
  const one0 = M("Multiply by 1 and 0", `Any number ${X} <b>1</b> = the same number. Any number ${X} <b>0</b> = 0.`,
    `7 ${X} 1 and 7 ${X} 0`, [`7 groups of 1 = 7`, `7 groups of 0 = 0`], "7 and 0");
  const flu = M("Multiply fluently", `Use the patterns: ${X}10 ends in 0 · ${X}5 ends in 0 or 5 · ${X}2 is doubling · ${X}1 is itself · ${X}0 is 0.`,
    `4 ${X} 5`, [`Skip count: 5, 10, 15, 20`], "20");
  const eqg = M("Equal-groups problems", `Write a multiplication or division equation with <b>?</b> for the unknown. 5 ${X} ? = 20 and 20 ${D} 5 = ? ask the same question.`,
    `20 children in 5 equal groups`, [`5 ${X} ? = 20`, `5 ${X} 4 = 20`], "4 in each group");

  Object.assign(window.LESSONS, {
    "g3/4-1": L("4-1", "Use Patterns to Multiply by 2", "Multiply by 2", "3041", "pp. 129–132",
      { a: "#ef4444", b: "#fca5a5", soft: "#fff1f1", ink: "#450a0a" }, "🌶️", "I can use patterns to multiply by 2.", [
      Q(`Melanie doubles the salsa recipe. It needs 2 cloves of garlic. How many cloves for the double recipe?${groups(2, 2)}`, mul(2, 2), two, `2 ${X} 2 = 4 cloves.`, 130),
      Q(`The recipe needs 4 peppers. How many for a double recipe?`, mul(2, 4), two, `Double 4: 2 ${X} 4 = 8.`, 130),
      Q(`The recipe needs 5 tomatoes. How many for a double recipe?`, mul(2, 5), two, `2 ${X} 5 = 10 tomatoes.`, 130),
      Q(`Melanie packs 7 baby carrots in each of 2 lunches. How many carrots?`, mul(2, 7), two, `7 + 7 = 14.`, 130),
      Q(`Which digit can a multiple of 2 NOT end in?`, ["5", "0", "4", "8"], two, `Multiples of 2 are even: they end in 0, 2, 4, 6 or 8.`, 130),
      Q(`Byron uses 2 cups of flour for each loaf. How many cups for 6 loaves?`, mul(6, 2), two, `6 ${X} 2 = 12 cups.`, 131),
      Q(`Peter boils potatoes 2 minutes for every pound. How long for 8 pounds?`, opts(16, [10, 18, 14]).map((v) => v + " minutes"), two, `8 ${X} 2 = 16 minutes.`, 131),
      Q(`Which doubles fact matches 2 ${X} 5 = ?`, ["5 + 5", "2 + 2", "7 + 7", "2 + 5"], two, `2 groups of 5 is 5 + 5.`, 131),
      Q(`2 ${X} 9 = ?`, mul(2, 9), two, `Double 9: 18.`, 131),
      Q(`? = 2 ${X} 10`, mul(2, 10), two, `Double 10: 20.`, 131),
      Q(`8 = ___ ${X} 2`, fac(4, [6, 16, 2]), two, `4 ${X} 2 = 8.`, 131),
      Q(`___ ${X} 2 = 6`, fac(3, [4, 12, 8]), two, `3 ${X} 2 = 6.`, 131),
      Q(`Matthew's program has 6 lines of code. Grace's has double that. How many lines does Grace's have?`, mul(6, 2), two, `Double 6: 12 lines.`, 132),
      Q(`Jenine has 7 pencils. Karly has double that number. How many does Karly have?`, mul(7, 2), two, `7 + 7 = 14.`, 132),
      Q(`Arya buys the same number of balloons for each of her 2 brothers. Which total is possible?`, ["12", "9", "15", "7"], two, `The total is 2 ${X} a number, so it must be even.`, 131)
    ]),
    "g3/4-2": L("4-2", "Use Patterns to Multiply by 5", "Multiply by 5", "3042", "pp. 133–136",
      { a: "#f59e0b", b: "#fcd34d", soft: "#fffaeb", ink: "#78350f" }, "📷", "I can use patterns to multiply by 5.", [
      Q(`Ryo puts 5 photos on each page. How many photos on 6 pages?${dots(6, 5)}`, mul(6, 5), five, `5, 10, 15, 20, 25, 30.`, 134),
      Q(`How many photos on 4 pages of 5?`, mul(4, 5), five, `4 ${X} 5 = 20.`, 134),
      Q(`Cho gives 5 trading cards to each friend. Which total could she give away?`, ["35", "32", "21", "18"], five, `Multiples of 5 end in 0 or 5.`, 134),
      Q(`What do you know about the products of 5s facts?`, ["They end in 0 or 5", "They are always even", "They end in 5 only", "They are always odd"], five, `5, 10, 15, 20 … end in 5 or 0.`, 135),
      Q(`Sheila says knowing 3 ${X} 5 helps you remember 5 ${X} 3. Is she correct?`, ["Yes, both are 15", "No", "Only for 5s", "No, 5 × 3 is 8"], five, `The order of factors does not change the product.`, 135),
      Q(`5 ${X} 9 = ?`, mul(5, 9), five, `5 ${X} 9 = 45.`, 135),
      Q(`? = 5 ${X} 7`, mul(5, 7), five, `5 ${X} 7 = 35.`, 135),
      Q(`6 ${X} 5 = ?`, mul(6, 5), five, `6 ${X} 5 = 30.`, 135),
      Q(`25 = 5 ${X} ___`, fac(5, [20, 30, 4]), five, `5 ${X} 5 = 25.`, 135),
      Q(`8 ${X} 5 = ?`, mul(8, 5), five, `8 ${X} 5 = 40.`, 135),
      Q(`___ ${X} 5 = 10`, fac(2, [5, 50, 15]), five, `2 ${X} 5 = 10.`, 135),
      Q(`Mary Lou does 5 jumping jacks a day for 4 days. How many jumping jacks?`, mul(4, 5), five, `4 ${X} 5 = 20.`, 136),
      Q(`Sara puts 3 fish in each of 5 tanks. How many fish?`, mul(5, 3), five, `5 ${X} 3 = 15.`, 136),
      Q(`Which equation is true?`, [`3 ${X} 5 = 5 + 5 + 5`, `5 ${X} 3 = 3 + 3 + 3`, `5 ${X} 2 = 5 + 2`, `5 ${X} 4 = 4 + 4 + 4 + 4 + 4 + 4`], five, `3 groups of 5 is 5 + 5 + 5.`, 136),
      Q(`Lee has 32 books. Can he make 5 stacks with the same number in each?`, ["No, 32 is not a multiple of 5", "Yes, 6 in each", "Yes, 7 in each", "Yes, 5 in each"], five, `Multiples of 5 end in 0 or 5. 30 and 35 are close, but 32 is not.`, 136)
    ]),
    "g3/4-3": L("4-3", "Use Patterns to Multiply by 10", "Multiply by 10", "3043", "pp. 139–142",
      { a: "#64748b", b: "#cbd5e1", soft: "#f4f6f9", ink: "#0f172a" }, "🪙", "I can use patterns to multiply by 10.", [
      Q(`Joon has 9 dimes. Each dime is worth 10¢. How much are they worth?`, opts(90, [19, 80, 100]).map((v) => v + "¢"), ten, `9 ${X} 10 = 90¢.`, 140),
      Q(`Cornell knows 8 ${X} 10 = 80 without counting. Which pattern helped him?`, ["The digit 8 goes in the tens place with a 0 in the ones", "Double 8", "Add 10 + 8", "Multiples of 10 end in 5"], ten, `8 tens is 80.`, 140),
      Q(`What do products with a factor of 10 have in the ones place?`, ["0", "5", "1", "10"], ten, `10, 20, 30 … all end in 0.`, 141),
      Q(`Can Paolo's pile of dimes be worth 58¢?`, ["No, the value must end in 0", "Yes, 5 dimes and 8", "Yes, 58 dimes", "Only with 6 dimes"], ten, `Dimes make 10¢, 20¢, 30¢ … so 58¢ is not possible.`, 141),
      Q(`Grace writes 10 lines of code for each action. How many lines for 7 actions?`, mul(7, 10), ten, `7 ${X} 10 = 70.`, 141),
      Q(`5 ${X} 10 = ?`, mul(5, 10), ten, `5 tens = 50.`, 142),
      Q(`10 ${X} ___ = 70`, fac(7, [60, 10, 17]), ten, `10 ${X} 7 = 70.`, 142),
      Q(`? = 6 ${X} 10`, mul(6, 10), ten, `6 tens = 60.`, 142),
      Q(`? = 10 ${X} 2`, mul(10, 2), ten, `2 tens = 20.`, 142),
      Q(`___ ${X} 10 = 90`, fac(9, [80, 10, 19]), ten, `9 ${X} 10 = 90.`, 142),
      Q(`8 ${X} 10 = ?`, mul(8, 10), ten, `8 tens = 80.`, 142),
      Q(`There are 3 logs with 10 frogs on each. How many frogs?`, mul(3, 10), ten, `3 ${X} 10 = 30.`, 142),
      Q(`Larry walks 5 miles each week for 10 weeks. How many miles?`, mul(10, 5), ten, `10 ${X} 5 = 50 miles.`, 142),
      Q(`Which equation is true?`, [`5 ${X} 8 = 4 ${X} 10`, `3 ${X} 5 = 3 ${X} 10`, `10 + 10 = 10 ${X} 10`, `5 ${X} 10 = 15`], ten, `Both are 40.`, 142),
      Q(`Janelle puts her rocks in rows of 10. She has fewer than 11 rows. Which could be her total?`, ["60", "65", "110", "45"], ten, `A multiple of 10 up to 100: 60 is 6 rows.`, 141)
    ]),
    "g3/4-4": L("4-4", "Use Patterns to Multiply by 1 and 0", "Multiply by 1 and 0", "3044", "pp. 143–146",
      { a: "#06b6d4", b: "#67e8f9", soft: "#ecfeff", ink: "#164e63" }, "✏️", "I can use patterns to multiply by 1 and 0.", [
      Q(`Quinn has 2 pencil cases with 1 pencil in each. How many pencils?`, ["2", "1", "0", "3"], one0, `2 ${X} 1 = 2.`, 144),
      Q(`If each of the 2 cases has 0 pencils, how many pencils are there?`, ["0", "2", "1", "20"], one0, `2 ${X} 0 = 0.`, 144),
      Q(`Is it always true that any number of groups of 0 equals 0?`, ["Yes", "No, it equals the number of groups", "Only for small numbers", "No, it equals 1"], one0, `Groups with nothing in them have nothing in all.`, 143),
      Q(`4 nests each have 1 spotted egg. How many spotted eggs?`, ["4", "1", "0", "5"], one0, `4 ${X} 1 = 4.`, 144),
      Q(`4 nests each have 0 brown eggs. How many brown eggs?`, ["0", "4", "1", "40"], one0, `4 ${X} 0 = 0.`, 144),
      Q(`7 ${X} 1 = ?`, ["7", "1", "0", "8"], one0, `Any number ${X} 1 = itself.`, 145),
      Q(`0 = ___ ${X} 1`, ["0", "1", "10", "2"], one0, `0 ${X} 1 = 0.`, 145),
      Q(`4 ${X} ___ = 0`, ["0", "1", "4", "-4"].slice(0, 3), one0, `4 ${X} 0 = 0.`, 145),
      Q(`0 ${X} 6 = ?`, ["0", "6", "1", "60"], one0, `Any number ${X} 0 = 0.`, 145),
      Q(`8 = 1 ${X} ___`, ["8", "1", "0", "7"], one0, `1 ${X} 8 = 8.`, 145),
      Q(`Kelly and Yusif share a box of crackers. They each get 0 crackers. How many were in the box?`, ["0", "2", "1", "20"], one0, `2 ${X} 0 = 0.`, 145),
      Q(`Carter completes 0 levels a day for a week. How many levels?`, ["0", "7", "1", "70"], one0, `7 ${X} 0 = 0.`, 145),
      Q(`Mr. Mustafa buys 1 jersey for each of 9 players. Which equation shows the jerseys?`, [`9 ${X} 1 = 9`, `9 ${X} 0 = 0`, `9 + 1 = 10`, `1 ${X} 1 = 1`], one0, `9 groups of 1.`, 146),
      Q(`Which equation is true?`, [`0 ${X} 3 = 9 ${X} 0`, `6 ${X} 0 = 6`, `8 ${X} 1 = 2 ${X} 4 ${X} 0`, `1 ${X} 10 = 5 ${X} 1`], one0, `Both sides equal 0.`, 146),
      Q(`Elijah says 4 ${X} 0 is like 4 + 0, so 4 ${X} 0 = 4. Do you agree?`, ["No, 4 groups of 0 is 0", "Yes", "No, it is 40", "No, it is 1"], one0, `4 + 0 = 4, but 4 ${X} 0 = 0.`, 146)
    ]),
    "g3/4-5": L("4-5", "Multiply Fluently by 0, 1, 2, 5, and 10", "Multiply Fluently", "3045", "pp. 147–150",
      { a: "#22c55e", b: "#86efac", soft: "#effdf4", ink: "#14532d" }, "🎁", "I can use patterns to multiply fluently by 0, 1, 2, 5, and 10.", [
      Q(`Zion puts 10 stickers in each of 4 gift bags. How many stickers?`, mul(4, 10), flu, `4 ${X} 10 = 40.`, 148),
      Q(`He puts 2 cars in each of 4 bags. How many cars?`, mul(4, 2), flu, `4 ${X} 2 = 8.`, 148),
      Q(`He puts 5 sticky hands in each of 4 bags. How many sticky hands?`, mul(4, 5), flu, `4 ${X} 5 = 20.`, 148),
      Q(`He puts 1 bottle of bubbles in each of 4 bags. How many bottles?`, ["4", "1", "5", "0"], flu, `4 ${X} 1 = 4.`, 148),
      Q(`He puts 0 stamps in each of 4 bags. How many stamps?`, ["0", "4", "1", "40"], flu, `4 ${X} 0 = 0.`, 148),
      Q(`Dina puts stickers in 10 equal rows with fewer than 7 in each row. Which could be her total?`, ["60", "70", "65", "100"], flu, `10 ${X} 6 = 60 (also 10, 20 … 50).`, 148),
      Q(`Multiples of ___ always have 0 in the ones place.`, ["10", "5", "2", "1"], flu, `10, 20, 30 …`, 149),
      Q(`The product of any number and ___ is always 0.`, ["0", "1", "10", "2"], flu, `Zero property.`, 149),
      Q(`5 ${X} 3 = ?`, mul(5, 3), flu, `5 ${X} 3 = 15.`, 149),
      Q(`2 ${X} 7 = ?`, mul(2, 7), flu, `Double 7: 14.`, 149),
      Q(`? = 10 ${X} 4`, mul(10, 4), flu, `4 tens = 40.`, 149),
      Q(`9 ${X} ___ = 9`, ["1", "0", "9", "10"], flu, `9 ${X} 1 = 9.`, 149),
      Q(`Felix has fewer than 10 nickels (5¢ each). Which amount could he have?`, ["35¢", "48¢", "50¢", "52¢"], flu, `7 ${X} 5 = 35¢. With fewer than 10 nickels it must be less than 50¢ and end in 0 or 5.`, 150),
      Q(`Can the Lee family buy 17 mittens if mittens come in pairs?`, ["No, pairs make even numbers", "Yes", "Yes, 8 pairs", "Yes, 17 pairs"], flu, `Multiples of 2 are even; 17 is odd.`, 150),
      Q(`Kayla's number is odd, a product of 5, and a product of 10. Is that possible?`, ["No, products of 10 are even", "Yes, 15", "Yes, 25", "Yes, 50"], flu, `Every product of 10 ends in 0, so it is even.`, 150)
    ]),
    "g3/4-6": L("4-6", "Solve Problems Involving Equal Groups", "Equal-Groups Problems", "3046", "pp. 151–154",
      { a: "#a855f7", b: "#d8b4fe", soft: "#faf3ff", ink: "#3b0764" }, "🎡", "I can solve problems involving equal groups.", [
      Q(`20 children ride in 5 equal groups. How many in each group?${groups(5, 4)}`, fac(4, [5, 15, 25]), eqg, `5 ${X} 4 = 20, so 20 ${D} 5 = 4.`, 152),
      Q(`Which equation fits "20 children in 5 equal groups"?`, [`5 ${X} ? = 20`, `20 ${X} 5 = ?`, `20 + 5 = ?`, `5 − ? = 20`], eqg, `5 groups of an unknown size make 20.`, 152),
      Q(`10 more children join, so 30 ride in 5 equal carts. How many in each cart?`, fac(6, [5, 25, 35]), eqg, `30 ${D} 5 = 6.`, 152),
      Q(`8 friends share 40 apple slices equally. How many does each get?`, fac(5, [8, 32, 48]), eqg, `8 ${X} 5 = 40.`, 153),
      Q(`Bobbie, Wendy and Winston spend $21 in all, the same amount each. How much does each spend?`, ["$7", "$3", "$18", "$24"], eqg, `3 ${X} 7 = 21.`, 153),
      Q(`Jermaine runs 56 minutes over 7 days, the same each day. How many minutes each day?`, fac(8, [7, 49, 63]), eqg, `7 ${X} 8 = 56.`, 153),
      Q(`June earns $25 for 5 hours, the same each hour. How much per hour?`, ["$5", "$20", "$30", "$125"], eqg, `5 ${X} 5 = 25.`, 153),
      Q(`6 ${X} ? = 18 and 18 ${D} 6 = ?. What is the unknown?`, fac(3, [12, 6, 24]), eqg, `6 ${X} 3 = 18.`, 153),
      Q(`8 ${X} ? = 24 and 24 ${D} 8 = ?. What is the unknown?`, fac(3, [16, 8, 32]), eqg, `8 ${X} 3 = 24.`, 153),
      Q(`9 ${X} ? = 36 and 36 ${D} 9 = ?. What is the unknown?`, fac(4, [27, 9, 45]), eqg, `9 ${X} 4 = 36.`, 153),
      Q(`3 ${X} ? = 21 and 21 ${D} 3 = ?. What is the unknown?`, fac(7, [18, 3, 24]), eqg, `3 ${X} 7 = 21.`, 153),
      Q(`Sam bought 4 fair tickets for $20, each the same price. How much is each ticket?`, ["$5", "$4", "$16", "$80"], eqg, `4 ${X} 5 = 20.`, 154),
      Q(`Carlos spends 35 minutes on 5 assignments, the same time on each. How long on each?`, fac(7, [5, 30, 40]).map((v) => v + " minutes"), eqg, `5 ${X} 7 = 35.`, 154),
      Q(`How can you check that 20 ${D} 5 = 4 is correct?`, [`Multiply: 5 ${X} 4 = 20`, `Add 20 + 5`, `Subtract 20 − 5`, `Divide 4 ${D} 5`], eqg, `Multiplication undoes division.`, 152),
      Q(`45 stickers go equally on 5 pages. How many on each page?`, fac(9, [5, 40, 50]), eqg, `5 ${X} 9 = 45.`, 152)
    ])
  });
})();
