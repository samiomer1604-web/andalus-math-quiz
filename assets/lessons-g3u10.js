/* Grade 3 · Reveal Math · Unit 10: Use Properties and Strategies to Multiply and Divide (Lessons 10-1 to 10-6)
   Questions follow the Student Edition (Vol. 2, pp. 123–148). First choice is correct (shuffled on screen). */
(function () {
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) =>
    ({ num, grade: 3, topic: 10, title, short, pin, pages, theme, icon, goal, questions });
  const X = "×", D = "÷";

  const tens = M("Multiply by multiples of 10", `Use a basic fact and place value: 60 is 6 tens, so 60 ${X} 8 = 6 tens ${X} 8 = 48 tens = 480.`,
    `60 ${X} 8 = ?`, [`6 ${X} 8 = 48`, `48 tens = 480`], "480");
  const pat = M("Multiplication patterns", `Even ${X} any number = even. Odd ${X} odd = odd. Switching the factors does not change the product. 4s facts are double the 2s facts.`,
    `Is 7 ${X} 8 even or odd?`, [`8 is even`, `even ${X} any number is even`], "even (56)");
  const assoc = M("Associative property", `You can group three factors in different ways. The product stays the same, so pick the easiest pair first.`,
    `5 ${X} 3 ${X} 2 = ?`, [`(5 ${X} 3) ${X} 2 = 15 ${X} 2 = 30`, `5 ${X} (3 ${X} 2) = 5 ${X} 6 = 30`], "30");
  const two = M("Two-step problems", `Find the first unknown, then use it to find the answer. Use a letter for each unknown and a bar diagram to see the steps.`,
    `2 boxes for each of 9 players, 6 boxes in a package`, [`9 ${X} 2 = 18 boxes`, `18 ${D} 6 = 3 packages`], "3");
  const reas = M("Is the answer reasonable?", `Solve, then estimate with friendly numbers. If the answer is not close to the estimate, check your work.`,
    `72 − 29 = ?`, [`Estimate: 70 − 30 = 40`, `Exact: 72 − 29 = 43`, `43 is close to 40`], "43");

  Object.assign(window.LESSONS, {
    "g3/10-1": L("10-1", "Patterns with Multiples of 10", "Multiples of 10", "3101", "pp. 123–126",
      { a: "#0ea5e9", b: "#67e8f9", soft: "#e9f8ff", ink: "#0c4a6e" }, "🃏", "I can use basic facts and place value to multiply by multiples of 10.", [
      Q(`A trading card album has 8 cards on each page and 60 full pages. How many cards are in the album?`, ["480", "68", "48", "4,800"], tens, `60 ${X} 8 = 6 tens ${X} 8 = 48 tens = 480.`, 124),
      Q(`Which shows how to find 60 ${X} 8 using place value?`, [`6 tens ${X} 8 = 48 tens`, `6 ${X} 8 = 48`, `60 + 8 = 68`, `6 tens + 8 = 68`], tens, `60 is 6 tens, and 6 tens ${X} 8 = 48 tens = 480.`, 124),
      Q(`Which way decomposes 60 to find 60 ${X} 8?`, [`6 ${X} 8 ${X} 10 = 48 ${X} 10`, `6 ${X} 8 + 10`, `60 ${X} 4 ${X} 4`, `6 + 8 ${X} 10`], tens, `60 = 6 ${X} 10, so 60 ${X} 8 = 6 ${X} 8 ${X} 10 = 480.`, 124),
      Q(`90 ${X} 5 = ?`, ["450", "45", "95", "4,500"], tens, `9 ${X} 5 = 45, so 9 tens ${X} 5 = 45 tens = 450.`, 124),
      Q(`5 ${X} 40 = ?`, ["200", "20", "45", "2,000"], tens, `5 ${X} 4 = 20, so 5 ${X} 4 tens = 20 tens = 200.`, 125),
      Q(`6 ${X} 50 = ?`, ["300", "30", "56", "3,000"], tens, `6 ${X} 5 = 30 tens = 300.`, 125),
      Q(`7 ${X} 90 = ?`, ["630", "63", "97", "6,300"], tens, `7 ${X} 9 = 63 tens = 630.`, 125),
      Q(`8 ${X} 30 = ?`, ["240", "24", "38", "2,400"], tens, `8 ${X} 3 = 24 tens = 240.`, 125),
      Q(`Nia uses 50 blocks for each sculpture. How many blocks does she use for 7 sculptures?`, ["350", "57", "35", "3,500"], tens, `7 ${X} 50 = 35 tens = 350.`, 125),
      Q(`4 ${X} 90 = ?`, ["360", "36", "94", "3,600"], tens, `4 ${X} 9 ${X} 10 = 36 ${X} 10 = 360.`, 125),
      Q(`3 ${X} 70 = ?`, ["210", "21", "73", "2,100"], tens, `3 ${X} 7 ${X} 10 = 21 ${X} 10 = 210.`, 125),
      Q(`a = 7 ${X} 40. What is a?`, ["280", "28", "47", "2,800"], tens, `7 ${X} 4 = 28 tens = 280.`, 126),
      Q(`There are 30 markers in each package. Jacob buys 8 packages. How many markers does he buy?`, ["240", "38", "24", "2,400"], tens, `8 ${X} 3 tens = 24 tens = 240.`, 126),
      Q(`Hiro saw 150 turtles in 3 nights, the same number each night. How many did he see each night?`, ["50", "5", "45", "153"], tens, `3 ${X} 50 = 150, so 150 ${D} 3 = 50.`, 126),
      Q(`Which equation uses a multiple of 10 and has a product of 180?`, [`6 ${X} 30`, `9 ${X} 30`, `8 ${X} 20`, `4 ${X} 40`], tens, `6 ${X} 3 tens = 18 tens = 180. (2 ${X} 90 and 9 ${X} 20 also work.)`, 126)
    ]),

    "g3/10-2": L("10-2", "More Multiplication Patterns", "Multiplication Patterns", "3102", "pp. 127–130",
      { a: "#16a34a", b: "#86efac", soft: "#ecfdf3", ink: "#14532d" }, "🔢", "I can find and explain patterns in the multiplication fact table.", [
      Q(`4 ${X} 3 = 12. What is 3 ${X} 4?`, ["12", "7", "34", "1"], pat, `The order of the factors does not change the product.`, 128),
      Q(`One half of the multiplication table mirrors the other half. Why?`, ["Switching the factors does not change the product", "All products are even", "The table has 10 rows", "The 0 row is all 0"], pat, `3 ${X} 4 and 4 ${X} 3 are both 12, so the products are reflected.`, 128),
      Q(`How do the products of 4s facts compare to the products of 2s facts?`, ["They are double", "They are half", "They are the same", "They are 2 more"], pat, `4 = 2 + 2, so 4 ${X} 3 = 2 ${X} 3 + 2 ${X} 3 = 12.`, 128),
      Q(`Which shows decomposing a 4s fact into two 2s facts?`, [`4 ${X} 3 = 2 ${X} 3 + 2 ${X} 3`, `4 ${X} 3 = 2 ${X} 3 + 2`, `4 ${X} 3 = 4 + 3`, `4 ${X} 3 = 2 ${X} 2 + 3`], pat, `4 = 2 + 2, so 4 ${X} 3 = 6 + 6 = 12.`, 128),
      Q(`What pattern do you see in the multiples of 5?`, ["They end in 0 or 5", "They are all even", "They end in 5 only", "They are all odd"], pat, `5, 10, 15, 20, 25, … end in 5 or 0.`, 129),
      Q(`How do multiples of 10 relate to multiples of 5?`, ["Each multiple of 10 is double a multiple of 5", "They are the same numbers", "Multiples of 10 are half of multiples of 5", "They are not related"], pat, `10 = 2 ${X} 5, so 10 ${X} 3 = 30 is double 5 ${X} 3 = 15.`, 129),
      Q(`Eva says 8 ${X} 6 = 49. Which pattern shows she is wrong?`, ["Even × even is always even, but 49 is odd", "Odd × odd is odd", "Multiples of 5 end in 5", "8 × 6 = 6 × 8"], pat, `8 and 6 are even, so the product must be even: 8 ${X} 6 = 48.`, 129),
      Q(`What pattern do you see with the products of 0?`, ["Every product is 0", "Every product is 1", "They are the other factor", "They are doubled"], pat, `Any number ${X} 0 = 0.`, 129),
      Q(`What pattern do you see with the multiples of 1?`, ["The product is the other factor", "The product is always 1", "The product is always 0", "The product is doubled"], pat, `1 ${X} 7 = 7: multiplying by 1 does not change the number.`, 129),
      Q(`Which product will be <b>odd</b>?`, [`5 ${X} 7`, `4 ${X} 5`, `3 ${X} 6`, `7 ${X} 8`], pat, `Odd ${X} odd = odd: 5 ${X} 7 = 35.`, 130),
      Q(`Which product will be <b>even</b>?`, [`2 ${X} 4`, `1 ${X} 9`, `5 ${X} 7`, `3 ${X} 9`], pat, `An even factor makes an even product: 2 ${X} 4 = 8.`, 130),
      Q(`Are the products of 6s facts double the products of 3s facts?`, ["Yes, because 6 = 3 + 3", "No, they are triple", "No, they are the same", "Only for even numbers"], pat, `6 ${X} 4 = 24 is double 3 ${X} 4 = 12.`, 130),
      Q(`Products of 7s facts are ___ even.`, ["sometimes", "always", "never"], pat, `7 ${X} 2 = 14 is even, but 7 ${X} 3 = 21 is odd.`, 130),
      Q(`Products of 4s facts are ___ odd.`, ["never", "always", "sometimes"], pat, `4 is even, so every 4s product is even.`, 130),
      Q(`Asha says the product of two even numbers is always even, and of two odd numbers is always odd. Is she right?`, ["Yes, both are always true", "Only the first part", "Only the second part", "No, neither is true"], pat, `For example 4 ${X} 6 = 24 (even) and 3 ${X} 5 = 15 (odd).`, 127)
    ]),

    "g3/10-3": L("10-3", "Understand the Associative Property", "Associative Property", "3103", "pp. 131–134",
      { a: "#db2777", b: "#f9a8d4", soft: "#fff0f6", ink: "#831843" }, "🏀", "I can group factors in different ways to multiply three numbers.", [
      Q(`Five players each make 3 baskets worth 2 points each. How many points do they score?`, ["30", "10", "15", "25"], assoc, `5 ${X} 3 ${X} 2: (5 ${X} 3) ${X} 2 = 15 ${X} 2 = 30.`, 132),
      Q(`5 ${X} 3 ${X} 2. Which grouping also gives the product?`, [`5 ${X} (3 ${X} 2) = 5 ${X} 6`, `5 + (3 ${X} 2)`, `(5 + 3) ${X} 2`, `5 ${X} 3 + 2`], assoc, `5 ${X} 6 = 30, the same as 15 ${X} 2.`, 132),
      Q(`What does the associative property tell you?`, ["Grouping the factors in different ways does not change the product", "Adding 0 does not change a number", "The product is always even", "You must multiply left to right"], assoc, `You can group factors in different ways and the product stays the same.`, 132),
      Q(`Kate ran 2 laps, 2 days a week, for 3 weeks. How many laps did she run?`, ["12", "7", "6", "10"], assoc, `2 ${X} 2 ${X} 3 = 4 ${X} 3 = 12.`, 132),
      Q(`4 ${X} 3 ${X} 2 = ?`, ["24", "9", "14", "12"], assoc, `(4 ${X} 3) ${X} 2 = 12 ${X} 2 = 24.`, 133),
      Q(`3 ${X} 3 ${X} 4 = ?`, ["36", "10", "24", "27"], assoc, `3 ${X} (3 ${X} 4) = 3 ${X} 12 = 36.`, 133),
      Q(`2 ${X} 3 ${X} 3 = ?`, ["18", "8", "12", "9"], assoc, `(2 ${X} 3) ${X} 3 = 6 ${X} 3 = 18.`, 133),
      Q(`5 ${X} 2 ${X} 3 = ?`, ["30", "10", "25", "13"], assoc, `(5 ${X} 2) ${X} 3 = 10 ${X} 3 = 30.`, 133),
      Q(`Mrs. Dean makes 2 sandwiches for each of her 3 children, 4 days a week. How many sandwiches each week?`, ["24", "9", "12", "18"], assoc, `2 ${X} 3 ${X} 4 = 6 ${X} 4 = 24.`, 133),
      Q(`Jose paints 2 paintings in 1 day each week. How many paintings in 7 weeks?`, ["14", "9", "7", "21"], assoc, `2 ${X} 1 ${X} 7 = 14.`, 133),
      Q(`Candice works 3 hours a day, 3 days a week. How many hours in 6 weeks?`, ["54", "18", "27", "12"], assoc, `3 ${X} 3 ${X} 6 = 9 ${X} 6 = 54.`, 133),
      Q(`Candice works 3 hours a day, 3 days a week. How many hours in 9 weeks?`, ["81", "27", "54", "15"], assoc, `3 ${X} 3 ${X} 9 = 9 ${X} 9 = 81.`, 133),
      Q(`Korena solved 5 ${X} 2 ${X} 4 like this: 5 ${X} 2 = 10, 2 ${X} 4 = 8, 10 ${X} 8 = 80. What is the correct product?`, ["40", "80", "20", "11"], assoc, `She used the 2 twice. Group once: (5 ${X} 2) ${X} 4 = 10 ${X} 4 = 40.`, 134),
      Q(`Which grouping is most efficient for 4 ${X} 7 ${X} 10?`, [`(4 ${X} 7) ${X} 10 = 28 ${X} 10`, `4 ${X} (7 ${X} 10) = 4 ${X} 70`, `(4 + 7) ${X} 10`, `4 ${X} 7 + 10`], assoc, `28 ${X} 10 = 280 uses a basic fact, then place value.`, 134),
      Q(`Why might you group the factors in a different way?`, ["To make an easier fact first, like 5 × 2 = 10", "To change the product", "Because the order is wrong", "You never should"], assoc, `Grouping does not change the product, so choose the easiest pair.`, 134)
    ]),

    "g3/10-4": L("10-4", "Two-Step Problems Involving Multiplication and Division", "Two-Step: × and ÷", "3104", "pp. 137–140",
      { a: "#ea580c", b: "#fdba74", soft: "#fff4ec", ink: "#7c2d12" }, "🧃", "I can solve two-step problems using multiplication and division.", [
      Q(`Mason needs 2 juice boxes for each of 9 players. Juice comes in packages of 6. How many packages does he need?`, ["3", "18", "2", "4"], two, `9 ${X} 2 = 18 boxes, then 18 ${D} 6 = 3 packages.`, 138),
      Q(`In Mason's problem, what is the first step?`, [`Find the total boxes: 9 ${X} 2 = b`, `Divide 9 by 6`, `Add 9 and 2`, `Find 6 ${X} 9`], two, `First find the total number of juice boxes he needs.`, 138),
      Q(`Last week Mason brought 28 watermelon slices for 7 players. This week he doubles each player's slices. How many slices does each player get this week?`, ["8", "4", "14", "56"], two, `28 ${D} 7 = 4 slices, doubled: 4 ${X} 2 = 8.`, 138),
      Q(`A bar diagram shows b split into 3 equal parts of 8. Which equation matches?`, [`3 ${X} 8 = b`, `b ${D} 8 = 3 ${D} 8`, `8 + 3 = b`, `8 − 3 = b`], two, `3 equal parts of 8 make b = 24.`, 139),
      Q(`Jerry's mother cuts each orange into 4 slices. Each of the 8 dancers gets 2 slices. How many oranges did she cut?`, ["4", "16", "8", "32"], two, `8 ${X} 2 = 16 slices, and 16 ${D} 4 = 4 oranges.`, 139),
      Q(`Connie's album has 6 pages with 6 photos each. She puts all the photos on 4 pages instead. How many photos on each page?`, ["9", "36", "6", "24"], two, `6 ${X} 6 = 36 photos, and 36 ${D} 4 = 9.`, 139),
      Q(`How do you know when to divide in a word problem?`, ["When a total is shared into equal groups, or you need the number of groups", "When numbers are joined", "When you see the word 'more'", "Always divide first"], two, `Division splits a total into equal groups.`, 139),
      Q(`Lana divides 48 shells into 6 equal groups and keeps 1 group. She gives half of her group to her brother. How many shells does her brother get?`, ["4", "8", "24", "6"], two, `48 ${D} 6 = 8 shells, and half of 8 is 4.`, 140),
      Q(`4 robots explore 12 shipwrecks equally. One robot brings back 2 items from each wreck it explored. How many items did it bring back?`, ["6", "3", "24", "8"], two, `12 ${D} 4 = 3 wrecks, and 3 ${X} 2 = 6 items.`, 140),
      Q(`Francine uses 24 yards of fabric for 8 blankets. How many yards does she need for 4 blankets?`, ["12", "3", "6", "32"], two, `24 ${D} 8 = 3 yards each, and 4 ${X} 3 = 12 yards.`, 140),
      Q(`Kyle buys 9 spools with 4 yards of ribbon each. Each bow uses 6 yards. How many bows can she make?`, ["6", "36", "4", "9"], two, `9 ${X} 4 = 36 yards, and 36 ${D} 6 = 6 bows.`, 140),
      Q(`Mrs. Tyler gives 5 pencils to each of 8 students. The pencils came in boxes of 10. How many boxes did she use?`, ["4", "40", "5", "8"], two, `8 ${X} 5 = 40 pencils, and 40 ${D} 10 = 4 boxes.`, 140),
      Q(`Why do we use a letter like p in an equation?`, ["To stand for an unknown number", "To show the answer is a word", "To multiply by a letter", "It is a mistake"], two, `A letter represents the unknown in each step.`, 138),
      Q(`A bar diagram shows 18 split into 2 equal parts of 9, and m split into 3 parts of 6. What is m?`, ["18", "9", "6", "3"], two, `3 ${X} 6 = 18, so m = 18.`, 139),
      Q(`There are 5 tables with 4 children each. The children form teams of 2. How many teams are there?`, ["10", "20", "8", "40"], two, `5 ${X} 4 = 20 children, and 20 ${D} 2 = 10 teams.`, 140)
    ]),

    "g3/10-5": L("10-5", "Solve Two-Step Problems", "Two-Step Problems", "3105", "pp. 141–144",
      { a: "#4f46e5", b: "#a5b4fc", soft: "#eef0ff", ink: "#1e1b4b" }, "🚋", "I can solve two-step problems using any of the four operations.", [
      Q(`Trolley tickets: Adults $16, Seniors $11, Children $8. Paulo buys 4 children's tickets and 1 adult ticket. How much does he spend?`, ["$48", "$32", "$40", "$24"], two, `4 ${X} $8 = $32, and $32 + $16 = $48.`, 142),
      Q(`In Paulo's problem, what is the first step?`, [`Find the children's tickets: 4 ${X} $8`, `Add $16 and $8`, `Divide $16 by 4`, `Subtract $8 from $16`], two, `First find the total cost of the 4 children's tickets.`, 142),
      Q(`Martin's goal is 42 shirts. He has sold 12. He sells the same number in each of the next 5 weeks. How many each week?`, ["6", "30", "8", "10"], two, `42 − 12 = 30 shirts left, and 30 ${D} 5 = 6 a week.`, 142),
      Q(`A bar diagram shows 25 split into 5 equal parts labelled a. What is a?`, ["5", "20", "30", "125"], two, `25 ${D} 5 = 5.`, 143),
      Q(`5 people each order an $8 sandwich. The drinks cost $9 in total. How much do they pay?`, ["$49", "$40", "$17", "$45"], two, `5 ${X} $8 = $40, and $40 + $9 = $49.`, 143),
      Q(`Plants come in packs of 6. Felix buys 9 packs and 16 single plants. How many plants does he buy?`, ["70", "54", "31", "60"], two, `9 ${X} 6 = 54, and 54 + 16 = 70.`, 143),
      Q(`Tiffany shares 28 cherries equally among 4 friends, then gives each friend 7 more pieces of fruit. How many pieces does each friend get?`, ["14", "7", "11", "35"], two, `28 ${D} 4 = 7, and 7 + 7 = 14.`, 143),
      Q(`34 children line up for volleyball. 4 play basketball instead. The rest make teams of 6. How many teams?`, ["5", "6", "30", "4"], two, `34 − 4 = 30, and 30 ${D} 6 = 5 teams.`, 144),
      Q(`Nathan has 8 strawberries and his brother has 12. They share them equally. How many does Nathan eat?`, ["10", "8", "20", "4"], two, `8 + 12 = 20, and 20 ${D} 2 = 10.`, 144),
      Q(`Peter works 3 hours a day for 5 days, then 4 hours on another day. He wrote 3 + 4 = 7 and 7 ${X} 5 = 35. How many hours did he really work?`, ["19", "35", "12", "27"], two, `3 ${X} 5 = 15 hours, then 15 + 4 = 19. He added before multiplying.`, 144),
      Q(`Is the order of the steps important in a two-step problem?`, ["Yes, you need the first answer to do the second step", "No, any order works", "Only for addition", "Only for division"], two, `In Peter's problem, adding first gave the wrong answer.`, 144),
      Q(`A bar diagram shows e split into 4 equal parts of 8. What is e?`, ["32", "12", "2", "4"], two, `4 ${X} 8 = 32.`, 143),
      Q(`A bar diagram shows 12 made of 8 and d. What is d?`, ["4", "20", "96", "8"], two, `8 + d = 12, so d = 4.`, 143),
      Q(`Salads cost $6. 4 friends each buy a salad and pay with $30. How much change do they get?`, ["$6", "$24", "$34", "$10"], two, `4 ${X} $6 = $24, and $30 − $24 = $6.`, 143),
      Q(`How do you choose what the letter in your equation represents?`, ["It stands for the number you are trying to find in that step", "It is always the final answer", "It is always the biggest number", "It stands for the first number"], two, `Each letter names the unknown in its own step.`, 143)
    ]),

    "g3/10-6": L("10-6", "Explain the Reasonableness of a Solution", "Reasonable Answers", "3106", "pp. 145–148",
      { a: "#0d9488", b: "#5eead4", soft: "#e8fbf8", ink: "#134e4a" }, "✏️", "I can use mental math and estimation to check whether an answer is reasonable.", [
      Q(`Tate has 8 cups of 9 pencils and gives away 29. He thinks 15 pencils are left. About how many are really left?`, ["About 40", "About 15", "About 100", "About 70"], reas, `8 ${X} 9 = 72. 72 − 29 is about 70 − 30 = 40, so 15 is not reasonable.`, 146),
      Q(`Tate's exact number of pencils left is…`, ["43", "40", "15", "51"], reas, `72 − 29 = 43.`, 146),
      Q(`Books cost: Mystery $8, Science $7, Adventure $9. Mr. Kim buys 5 adventure books and 1 mystery book. Is $53 reasonable?`, ["Yes: 5 × $9 = $45 and $45 + $8 = $53", "No, it should be about $90", "No, it should be $17", "No, it should be $40"], reas, `5 ${X} $9 = $45, plus $8 is $53.`, 146),
      Q(`Matt buys breakfast for $4 and 3 weekly train passes for $9 each. How much does he spend?`, ["$31", "$21", "$18", "$55"], reas, `3 ${X} $9 = $27, and $27 + $4 = $31.`, 147),
      Q(`Ava shares 42 stickers among 6 friends, then gives each friend 4 more. How many does each friend get?`, ["11", "25", "5", "33"], reas, `42 ${D} 6 = 7, and 7 + 4 = 11.`, 147),
      Q(`Maria walks 3 minutes and rides the bus 8 minutes to school, 5 days a week. She says she travels 55 minutes a week. Is that reasonable?`, ["Yes: 3 + 8 = 11 and 11 × 5 = 55", "No, it is 40 minutes", "No, it is 15 minutes", "No, it is 24 minutes"], reas, `11 minutes a day ${X} 5 days = 55 minutes.`, 147),
      Q(`Sunflowers cost $6, daisies $7, zinnias $8. Marcus spends $36 on sunflowers and buys 4 zinnias. He says he spent $98. Is that reasonable?`, ["No, it is $36 + $32 = $68", "Yes, $98 is right", "No, it is $44", "No, it is $40"], reas, `4 ${X} $8 = $32, and $36 + $32 = $68, not $98.`, 147),
      Q(`John has 7 packages of 9 pencils. He donates 49. How many pencils does he have left?`, ["14", "49", "63", "16"], reas, `7 ${X} 9 = 63, and 63 − 49 = 14. Estimate: 60 − 50 = 10, close to 14.`, 148),
      Q(`Evelyn has 80 beads. She uses 24 for a necklace and the rest for 8 bracelets with the same number of beads. How many beads on each bracelet?`, ["7", "10", "56", "3"], reas, `80 − 24 = 56, and 56 ${D} 8 = 7.`, 148),
      Q(`Hiro's boat carries 6 crates with 9 boxes each, plus 5 boxes of snacks. He thinks it carries 59 boxes. Is he right?`, ["Yes: 6 × 9 = 54 and 54 + 5 = 59", "No, it is 20", "No, it is 45", "No, it is 69"], reas, `54 + 5 = 59.`, 148),
      Q(`Kara has 30 crackers. She eats 3 and shares the rest equally with 5 friends. She estimates each friend gets 5. Is that reasonable?`, ["Yes: 27 crackers is close to 25, and 25 ÷ 5 = 5", "No, each gets 10", "No, each gets 3", "No, each gets 6"], reas, `30 − 3 = 27, and 27 shared by 5 is 5 each with 2 left over.`, 148),
      Q(`What is a good way to check if an answer is reasonable?`, ["Estimate with friendly numbers and compare", "Check that the answer is a big number", "Do the problem faster", "Use only the first number"], reas, `If the answer is far from the estimate, check the work again.`, 146),
      Q(`Estimate 72 − 29 using friendly numbers.`, ["70 − 30 = 40", "80 − 20 = 60", "72 − 20 = 52", "70 − 20 = 50"], reas, `Round 72 to 70 and 29 to 30.`, 146),
      Q(`A pupil finds 8 ${X} 9 − 29 = 15. Why is that not reasonable?`, ["8 × 9 is about 70, and 70 − 30 is about 40, far from 15", "Because 15 is odd", "Because 8 × 9 is 89", "It is reasonable"], reas, `The estimate (40) is not close to 15.`, 146),
      Q(`Which estimate best checks 6 ${X} 9 + 5?`, ["50 + 5 = 55", "6 + 9 + 5 = 20", `60 ${X} 5 = 300`, "9 − 6 = 3"], reas, `6 ${X} 9 is about 50 (exactly 54), so the answer should be about 55.`, 148)
    ])
  });
})();
