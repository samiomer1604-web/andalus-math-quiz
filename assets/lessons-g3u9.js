/* Grade 3 · Reveal Math · Unit 9: Use Multiplication to Divide (Lessons 9-1 to 9-9)
   Questions follow the Student Edition (Vol. 2, pp. 77–114). First choice is correct (shuffled on screen).
   Pictures come from g3kit.js (window.G3). */
(function () {
  const { dots, groups, tri } = window.G3;
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) =>
    ({ num, grade: 3, topic: 9, title, short, pin, pages, theme, icon, goal, questions });
  const X = "×", D = "÷";

  const fam = M("Fact families", `Multiplication and division are related. A <b>fact triangle</b> shows 3 numbers: the product on top and the two factors below. They make 4 related facts.`,
    `42 ${D} 6 = ?`, [`Think: 6 ${X} ? = 42`, `6 ${X} 7 = 42`, `So 42 ${D} 6 = 7`], "7");
  const by = (n, ex, a) => M(`Divide by ${n}`, `To divide by ${n}, think of a related multiplication fact: ${n} ${X} ? = the number you are dividing.`,
    ex, [`Ask: ${n} ${X} what = ${ex.split(" ")[0]}?`, `${n} ${X} ${a} = ${ex.split(" ")[0]}`], String(a));
  const zero = M("Division rules with 0 and 1", `0 ${D} any number (not 0) = 0 · any number ${D} 1 = that number · any number (not 0) ${D} itself = 1 · you <b>cannot</b> divide by 0.`,
    `0 ${D} 4 = ?`, [`4 ${X} ? = 0`, `4 ${X} 0 = 0`], "0");
  const table = M("Use the multiplication table", `Find the known factor's row, go across to the product, then read the unknown factor at the top of that column.`,
    `63 ${D} 9 = ?`, [`Go to the 9s row`, `Find 63 in that row`, `Its column is 7`], "7");
  const fluent = M("Multiply and divide fluently", `Use any strategy: a related fact, patterns (5s end in 0 or 5), or decompose a factor and add the products.`,
    `8 ${X} 5 = ?`, [`5 ${X} 5 = 25`, `3 ${X} 5 = 15`, `25 + 15 = 40`], "40");

  Object.assign(window.LESSONS, {
    "g3/9-1": L("9-1", "Use Multiplication to Solve Division Equations", "Division Equations", "3091", "pp. 77–80",
      { a: "#0ea5e9", b: "#67e8f9", soft: "#e9f8ff", ink: "#0c4a6e" }, "🔺", "I can use a related multiplication fact to solve a division equation.", [
      Q(`42 students volunteer to clean the park. They form groups of 6. How many groups are there?${tri(42, 6, "?")}`, ["7", "6", "8", "36"], fam, `6 ${X} 7 = 42, so 42 ${D} 6 = 7 groups.`, 78),
      Q(`Which multiplication fact helps you solve 42 ${D} 6 = ?`, [`6 ${X} ? = 42`, `42 ${X} 6 = ?`, `6 + ? = 42`, `? ${X} 42 = 6`], fam, `Division is an unknown-factor problem: 6 ${X} ? = 42.`, 78),
      Q(`Which set of facts is the fact family for 6, 7 and 42?`, [`42 ${D} 6 = 7, 42 ${D} 7 = 6, 6 ${X} 7 = 42, 7 ${X} 6 = 42`, `6 + 7 = 13, 13 − 7 = 6`, `42 ${D} 6 = 7 only`, `6 ${X} 42 = 7`], fam, `Related facts use the same 3 numbers.`, 78),
      Q(`48 students sit in equal groups at 8 picnic tables. How many students sit at each table?`, ["6", "8", "40", "7"], fam, `8 ${X} 6 = 48, so 48 ${D} 8 = 6.`, 78),
      Q(`35 ${D} 7 = ?${tri(35, 7, "?")}`, ["5", "6", "4", "28"], fam, `7 ${X} 5 = 35.`, 79),
      Q(`18 ${D} 3 = ?`, ["6", "5", "7", "15"], fam, `3 ${X} 6 = 18.`, 79),
      Q(`Which fact is in the same fact family as 4 ${X} 8 = 32?${tri(32, 4, 8)}`, [`32 ${D} 4 = 8`, `32 ${D} 2 = 16`, `4 + 8 = 12`, `8 ${D} 4 = 2`], fam, `The fact family is 4 ${X} 8, 8 ${X} 4, 32 ${D} 4 and 32 ${D} 8.`, 79),
      Q(`24 ${D} 6 = ?`, ["4", "3", "5", "18"], fam, `6 ${X} 4 = 24.`, 79),
      Q(`? = 21 ${D} 7`, ["3", "4", "14", "2"], fam, `7 ${X} 3 = 21.`, 79),
      Q(`30 ${D} ? = 6`, ["5", "6", "24", "4"], fam, `6 ${X} 5 = 30.`, 79),
      Q(`72 ${D} 9 = ?`, ["8", "7", "9", "63"], fam, `9 ${X} 8 = 72.`, 79),
      Q(`20 books are on shelves with 5 books on each shelf. How many shelves are there?`, ["4", "5", "15", "25"], fam, `5 ${X} 4 = 20, so 20 ${D} 5 = 4 shelves.`, 80),
      Q(`Malia practises piano 4 times each week for 40 minutes in all. How many minutes is each practice?`, ["10", "4", "36", "8"], fam, `4 ${X} 10 = 40, so 40 ${D} 4 = 10 minutes.`, 80),
      Q(`Cameron's fact triangle has ? on top and 10 and 2 at the bottom. He says he can write two division facts. Is he right?${tri("?", 10, 2)}`, [`Yes: the top is 20, so 20 ${D} 10 = 2 and 20 ${D} 2 = 10`, "No, you cannot divide with an unknown", "No, there is only one fact", `Yes: 10 ${D} 2 = 5 and 2 ${D} 10 = 5`], fam, `10 ${X} 2 = 20, so the family is 20 ${D} 10 = 2 and 20 ${D} 2 = 10.`, 80),
      Q(`8 = 64 ${D} ?`, ["8", "7", "9", "56"], fam, `8 ${X} 8 = 64.`, 79)
    ]),

    "g3/9-2": L("9-2", "Divide by 2", "Divide by 2", "3092", "pp. 81–84",
      { a: "#16a34a", b: "#86efac", soft: "#ecfdf3", ink: "#14532d" }, "🫐", "I can use multiplication to divide by 2.", [
      Q(`Kobe divides 20 blueberries evenly between 2 bowls. How many go in each bowl?${groups(2, 10)}`, ["10", "8", "18", "22"], by(2, "20 ÷ 2", 10), `2 ${X} 10 = 20, so 20 ${D} 2 = 10.`, 82),
      Q(`Kobe divides 18 raspberries evenly between 2 bowls. How many go in each bowl?${tri(18, 9, 2)}`, ["9", "8", "16", "36"], by(2, "18 ÷ 2", 9), `2 ${X} 9 = 18.`, 82),
      Q(`Kobe divides 16 strawberries equally between 2 bowls. How many go in each bowl?`, ["8", "6", "14", "32"], by(2, "16 ÷ 2", 8), `2 ${X} 8 = 16.`, 82),
      Q(`Which equation helps you solve 14 ${D} 2 = ?`, [`? ${X} 2 = 14`, `14 ${X} 2 = ?`, `? ${X} 2 = 2`, `14 + 2 = ?`], by(2, "14 ÷ 2", 7), `Division by 2 is the same as asking 2 times what makes 14.`, 83),
      Q(`12 ${D} 2 = ?`, ["6", "5", "10", "24"], by(2, "12 ÷ 2", 6), `2 ${X} 6 = 12.`, 83),
      Q(`? = 8 ${D} 2`, ["4", "6", "16", "3"], by(2, "8 ÷ 2", 4), `2 ${X} 4 = 8.`, 83),
      Q(`? = 18 ${D} 2`, ["9", "8", "16", "20"], by(2, "18 ÷ 2", 9), `2 ${X} 9 = 18.`, 83),
      Q(`2 ${D} 2 = ?`, ["1", "0", "2", "4"], by(2, "2 ÷ 2", 1), `2 ${X} 1 = 2.`, 83),
      Q(`6 ${D} 2 = ?`, ["3", "4", "2", "12"], by(2, "6 ÷ 2", 3), `2 ${X} 3 = 6.`, 83),
      Q(`10 ${D} 2 = ?${dots(2, 5)}`, ["5", "8", "12", "20"], by(2, "10 ÷ 2", 5), `2 rows of 5: 2 ${X} 5 = 10.`, 83),
      Q(`Jin is finding the unknown in 16 ${D} ? = 2. Which fact helps?`, [`2 ${X} 8 = 16`, `2 ${X} 2 = 4`, `16 ${X} 2 = 32`, `8 + 8 = 16`], by(2, "16 ÷ 2", 8), `2 ${X} 8 = 16, so 16 ${D} 8 = 2.`, 84),
      Q(`Priya has 14 stickers. She gives half of them to Brock. How many does each have?`, ["7", "6", "12", "28"], by(2, "14 ÷ 2", 7), `Half means divide by 2: 14 ${D} 2 = 7.`, 84),
      Q(`Malik divides a 20-meter cable in half. How long is each half?`, ["10 meters", "18 meters", "40 meters", "2 meters"], by(2, "20 ÷ 2", 10), `20 ${D} 2 = 10.`, 84),
      Q(`How are multiplying by 2 and dividing by 2 related?`, ["Dividing by 2 undoes multiplying by 2", "They give the same answer", "They are not related", "Dividing by 2 adds 2"], by(2, "12 ÷ 2", 6), `2 ${X} 6 = 12 and 12 ${D} 2 = 6 use the same numbers.`, 82),
      Q(`A fact triangle has 12 on top and x and y at the bottom. Which pair could x and y be?`, ["2 and 6", "2 and 5", "4 and 4", "10 and 2"], fam, `2 ${X} 6 = 12 (3 and 4, or 1 and 12 also work).`, 84)
    ]),

    "g3/9-3": L("9-3", "Divide by 5 and 10", "Divide by 5 and 10", "3093", "pp. 85–88",
      { a: "#ca8a04", b: "#fde047", soft: "#fffbe6", ink: "#713f12" }, "🪙", "I can use multiplication to divide by 5 and 10.", [
      Q(`Padma trades 50 pennies for nickels (5 cents each). How many nickels does she get?`, ["10", "5", "45", "250"], by(5, "50 ÷ 5", 10), `5 ${X} 10 = 50, so 50 ${D} 5 = 10 nickels.`, 86),
      Q(`Padma trades 50 pennies for dimes (10 cents each). How many dimes does she get?`, ["5", "10", "40", "500"], by(10, "50 ÷ 10", 5), `10 ${X} 5 = 50, so 50 ${D} 10 = 5 dimes.`, 86),
      Q(`35 ${D} 5 = ?`, ["7", "6", "30", "8"], by(5, "35 ÷ 5", 7), `5 ${X} 7 = 35.`, 86),
      Q(`90 ${D} 10 = ?`, ["9", "8", "80", "10"], by(10, "90 ÷ 10", 9), `10 ${X} 9 = 90.`, 86),
      Q(`Which equation helps you find 20 ${D} 5 = ?`, [`? ${X} 5 = 20`, `20 ${X} 5 = ?`, `? = 20 ${X} 5`, `20 ${X} ? = 5`], by(5, "20 ÷ 5", 4), `5 times what is 20? 4.`, 87),
      Q(`40 ${D} 5 = ?`, ["8", "9", "35", "6"], by(5, "40 ÷ 5", 8), `5 ${X} 8 = 40.`, 87),
      Q(`45 ${D} 5 = ?`, ["9", "8", "40", "7"], by(5, "45 ÷ 5", 9), `5 ${X} 9 = 45.`, 87),
      Q(`60 ${D} 10 = ?`, ["6", "7", "50", "60"], by(10, "60 ÷ 10", 6), `10 ${X} 6 = 60.`, 87),
      Q(`10 ${D} 10 = ?`, ["1", "0", "10", "100"], by(10, "10 ÷ 10", 1), `10 ${X} 1 = 10.`, 87),
      Q(`? = 70 ${D} 10`, ["7", "6", "60", "8"], by(10, "70 ÷ 10", 7), `10 ${X} 7 = 70.`, 87),
      Q(`Which facts are in the fact family for 5, 2 and 10?`, [`2 ${X} 5 = 10, 5 ${X} 2 = 10, 10 ${D} 2 = 5, 10 ${D} 5 = 2`, `5 + 2 = 7, 10 − 5 = 5`, `5 ${X} 10 = 50, 50 ${D} 10 = 5`, `10 ${D} 5 = 5`], fam, `The 3 numbers are 2, 5 and 10.`, 87),
      Q(`Maya wants to find the unknown in 30 ${D} ? = 10. Which fact helps?`, [`10 ${X} 3 = 30`, `10 ${X} 10 = 100`, `30 ${X} 10 = 300`, `5 ${X} 5 = 25`], by(10, "30 ÷ 10", 3), `10 ${X} 3 = 30, so 30 ${D} 3 = 10.`, 88),
      Q(`Leon has 60 tickets and wants exactly 6 prizes. Gum costs 2 tickets, an eraser 4, a sticky hand 5 and a yo-yo 10. Which 6 prizes use all his tickets?`, ["6 yo-yos", "6 sticky hands", "6 erasers", "6 gums"], by(10, "60 ÷ 10", 6), `60 ${D} 10 = 6, so 6 yo-yos use all 60 tickets.`, 88),
      Q(`500 ${D} 100 = ?`, ["5", "50", "400", "10"], by(100, "500 ÷ 100", 5), `100 ${X} 5 = 500.`, 88),
      Q(`Why is the quotient in 50 ${D} 5 = 10 the same as a factor in 5 ${X} 10 = 50?`, ["Division finds the unknown factor", "Because 50 is even", "Because 5 + 5 = 10", "It is a coincidence"], by(5, "50 ÷ 5", 10), `Division asks: 5 times what makes 50? The answer is the missing factor, 10.`, 86)
    ]),

    "g3/9-4": L("9-4", "Understand Division with 1 and 0", "Division with 1 and 0", "3094", "pp. 89–92",
      { a: "#64748b", b: "#cbd5e1", soft: "#f1f5f9", ink: "#1e293b" }, "0️⃣", "I can explain the rules for dividing with 0 and 1.", [
      Q(`0 ${D} 4 = ?`, ["0", "4", "1", "It cannot be done"], zero, `4 ${X} 0 = 0, so 0 ${D} 4 = 0.`, 90),
      Q(`4 ${D} 1 = ?`, ["4", "1", "0", "5"], zero, `1 ${X} 4 = 4, so 4 ${D} 1 = 4.`, 90),
      Q(`4 ${D} 4 = ?`, ["1", "4", "0", "16"], zero, `4 ${X} 1 = 4, so 4 ${D} 4 = 1.`, 90),
      Q(`What is 4 ${D} 0?`, ["It cannot be done", "0", "4", "1"], zero, `You cannot split objects into 0 groups, and no number times 0 gives 4.`, 90),
      Q(`When you divide 0 by a nonzero number, the quotient is always…`, ["0", "1", "the same number", "10"], zero, `0 shared among any number of groups is 0 in each.`, 91),
      Q(`When the dividend and divisor are the same nonzero number, the quotient is always…`, ["1", "0", "the same number", "2"], zero, `Any number (not 0) divided by itself is 1.`, 91),
      Q(`It is not possible to divide a number by…`, ["0", "1", "10", "itself"], zero, `Division by 0 cannot be done.`, 91),
      Q(`When the divisor is ___, the quotient is the same as the dividend.`, ["1", "0", "10", "the dividend"], zero, `Any number divided by 1 is that number.`, 91),
      Q(`7 ${D} 7 = ?`, ["1", "7", "0", "14"], zero, `7 ${X} 1 = 7.`, 91),
      Q(`8 ${D} 1 = ?`, ["8", "1", "0", "9"], zero, `1 ${X} 8 = 8.`, 91),
      Q(`? = 0 ${D} 10`, ["0", "10", "1", "It cannot be done"], zero, `10 ${X} 0 = 0.`, 91),
      Q(`Which equation CANNOT be solved?`, [`5 ${D} 0 = ?`, `0 ${D} 5 = ?`, `5 ${D} 1 = ?`, `5 ${D} 5 = ?`], zero, `You cannot divide by 0.`, 91),
      Q(`5 erasers, 5 pencils and 10 pens are shared equally among 5 bags. How many of each item are in each bag?`, ["1 eraser, 1 pencil, 2 pens", "5 erasers, 5 pencils, 10 pens", "1 of each", "0 erasers, 1 pencil, 2 pens"], zero, `5 ${D} 5 = 1, 5 ${D} 5 = 1, 10 ${D} 5 = 2.`, 92),
      Q(`Which fact is incorrect?`, [`4 ${D} 0 = 0`, `8 ${D} 1 = 8`, `9 ${D} 9 = 1`, `0 ${D} 10 = 0`], zero, `4 ${D} 0 cannot be done, so 4 ${D} 0 = 0 is incorrect.`, 92),
      Q(`10 = 10 ${D} ?`, ["1", "10", "0", "100"], zero, `10 ${D} 1 = 10.`, 91)
    ]),

    "g3/9-5": L("9-5", "Divide by 3 and 6", "Divide by 3 and 6", "3095", "pp. 93–96",
      { a: "#db2777", b: "#f9a8d4", soft: "#fff0f6", ink: "#831843" }, "🔷", "I can use multiplication to divide by 3 and 6.", [
      Q(`Gia makes triangles (3 sides) with 24 craft sticks, one stick per side. How many triangles can she make?${dots(3, 8)}`, ["8", "6", "21", "4"], by(3, "24 ÷ 3", 8), `8 ${X} 3 = 24, so 24 ${D} 3 = 8 triangles.`, 94),
      Q(`Gia makes hexagons (6 sides) with 24 craft sticks. How many hexagons can she make?${tri(24, 6, "?")}`, ["4", "6", "18", "3"], by(6, "24 ÷ 6", 4), `4 ${X} 6 = 24, so 24 ${D} 6 = 4 hexagons.`, 94),
      Q(`A sheet of 30 stickers has 3 equal rows. How many stickers are in each row?`, ["10", "9", "27", "6"], by(3, "30 ÷ 3", 10), `3 ${X} 10 = 30.`, 94),
      Q(`Another sheet of 30 stickers has 6 equal rows. How many stickers are in each row?`, ["5", "6", "24", "4"], by(6, "30 ÷ 6", 5), `6 ${X} 5 = 30.`, 94),
      Q(`6 ${D} 6 = ?`, ["1", "0", "6", "36"], by(6, "6 ÷ 6", 1), `6 ${X} 1 = 6.`, 95),
      Q(`? = 27 ${D} 3`, ["9", "8", "24", "7"], by(3, "27 ÷ 3", 9), `3 ${X} 9 = 27.`, 95),
      Q(`54 ${D} 6 = ?`, ["9", "8", "48", "7"], by(6, "54 ÷ 6", 9), `6 ${X} 9 = 54.`, 95),
      Q(`? = 18 ${D} 6`, ["3", "2", "12", "4"], by(6, "18 ÷ 6", 3), `6 ${X} 3 = 18.`, 95),
      Q(`21 ${D} 3 = ?`, ["7", "6", "18", "8"], by(3, "21 ÷ 3", 7), `3 ${X} 7 = 21.`, 95),
      Q(`15 ${D} 3 = ?`, ["5", "4", "12", "6"], by(3, "15 ÷ 3", 5), `3 ${X} 5 = 15.`, 95),
      Q(`? = 36 ${D} 6`, ["6", "5", "30", "7"], by(6, "36 ÷ 6", 6), `6 ${X} 6 = 36.`, 95),
      Q(`What is the unknown number?${tri(48, "?", 6)}`, ["8", "7", "42", "9"], by(6, "48 ÷ 6", 8), `6 ${X} 8 = 48.`, 95),
      Q(`Dante sets 6 plates on each table. He uses 42 plates. How many tables does he set?`, ["7", "6", "36", "8"], by(6, "42 ÷ 6", 7), `6 ${X} 7 = 42.`, 96),
      Q(`A recipe uses 18 cups of flour, 6 eggs and 3 cups of milk. Saffron divides the recipe by 3. How much flour does she use?`, ["6 cups", "3 cups", "15 cups", "9 cups"], by(3, "18 ÷ 3", 6), `18 ${D} 3 = 6 cups (and 2 eggs, 1 cup of milk).`, 96),
      Q(`Abby packs 36 granola bars in bags of 3, or in bags of 6. How do the numbers of bags compare?`, ["12 bags of 3, but only 6 bags of 6", "6 bags of 3, 12 bags of 6", "The same number of bags", "12 bags either way"], by(3, "36 ÷ 3", 12), `36 ${D} 3 = 12 and 36 ${D} 6 = 6: bigger bags means fewer bags.`, 96)
    ]),

    "g3/9-6": L("9-6", "Divide by 4 and 8", "Divide by 4 and 8", "3096", "pp. 97–100",
      { a: "#ea580c", b: "#fdba74", soft: "#fff4ec", ink: "#7c2d12" }, "🎲", "I can use multiplication to divide by 4 and 8.", [
      Q(`Grant divides 16 game pieces into 4 equal groups. How many pieces are in each group?${groups(4, 4)}`, ["4", "2", "12", "8"], by(4, "16 ÷ 4", 4), `4 ${X} 4 = 16.`, 98),
      Q(`Grant divides 16 game pieces into 8 equal groups. How many pieces are in each group?${tri(16, "?", 8)}`, ["2", "4", "8", "6"], by(8, "16 ÷ 8", 2), `2 ${X} 8 = 16.`, 98),
      Q(`Maya puts 32 pencils equally into 4 boxes. How many pencils are in each box?`, ["8", "6", "28", "9"], by(4, "32 ÷ 4", 8), `4 ${X} 8 = 32.`, 98),
      Q(`40 ${D} 8 = ?`, ["5", "4", "32", "6"], by(8, "40 ÷ 8", 5), `8 ${X} 5 = 40.`, 99),
      Q(`? = 40 ${D} 4`, ["10", "8", "36", "9"], by(4, "40 ÷ 4", 10), `4 ${X} 10 = 40.`, 99),
      Q(`? = 64 ${D} 8`, ["8", "7", "56", "9"], by(8, "64 ÷ 8", 8), `8 ${X} 8 = 64.`, 99),
      Q(`8 ${D} 4 = ?`, ["2", "4", "1", "32"], by(4, "8 ÷ 4", 2), `4 ${X} 2 = 8.`, 99),
      Q(`? = 28 ${D} 4`, ["7", "6", "24", "8"], by(4, "28 ÷ 4", 7), `4 ${X} 7 = 28.`, 99),
      Q(`24 ${D} 4 = ?`, ["6", "5", "20", "8"], by(4, "24 ÷ 4", 6), `4 ${X} 6 = 24.`, 99),
      Q(`? = 72 ${D} 8`, ["9", "8", "64", "7"], by(8, "72 ÷ 8", 9), `8 ${X} 9 = 72.`, 99),
      Q(`What is the unknown number?${tri(56, "?", 8)}`, ["7", "6", "48", "8"], by(8, "56 ÷ 8", 7), `7 ${X} 8 = 56.`, 99),
      Q(`Which facts complete the fact family for 8 ${X} 10 = 80?`, [`10 ${X} 8 = 80, 80 ${D} 8 = 10, 80 ${D} 10 = 8`, `8 + 10 = 18, 18 − 8 = 10`, `80 ${D} 2 = 40`, `8 ${D} 10 = 80`], fam, `The fact family uses 8, 10 and 80.`, 99),
      Q(`There are 36 quarts of milk. 1 gallon = 4 quarts. How many gallons is that?`, ["9", "8", "32", "40"], by(4, "36 ÷ 4", 9), `4 ${X} 9 = 36, so 36 quarts = 9 gallons.`, 100),
      Q(`Which word problem matches 56 ${D} 8?`, ["56 apples are shared equally into 8 bags. How many in each bag?", "There are 56 apples and 8 more. How many in all?", "8 bags each have 56 apples. How many in all?", "There are 56 apples. 8 are eaten. How many are left?"], by(8, "56 ÷ 8", 7), `Sharing 56 equally into 8 groups is 56 ${D} 8 = 7.`, 100),
      Q(`Why can any number that divides evenly by 8 also be divided by 4?`, ["8 is 2 groups of 4, so 8s can always be split into 4s", "Because 8 is bigger than 4", "Because 4 + 4 = 8 is odd", "It is not true"], by(4, "16 ÷ 4", 4), `8 = 2 ${X} 4, so a number made of 8s is also made of 4s.`, 100)
    ]),

    "g3/9-7": L("9-7", "Divide by 9", "Divide by 9", "3097", "pp. 103–106",
      { a: "#7c3aed", b: "#c4b5fd", soft: "#f5f0ff", ink: "#3b0764" }, "9️⃣", "I can use multiplication to divide by 9.", [
      Q(`63 ${D} 9 = ?`, ["7", "6", "8", "54"], table, `9 ${X} 7 = 63.`, 104),
      Q(`How can you use a multiplication fact table to find 63 ${D} 9?`, ["Find 63 in the 9s row, then read the number at the top of its column", "Add 63 and 9", "Find 63 in the 0s row", "Read across the top row only"], table, `The unknown factor labels the column where the product is found.`, 104),
      Q(`54 ${D} ? = 9`, ["6", "5", "7", "45"], table, `9 ${X} 6 = 54, so 54 ${D} 6 = 9.`, 104),
      Q(`45 ${D} 9 = ?`, ["5", "4", "6", "36"], table, `9 ${X} 5 = 45.`, 105),
      Q(`54 ${D} 9 = ?`, ["6", "7", "5", "45"], table, `9 ${X} 6 = 54.`, 105),
      Q(`36 ${D} 9 = ?`, ["4", "3", "5", "27"], table, `9 ${X} 4 = 36.`, 105),
      Q(`81 ${D} 9 = ?`, ["9", "8", "7", "72"], table, `9 ${X} 9 = 81.`, 105),
      Q(`9 ${D} 9 = ?`, ["1", "0", "9", "81"], table, `9 ${X} 1 = 9.`, 105),
      Q(`? = 18 ${D} 9`, ["2", "3", "9", "1"], table, `9 ${X} 2 = 18.`, 105),
      Q(`? = 72 ${D} 9`, ["8", "7", "9", "63"], table, `9 ${X} 8 = 72.`, 105),
      Q(`27 ${D} 9 = ?`, ["3", "2", "4", "18"], table, `9 ${X} 3 = 27.`, 105),
      Q(`Which facts complete the fact family for 9 ${X} 10 = 90?`, [`10 ${X} 9 = 90, 90 ${D} 9 = 10, 90 ${D} 10 = 9`, `9 + 10 = 19, 19 − 9 = 10`, `90 ${D} 3 = 30`, `9 ${D} 10 = 90`], fam, `The fact family uses 9, 10 and 90.`, 105),
      Q(`Kevin finds 63 ${D} 9 using the 9s <b>column</b> instead of the 9s row. Can he still find the answer?`, ["Yes, the table is symmetric, so he finds 63 in the 9s column and reads the row: 7", "No, he must use the row", "No, the answer will be 9", "Only for even numbers"], table, `9 ${X} 7 and 7 ${X} 9 are both 63, so the row or the column works.`, 106),
      Q(`Meg puts crayons into bags of 9. There are no more than 72 crayons. What is the greatest number of bags she might make?`, ["8", "9", "7", "63"], table, `72 ${D} 9 = 8 bags.`, 106),
      Q(`A bedroom wall is 18 feet long. In Mikayla's drawing, 1 inch = 9 feet. How many inches long is the wall in her drawing?`, ["2 inches", "9 inches", "18 inches", "27 inches"], table, `18 ${D} 9 = 2.`, 106)
    ]),

    "g3/9-8": L("9-8", "Divide by 7", "Divide by 7", "3098", "pp. 107–110",
      { a: "#0d9488", b: "#5eead4", soft: "#e8fbf8", ink: "#134e4a" }, "📅", "I can use multiplication to divide by 7.", [
      Q(`1 week = 7 days. How many weeks are equal to 14 days?`, ["2", "7", "1", "21"], by(7, "14 ÷ 7", 2), `7 ${X} 2 = 14, so 14 days = 2 weeks.`, 108),
      Q(`How many weeks are equal to 28 days?`, ["4", "3", "21", "5"], by(7, "28 ÷ 7", 4), `7 ${X} 4 = 28.`, 108),
      Q(`How many weeks are equal to 42 days?`, ["6", "5", "35", "7"], by(7, "42 ÷ 7", 6), `7 ${X} 6 = 42.`, 108),
      Q(`Which number of days is NOT a whole number of weeks?`, ["31 days", "28 days", "42 days", "49 days"], by(7, "28 ÷ 7", 4), `28, 42 and 49 are in the 7s facts. 31 is not.`, 107),
      Q(`63 ${D} 7 = ?`, ["9", "8", "7", "56"], by(7, "63 ÷ 7", 9), `7 ${X} 9 = 63.`, 108),
      Q(`21 ${D} 7 = ?`, ["3", "4", "14", "2"], by(7, "21 ÷ 7", 3), `7 ${X} 3 = 21.`, 109),
      Q(`7 ${D} 1 = ?`, ["7", "1", "0", "8"], zero, `1 ${X} 7 = 7.`, 109),
      Q(`56 ${D} 7 = ?`, ["8", "7", "9", "49"], by(7, "56 ÷ 7", 8), `7 ${X} 8 = 56.`, 109),
      Q(`? = 70 ${D} 7`, ["10", "7", "63", "9"], by(7, "70 ÷ 7", 10), `7 ${X} 10 = 70.`, 109),
      Q(`? = 35 ${D} 7`, ["5", "6", "28", "4"], by(7, "35 ÷ 7", 5), `7 ${X} 5 = 35.`, 109),
      Q(`Which equation is true?`, [`4 = 28 ${D} 7`, `42 ${D} 7 = 5`, `9 = 49 ${D} 7`, `54 ${D} 9 = 7`], by(7, "28 ÷ 7", 4), `7 ${X} 4 = 28. (42 ${D} 7 = 6, 49 ${D} 7 = 7, 54 ${D} 9 = 6.)`, 109),
      Q(`Luke reads the same number of pages each day. He reads 49 pages in 1 week. How many pages does he read each day?`, ["7", "6", "42", "8"], by(7, "49 ÷ 7", 7), `49 ${D} 7 = 7.`, 110),
      Q(`Li works 35 hours each week in her garden, the same each day. How many hours a day if she works all 7 days?`, ["5", "7", "28", "6"], by(7, "35 ÷ 7", 5), `35 ${D} 7 = 5 hours. (Over 5 days it would be 7 hours.)`, 110),
      Q(`Paper costs $6 for 7 packs. Ms. Abbot buys 70 packs. How much does she spend?`, ["$60", "$10", "$42", "$70"], by(7, "70 ÷ 7", 10), `70 ${D} 7 = 10 sets of 7 packs, and 10 ${X} $6 = $60.`, 110),
      Q(`14 ${D} 7 = ?`, ["2", "7", "1", "21"], by(7, "14 ÷ 7", 2), `7 ${X} 2 = 14.`, 109)
    ]),

    "g3/9-9": L("9-9", "Multiply and Divide Fluently within 100", "Multiply and Divide Fluently", "3099", "pp. 111–114",
      { a: "#4f46e5", b: "#a5b4fc", soft: "#eef0ff", ink: "#1e1b4b" }, "🏅", "I can use strategies to multiply and divide fluently within 100.", [
      Q(`At field day, students make 8 teams of 5. How many students are playing?${dots(8, 5)}`, ["40", "13", "35", "45"], fluent, `8 ${X} 5 = 40.`, 112),
      Q(`The same 40 students make 4 teams. How many are on each team?`, ["10", "8", "36", "4"], fluent, `4 ${X} 10 = 40, so 40 ${D} 4 = 10.`, 112),
      Q(`Which shows decomposing 8 to find 8 ${X} 5?`, [`(5 ${X} 5) + (3 ${X} 5) = 25 + 15`, `(8 ${X} 2) + (8 ${X} 3)`, `8 + 5`, `(5 ${X} 3) + (3 ${X} 3)`], fluent, `8 = 5 + 3, so 8 ${X} 5 = 25 + 15 = 40.`, 112),
      Q(`The teachers have 4 packages of 6 ribbons. They give the same number to each of 8 teams. How many ribbons does each team get?`, ["3", "4", "24", "6"], fluent, `4 ${X} 6 = 24 ribbons, and 24 ${D} 8 = 3.`, 112),
      Q(`7 ${X} ? = 42`, ["6", "5", "7", "35"], fluent, `7 ${X} 6 = 42.`, 113),
      Q(`? = 30 ${D} 10`, ["3", "20", "10", "300"], fluent, `10 ${X} 3 = 30.`, 113),
      Q(`6 = 48 ${D} ?`, ["8", "6", "42", "7"], fluent, `6 ${X} 8 = 48.`, 113),
      Q(`9 ${X} 5 = ?`, ["45", "40", "14", "54"], fluent, `9 ${X} 5 = 45.`, 113),
      Q(`? ${X} 8 = 24`, ["3", "4", "16", "2"], fluent, `3 ${X} 8 = 24.`, 113),
      Q(`? ${D} 7 = 0`, ["0", "7", "1", "It cannot be done"], zero, `0 ${D} 7 = 0.`, 113),
      Q(`56 ${D} 7 = ?`, ["8", "7", "9", "49"], fluent, `7 ${X} 8 = 56.`, 113),
      Q(`Lena must sell 35 tickets, the same number each day Monday through Friday. How many does she sell each day?`, ["7", "5", "30", "8"], fluent, `5 days: 35 ${D} 5 = 7.`, 113),
      Q(`Which correctly decomposes 5 ${X} 9?`, [`5 ${X} 7 + 5 ${X} 2`, `2 ${X} 4 + 3 ${X} 5`, `5 ${X} 3 + 4 ${X} 6`, `5 ${X} 9 + 5`], fluent, `9 = 7 + 2, so 5 ${X} 9 = 5 ${X} 7 + 5 ${X} 2 = 35 + 10 = 45.`, 114),
      Q(`A room is 10 feet by 8 feet. Malik needs 1 laser for every 10 square feet. How many lasers does he need?`, ["8", "10", "18", "80"], fluent, `10 ${X} 8 = 80 square feet, and 80 ${D} 10 = 8 lasers.`, 114),
      Q(`John uses 2 yards of fabric for each banner and has 16 yards. He hangs the banners equally in 4 hallways. How many banners per hallway?`, ["2", "8", "4", "16"], fluent, `16 ${D} 2 = 8 banners, and 8 ${D} 4 = 2 per hallway.`, 114)
    ])
  });
})();
