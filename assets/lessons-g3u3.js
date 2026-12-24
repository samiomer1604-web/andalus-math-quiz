/* Grade 3 · Reveal Math · Unit 3: Multiplication and Division (Lessons 3-1 to 3-7)
   Questions follow the Student Edition (Vol. 1, pp. 91–120). First choice is correct (shuffled on screen).
   Pictures come from g3kit.js (window.G3). */
(function () {
  const { dots, groups, tri } = window.G3;
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) =>
    ({ num, grade: 3, topic: 3, title, short, pin, pages, theme, icon, goal, questions });
  const X = "×", D = "÷";
  /* product choices: right answer, the sum of the factors, one group more and one group less */
  const mul = (a, b) => { const r = a * b, w = [a + b, r + b, r - b, r + a, r - 1]; const out = [String(r)]; for (const v of w) if (out.length < 4 && v > 0 && !out.includes(String(v))) out.push(String(v)); return out; };
  const div = (t, g) => { const r = t / g, w = [g, t - g, r + 1, r - 1, t]; const out = [String(r)]; for (const v of w) if (out.length < 4 && v > 0 && !out.includes(String(v))) out.push(String(v)); return out; };

  const eg = M("Equal groups", `<b>Equal groups</b> have the same number in each group. Multiply the number of groups by the number in each group.`,
    `3 baskets with 5 peaches in each`, [`3 equal groups of 5`, `3 ${X} 5 = 15`], "15 peaches");
  const ar = M("Arrays", `An <b>array</b> has equal rows. rows ${X} number in each row = total. The numbers you multiply are <b>factors</b>; the answer is the <b>product</b>.`,
    `3 rows of 6 eggs`, [`6 + 6 + 6 = 18`, `3 ${X} 6 = 18`], "18");
  const cp = M("Commutative property", `You can multiply factors in <b>any order</b> and the product is the same: 3 ${X} 4 = 4 ${X} 3.`,
    `5 ${X} 6 = 6 ${X} ?`, [`The factors just swap places`], "5");
  const sh = M("Equal sharing", `Share a total equally among groups. total ${D} number of groups = number in each group.`,
    `20 grapes shared by 4 friends`, [`Deal 1 at a time to 4 plates`, `20 ${D} 4 = 5`], "5 each");
  const gp = M("Equal grouping", `Put the total into groups of a given size, then count the groups. total ${D} size of each group = number of groups.`,
    `21 students in groups of 3`, [`Make groups of 3`, `There are 7 groups`, `21 ${D} 3 = 7`], "7 groups");
  const rel = M("Related facts", `One array or set of equal groups shows a multiplication fact and a division fact. 3 ${X} 2 = 6, so 6 ${D} 3 = 2 and 6 ${D} 2 = 3.`,
    `5 ${X} 3 = 15`, [`15 ${D} 5 = 3`, `15 ${D} 3 = 5`], "related facts");
  const un = M("Find the unknown", `Use a related fact. To solve 24 ${D} 4 = ?, think 4 ${X} ? = 24.`,
    `24 shirts in 4 drawers`, [`4 ${X} ? = 24`, `4 ${X} 6 = 24`], "6 shirts");

  Object.assign(window.LESSONS, {
    "g3/3-1": L("3-1", "Understand Equal Groups", "Equal Groups", "3031", "pp. 91–94",
      { a: "#f97316", b: "#fdba74", soft: "#fff5ec", ink: "#7c2d12" }, "🍑", "I can use multiplication to represent equal groups.", [
      Q(`There are 3 baskets with 5 peaches in each. How many peaches?${groups(3, 5)}`, mul(3, 5), eg, `3 equal groups of 5: 3 ${X} 5 = 15.`, 92),
      Q(`Which describes the picture?${groups(3, 5)}`, ["3 equal groups of 5", "5 equal groups of 3", "3 groups of 3", "15 groups of 1"], eg, `There are 3 circles with 5 in each.`, 92),
      Q(`Why is it important to say <b>equal</b> groups?`, ["Every group must have the same number to multiply", "Groups can have any number", "It means there are 2 groups", "It is not important"], eg, `Multiplication only works when the groups are the same size.`, 92),
      Q(`How many equal groups, and how many in each?${groups(4, 3)}`, ["4 groups of 3", "3 groups of 4", "4 groups of 4", "12 groups of 1"], eg, `4 circles with 3 counters in each.`, 93),
      Q(`2 equal groups of 7. How many in all?`, mul(2, 7), eg, `2 ${X} 7 = 14.`, 93),
      Q(`4 equal groups of 5. How many in all?`, mul(4, 5), eg, `4 ${X} 5 = 20.`, 93),
      Q(`4 equal groups of 4 pencils. How many pencils?`, mul(4, 4), eg, `4 ${X} 4 = 16 pencils.`, 93),
      Q(`3 equal groups of 2 mittens. How many mittens?`, mul(3, 2), eg, `3 ${X} 2 = 6 mittens.`, 93),
      Q(`Which equation represents the groups?${groups(2, 6)}`, [`2 ${X} 6 = 12`, `2 + 6 = 8`, `6 ${X} 6 = 36`, `2 ${X} 2 = 4`], eg, `2 groups of 6.`, 94),
      Q(`Finn has 3 construction sites with 8 workers at each. How many workers?`, mul(3, 8), eg, `3 ${X} 8 = 24 workers.`, 94),
      Q(`Mateo knows 8 groups of 4 is 32. How many are in 9 groups of 4?`, ["36", "33", "40", "28"], eg, `One more group of 4: 32 + 4 = 36.`, 94),
      Q(`A box has 4 sections with 6 markers in each. How many markers?`, mul(4, 6), eg, `4 ${X} 6 = 24 markers.`, 94),
      Q(`Tess puts 3 toys in each of 5 gift bags. How many toys does she need?`, mul(5, 3), eg, `5 ${X} 3 = 15 toys.`, 94),
      Q(`Which picture shows equal groups?`, ["3 plates with 4 cookies on each", "3 plates with 1, 4 and 6 cookies", "1 plate with 12 cookies and 2 empty", "plates with different numbers"], eg, `Every plate must have the same number.`, 92),
      Q(`In 6 ${X} 2 = 12, what does the 6 mean?`, ["the number of groups", "the number in each group", "the total", "the number of left-overs"], eg, `6 groups with 2 in each group make 12.`, 92)
    ]),
    "g3/3-2": L("3-2", "Use Arrays to Multiply", "Arrays", "3032", "pp. 95–98",
      { a: "#eab308", b: "#fde047", soft: "#fffbea", ink: "#713f12" }, "🥚", "I can use arrays to multiply.", [
      Q(`The egg carton has 3 rows of 6 eggs. How many eggs?${dots(3, 6)}`, mul(3, 6), ar, `3 ${X} 6 = 18 eggs.`, 96),
      Q(`Greta needs 15 eggs. She buys the carton with 18 eggs. Does she have enough?`, ["Yes, 18 is more than 15", "No, she needs 3 more", "No, 18 is less than 15", "She has exactly 15"], ar, `18 > 15, so she has enough.`, 96),
      Q(`Which addition equation matches 3 ${X} 6?`, ["6 + 6 + 6 = 18", "3 + 6 = 9", "3 + 3 = 6", "6 + 3 + 6 = 15"], ar, `3 rows of 6 is 6 + 6 + 6.`, 96),
      Q(`In 3 ${X} 6 = 18, which numbers are the factors?`, ["3 and 6", "18", "3 and 18", "6 and 18"], ar, `The factors are multiplied. 18 is the product.`, 96),
      Q(`Which array shows 4 equal groups of 5?`, ["4 rows with 5 dots in each row", "4 rows with 4 dots in each row", "5 rows with 5 dots", "1 row of 9 dots"], ar, `4 rows, 5 in each row.`, 96),
      Q(`What does the array show?${dots(2, 5)}`, [`2 ${X} 5 = 10`, `2 + 5 = 7`, `5 ${X} 5 = 25`, `2 ${X} 2 = 4`], ar, `2 rows of 5: 5 + 5 = 10.`, 97),
      Q(`What does the array show?${dots(3, 4)}`, [`3 ${X} 4 = 12`, `3 + 4 = 7`, `4 ${X} 4 = 16`, `3 ${X} 3 = 9`], ar, `3 rows of 4: 4 + 4 + 4 = 12.`, 97),
      Q(`An array has 3 rows of 8. How many in all?`, mul(3, 8), ar, `8 + 8 + 8 = 24.`, 97),
      Q(`Which array shows 4 ${X} 4 = 16?`, ["4 rows of 4", "4 rows of 16", "2 rows of 8 and 2 rows of 4", "16 rows of 4"], ar, `4 rows with 4 in each row.`, 97),
      Q(`Mauricio's garden has 5 rows with 7 plants in each row. Which represents the total?`, [`5 ${X} 7`, `5 + 5 + 5 + 5 + 5`, `7 ${X} 7`, `5 + 7`], ar, `5 rows of 7 = 5 ${X} 7 = 7 + 7 + 7 + 7 + 7 = 35.`, 97),
      Q(`Hyun's carton has 2 rows of 6 eggs. How many eggs?`, mul(2, 6), ar, `2 ${X} 6 = 12 eggs.`, 98),
      Q(`An ice-cube tray has 3 rows of 5 cubes. Frankie adds 3 + 5 to find the total. Is she correct?`, ["No, she should multiply: 3 × 5 = 15", "Yes, 8 cubes", "No, it is 3 × 3", "No, it is 5 + 5"], ar, `3 rows of 5 is 15, not 8.`, 98),
      Q(`Mrs. Ruiz places 18 chairs in equal rows. Which array works?`, ["3 rows of 6", "4 rows of 5", "5 rows of 4", "7 rows of 2"], ar, `3 ${X} 6 = 18 (2 ${X} 9 and 6 ${X} 3 also work).`, 98),
      Q(`An array has 5 rows of 4. Which repeated addition matches it?`, ["4 + 4 + 4 + 4 + 4", "5 + 4", "5 + 5 + 5", "4 + 4 + 4 + 4"], ar, `5 rows, each with 4.`, 98),
      Q(`In an array, what is the same in every row?`, ["the number of objects", "the colour", "the total", "the number of rows"], ar, `Each row is an equal group.`, 96)
    ]),
    "g3/3-3": L("3-3", "Understand the Commutative Property", "Commutative Property", "3033", "pp. 101–104",
      { a: "#ec4899", b: "#f9a8d4", soft: "#fff0f7", ink: "#831843" }, "🧁", "I can multiply factors in any order.", [
      Q(`One muffin tray has 3 rows of 4. Another has 4 rows of 3. Which is true?`, [`Both make 12: 3 ${X} 4 = 4 ${X} 3`, `The first makes more`, `The second makes more`, `They cannot be compared`], cp, `The factors are the same, so the products are the same.`, 102),
      Q(`Hector says 5 ${X} 2 equals 2 ${X} 5. Is it always true?`, ["Yes, the order of the factors does not change the product", "No, 5 × 2 is bigger", "No, 2 × 5 is bigger", "Only sometimes"], cp, `5 ${X} 2 = 10 and 2 ${X} 5 = 10.`, 101),
      Q(`Tom puts 3 muffins into each of 7 boxes. Emily puts 7 muffins into each of 3 boxes. Who has more?`, ["They have the same: 21 each", "Tom", "Emily", "It cannot be known"], cp, `7 ${X} 3 = 3 ${X} 7 = 21.`, 102),
      Q(`What two equations does this array show?${dots(2, 5)}`, [`2 ${X} 5 = 10 and 5 ${X} 2 = 10`, `2 + 5 = 7 and 5 + 2 = 7`, `2 ${X} 2 = 4 and 5 ${X} 5 = 25`, `10 ${X} 2 = 20`], cp, `2 rows of 5, or 5 columns of 2.`, 103),
      Q(`Sam says 6 ${X} 2 and 2 ${X} 6 have the same product. Is he right?`, ["Yes, both are 12", "No, 6 × 2 is 12 and 2 × 6 is 8", "No", "Only with arrays"], cp, `Changing the order does not change the product.`, 103),
      Q(`5 ${X} 6 = 6 ${X} ___`, ["5", "6", "30", "11"], cp, `Same factors, different order.`, 103),
      Q(`9 ${X} 0 = ___ ${X} 9`, ["0", "9", "1", "18"], cp, `9 ${X} 0 = 0 ${X} 9 = 0.`, 103),
      Q(`Which shows 2 ${X} 3 is equal to 3 ${X} 2?`, ["2 rows of 3 and 3 rows of 2 both have 6", "2 + 3 = 3 + 2", "2 rows of 2 and 3 rows of 3", "6 rows of 1"], cp, `Both arrays have 6 dots.`, 103),
      Q(`1 ${X} 4 = 4 ${X} ___`, ["1", "4", "0", "5"], cp, `Both equal 4.`, 103),
      Q(`A building has 4 rows of 5 windows. Which pair of equations shows the total?`, [`4 ${X} 5 = 20 and 5 ${X} 4 = 20`, `4 + 5 = 9 and 5 + 4 = 9`, `4 ${X} 4 = 16 and 5 ${X} 5 = 25`, `20 ${X} 1 = 20`], cp, `Rows times columns in either order.`, 104),
      Q(`True or false: 7 ${X} 2 = 14, so 14 ${X} 2 = 7.`, ["False: 2 × 7 = 14 is the related fact", "True", "True, the order changes", "False: 14 × 2 = 14"], cp, `The commutative property swaps the factors, not the product.`, 104),
      Q(`9 ${X} 6 = 54. What is 6 ${X} 9?`, ["54", "45", "15", "63"], cp, `The factors swap, so the product stays 54.`, 104),
      Q(`Which two equations can you write with 3, 30 and 10?`, [`3 ${X} 10 = 30 and 10 ${X} 3 = 30`, `3 + 10 = 30`, `30 ${X} 10 = 3`, `3 ${X} 30 = 10`], cp, `3 and 10 are the factors, 30 is the product.`, 104),
      Q(`Oliver has 3 sheets of 4 stickers. Sara has 4 sheets of 3 stickers. Who has more?`, ["Neither: both have 12", "Oliver", "Sara", "Sara has 1 more"], cp, `3 ${X} 4 = 4 ${X} 3 = 12.`, 104),
      Q(`An array has 3 rows of 9. Which is another fact for the same array?`, [`9 ${X} 3 = 27`, `9 ${X} 9 = 81`, `3 ${X} 3 = 9`, `9 + 3 = 12`], cp, `Turn the array: 9 rows of 3.`, 104)
    ]),
    "g3/3-4": L("3-4", "Understand Equal Sharing", "Equal Sharing", "3034", "pp. 105–108",
      { a: "#10b981", b: "#6ee7b7", soft: "#ecfdf5", ink: "#064e3b" }, "🍇", "I can use division to share equally.", [
      Q(`Four friends share 20 grapes equally. How many does each get?${groups(4, 5)}`, div(20, 4), sh, `20 ${D} 4 = 5 grapes each.`, 106),
      Q(`In 20 ${D} 4 = 5, what does the 4 mean?`, ["the number of groups (friends)", "the number in each group", "the total", "the left-overs"], sh, `total ${D} number of groups = number in each group.`, 106),
      Q(`Can 5 friends equally share 24 grapes?`, ["No, 4 grapes would be left over", "Yes, 5 each", "Yes, 4 each with none left", "Yes, 6 each"], sh, `5 ${X} 4 = 20 and 5 ${X} 5 = 25, so 24 does not share equally.`, 106),
      Q(`12 ${D} 2 = ?`, div(12, 2), sh, `12 shared into 2 groups is 6 in each.`, 107),
      Q(`16 ${D} 4 = ?${groups(4, 4)}`, div(16, 4), sh, `16 shared into 4 groups is 4 in each.`, 107),
      Q(`18 ${D} 3 = ?`, div(18, 3), sh, `3 ${X} 6 = 18.`, 107),
      Q(`21 ${D} 7 = ?`, div(21, 7), sh, `7 ${X} 3 = 21.`, 107),
      Q(`24 ${D} 3 = ?`, div(24, 3), sh, `3 ${X} 8 = 24.`, 107),
      Q(`14 ${D} 2 = ?`, div(14, 2), sh, `2 ${X} 7 = 14.`, 107),
      Q(`Which division equation matches the picture?${groups(3, 5)}`, [`15 ${D} 3 = 5`, `15 ${D} 5 = 5`, `3 ${D} 15 = 5`, `15 − 3 = 12`], sh, `15 shared into 3 groups, 5 in each.`, 108),
      Q(`25 crackers are shared equally among 5 bowls. How many in each bowl?`, div(25, 5), sh, `25 ${D} 5 = 5.`, 108),
      Q(`A manager divides 24 bundles of lumber equally among 6 carpenters. How many does each get?`, div(24, 6), sh, `24 ${D} 6 = 4.`, 108),
      Q(`Emma picks 32 peaches. She uses 8 for each of 4 batches of jam. Are any left?`, ["No, 4 × 8 = 32", "Yes, 4 are left", "Yes, 8 are left", "She needs more"], sh, `32 ${D} 4 = 8, so all are used.`, 108),
      Q(`Ms. Bain shares 27 markers equally among 3 tables. Each student gets 3 markers. How many students sit at each table?`, ["3", "9", "27", "6"], sh, `27 ${D} 3 = 9 markers per table, 9 ${D} 3 = 3 students.`, 108),
      Q(`What does equal sharing mean?`, ["Each group gets the same number", "Each group gets a different number", "Giving everything to one group", "Adding the groups"], sh, `Division means equal sharing.`, 106)
    ]),
    "g3/3-5": L("3-5", "Understand Equal Grouping", "Equal Grouping", "3035", "pp. 109–112",
      { a: "#0ea5e9", b: "#7dd3fc", soft: "#ecf8ff", ink: "#0c4a6e" }, "👫", "I can use division to make equal groups.", [
      Q(`21 students work in groups of 3. How many groups are there?${groups(7, 3)}`, div(21, 3), gp, `21 ${D} 3 = 7 groups.`, 110),
      Q(`Only 15 students are in class. Can they make equal groups of 4?`, ["No, 3 students would be left over", "Yes, 4 groups", "Yes, 3 groups with none left", "Yes, 5 groups"], gp, `3 groups of 4 = 12 and 4 groups of 4 = 16.`, 110),
      Q(`6 dogs, 2 dogs at each water bowl. How many bowls?`, div(6, 2), gp, `6 ${D} 2 = 3 bowls.`, 111),
      Q(`8 balloons, 2 for each child. How many children?`, div(8, 2), gp, `8 ${D} 2 = 4 children.`, 111),
      Q(`10 plates, 5 plates on each table. How many tables?`, div(10, 5), gp, `10 ${D} 5 = 2 tables.`, 111),
      Q(`12 beads, 4 beads for each bracelet. How many bracelets?`, div(12, 4), gp, `12 ${D} 4 = 3 bracelets.`, 111),
      Q(`Which division equation describes 15 counters in groups of 3?`, [`15 ${D} 3 = 5`, `15 = 3 ${D} 3`, `15 ${D} 5 = 15`, `3 ${D} 15 = 5`], gp, `5 groups of 3 make 15.`, 111),
      Q(`8 students are divided into 4 groups. How many in each group?`, div(8, 4), gp, `8 ${D} 4 = 2.`, 112),
      Q(`10 players are divided into 2 teams. How many on each team?`, div(10, 2), gp, `10 ${D} 2 = 5.`, 112),
      Q(`Box C holds 12 sunglasses in 2 rows. How many in each row?`, div(12, 2), gp, `12 ${D} 2 = 6.`, 112),
      Q(`Box D holds 14 sunglasses in 2 rows. How many in each row?`, div(14, 2), gp, `14 ${D} 2 = 7.`, 112),
      Q(`Box E holds 18 sunglasses in 2 rows. Which equation shows this?`, [`18 ${D} 2 = 9`, `18 ${D} 9 = 3`, `18 ${X} 2 = 36`, `18 − 2 = 16`], gp, `2 rows of 9.`, 112),
      Q(`James has 20 papers. Each student needs 4. He makes 4 piles. What is his mistake?`, ["He should make piles of 4: 5 students", "He should make 2 piles", "There is no mistake", "He needs 24 papers"], gp, `20 ${D} 4 = 5 students, each with 4 papers.`, 112),
      Q(`Which situation represents 20 ${D} 5 = 4?`, ["20 apples packed 5 in each bag makes 4 bags", "20 apples and 5 more", "5 bags with 20 apples each", "20 apples, 4 eaten"], gp, `5 in each group, 4 groups.`, 112),
      Q(`How is equal grouping different from equal sharing?`, ["You know the size of each group and find the number of groups", "You know the number of groups and find the size", "They are not division", "You add instead"], gp, `Sharing finds the size; grouping finds the number of groups.`, 110)
    ]),
    "g3/3-6": L("3-6", "Relate Multiplication and Division", "Relate × and ÷", "3036", "pp. 113–116",
      { a: "#6366f1", b: "#a5b4fc", soft: "#f0f1ff", ink: "#1e1b4b" }, "🔁", "I can relate multiplication and division.", [
      Q(`Kiko's array shows 3 rows of 2. Which two equations does it show?${dots(3, 2)}`, [`3 ${X} 2 = 6 and 6 ${D} 3 = 2`, `3 + 2 = 5 and 5 − 2 = 3`, `3 ${X} 3 = 9 and 9 ${D} 3 = 3`, `6 ${X} 2 = 12`], rel, `One array shows both operations.`, 114),
      Q(`2 groups of 3 = 6. Which division fact is related?`, [`6 ${D} 2 = 3`, `6 ${D} 6 = 1`, `3 ${D} 2 = 6`, `2 ${D} 3 = 6`], rel, `Share 6 into 2 groups of 3.`, 114),
      Q(`Which model shows 5 ${X} 3 = 15 and 15 ${D} 5 = 3?`, ["5 groups of 3", "3 groups of 3", "5 groups of 5", "15 groups of 5"], rel, `5 groups with 3 in each make 15.`, 114),
      Q(`4 groups of 2 = 8. So 8 divided by 4 = ?`, div(8, 4), rel, `8 ${D} 4 = 2.`, 115),
      Q(`2 ${X} 8 = 16. So 16 ${D} 2 = ?`, div(16, 2), rel, `16 ${D} 2 = 8.`, 115),
      Q(`4 groups of 3 = 12. So 12 ${D} 4 = ?`, div(12, 4), rel, `12 ${D} 4 = 3.`, 115),
      Q(`3 ${X} 5 = 15. So 15 ${D} 3 = ?`, div(15, 3), rel, `15 ${D} 3 = 5.`, 115),
      Q(`Which division equation is related to 2 ${X} 5 = 10?`, [`10 ${D} 2 = 5`, `10 ${D} 10 = 1`, `5 ${D} 2 = 10`, `2 ${D} 5 = 10`], rel, `The product 10 is divided by a factor.`, 115),
      Q(`Which division equation is related to 3 ${X} 6 = 18?`, [`18 ${D} 3 = 6`, `18 ${D} 2 = 9`, `6 ${D} 3 = 18`, `18 ${D} 18 = 1`], rel, `18 ${D} 3 = 6 and 18 ${D} 6 = 3.`, 115),
      Q(`Jason knows 6 ${X} 2 = 12. Which division fact does he also know?`, [`12 ${D} 6 = 2`, `12 ${D} 4 = 3`, `6 ${D} 2 = 3`, `12 ${D} 12 = 1`], rel, `Same three numbers: 6, 2 and 12.`, 115),
      Q(`What are the equations for this array?${dots(4, 5)}`, [`4 ${X} 5 = 20 and 20 ${D} 4 = 5`, `4 + 5 = 9 and 9 − 4 = 5`, `5 ${X} 5 = 25 and 25 ${D} 5 = 5`, `20 ${X} 4 = 80`], rel, `4 rows of 5.`, 116),
      Q(`Finn has 24 days to finish 3 parts of a project, spending the same days on each. Which pair fits?`, [`3 ${X} ? = 24 and 24 ${D} 3 = ?`, `24 ${X} 3 = ?`, `24 + 3 = ?`, `3 ${D} 24 = ?`], rel, `? = 8 days for each part.`, 116),
      Q(`9 pairs of shoes. Which pair of equations fits?`, [`9 ${X} 2 = 18 and 18 ${D} 2 = 9`, `9 + 2 = 11`, `9 ${X} 9 = 81`, `18 ${D} 3 = 6`], rel, `9 groups of 2 shoes = 18 shoes.`, 116),
      Q(`Mr. Mack had 24 pencils and gave 3 to each student. 8 ${X} 3 = 24. How many students?`, ["8", "3", "24", "21"], rel, `24 ${D} 3 = 8 students.`, 116),
      Q(`Which number completes the fact family 4, 7, ___?`, ["28", "11", "3", "47"], rel, `4 ${X} 7 = 28, 7 ${X} 4 = 28, 28 ${D} 4 = 7, 28 ${D} 7 = 4.`, 114)
    ]),
    "g3/3-7": L("3-7", "Find the Unknown", "Find the Unknown", "3037", "pp. 117–120",
      { a: "#8b5cf6", b: "#c4b5fd", soft: "#f5f1ff", ink: "#3b0764" }, "👕", "I can find the unknown in multiplication and division equations.", [
      Q(`Oliver has 24 shirts in 4 drawers, the same in each. How many shirts in each drawer?`, div(24, 4), un, `4 ${X} 6 = 24, so 6 shirts.`, 118),
      Q(`Oliver has 24 shirts with 6 in each drawer. How many drawers?`, div(24, 6), un, `? ${X} 6 = 24, so 4 drawers.`, 118),
      Q(`Ricardo needs 6 pens. Pens come in packs of 2. How many packs?`, div(6, 2), un, `? ${X} 2 = 6, so 3 packs.`, 118),
      Q(`4 ${X} ___ = 12`, ["3", "8", "4", "16"], un, `4 ${X} 3 = 12.`, 119),
      Q(`___ ${X} 7 = 21`, ["3", "14", "7", "28"], un, `3 ${X} 7 = 21.`, 119),
      Q(`Robert puts 16 pencils equally into 2 boxes. How many in each box?`, div(16, 2), un, `2 ${X} 8 = 16.`, 119),
      Q(`4 ${D} 2 = ?`, div(4, 2), un, `2 ${X} 2 = 4.`, 119),
      Q(`6 ${X} ___ = 18`, ["3", "12", "6", "24"], un, `6 ${X} 3 = 18.`, 119),
      Q(`18 ${D} 2 = ?`, div(18, 2), un, `2 ${X} 9 = 18.`, 119),
      Q(`Lauren and Miguel make 20 snowflakes, the same number each. How many does each make?`, div(20, 2), un, `20 ${D} 2 = 10.`, 120),
      Q(`Calvin puts 15 books equally on 3 shelves. How many on each shelf?`, div(15, 3), un, `3 ${X} 5 = 15.`, 120),
      Q(`36 photos, 6 on each page. Rocio counts the 6s to 36. How many pages?`, div(36, 6), un, `6, 12, 18, 24, 30, 36 is six 6s.`, 120),
      Q(`8 = 2 ${X} ___. Liam says 16, Ava says 4. Who is right?`, ["Ava: 2 × 4 = 8", "Liam: 2 × 16 = 8", "Both", "Neither"], un, `2 ${X} 4 = 8.`, 120),
      Q(`Charles writes ? ${D} 5 = 10. What is the unknown?`, ["50", "2", "15", "5"], un, `10 ${X} 5 = 50, so 50 ${D} 5 = 10.`, 120),
      Q(`5 ${X} ? = 30. What is the unknown?`, ["6", "25", "35", "5"], un, `5 ${X} 6 = 30.`, 118)
    ])
  });
})();
