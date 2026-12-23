/* Grade 5 · Reveal Math · Unit 11: Divide Fractions (Lessons 11-1 to 11-7)
   Questions follow the lesson PowerPoints (Student Edition Vol. 2, pp. 129–158). First choice is correct (shuffled on screen). */
(function () {
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) => ({ num, grade: 5, topic: 11, title, short, pin, pages, theme, icon, goal, questions });
  const fdiv = M("Fractions as division", `A fraction means the numerator divided by the denominator. Sharing a items among b groups gives a/b to each group.`, `5 gallons into 4 buckets`, [`5 ÷ 4 = ${f(5, 4)}`, `1 ${f(1, 4)} gallons`], "1¼");
  const rem = M("What to do with a remainder", `Find the whole groups and the remainder. Then decide: split it into a fraction (juice, ribbon), drop it (whole items each), or round up (boxes needed).`, `169 cars, 30 per box`, [`5 R19`, `Need 6 boxes`], "6 boxes");
  const unitNL = M("Counting unit fractions", `Split each whole into the unit fraction. Count all the pieces (intervals) across the wholes: that is the quotient.`, `6 ÷ ${f(1, 4)}`, [`4 pieces in each whole`, `6 × 4 = 24`], "24");
  const unitDiv = M("Whole number ÷ unit fraction", `Count the groups in one whole (the denominator), then multiply by the number of wholes. Check: quotient × unit fraction = whole number.`, `10 ÷ ${f(1, 4)}`, [`4 in each whole`, `40`], "40");
  const share = M("Sharing a unit fraction", `Draw the whole, shade the unit fraction, split it into equal shares and extend the cuts across the whole to name one share.`, `${f(1, 5)} ÷ 3`, [`The whole now has 15 parts`, `${f(1, 15)}`], "1/15");
  const shareM = M("Unit fraction ÷ whole number", `Dividing by n is the same as taking ${f(1, "n")}: multiply the denominators. Check: n shares join back to the start.`, `${f(1, 2)} ÷ 6`, [`${f(1, 2)} × ${f(1, 6)}`, `${f(1, 12)}`], "1/12");
  const which = M("Groups or size of a group?", `If you know the size of each group, the quotient is the number of groups. If you know the number of groups, the quotient is the size of one group.`, `5 muffins, ${f(1, 4)} each`, [`How many groups?`, `5 ÷ ${f(1, 4)} = 20`], "20 friends");
  Object.assign(window.LESSONS, {
    "g5/11-1": L("11-1", "Relate Fractions to Division", "Fractions as Division", "5111", "pp. 129–132",
      { a: "#2f80ed", b: "#56ccf2", soft: "#eaf4fe", ink: "#123e75" }, "🪣", "I can write a division expression as a fraction.", [
      Q(`A farmer pours 5 gallons of water equally into 4 buckets. How many gallons go into each?`, [`1 ${f(1, 4)}`, `20`, `${f(4, 5)}`, `2 ${f(1, 2)}`], fdiv, `5 ÷ 4 = 1 ${f(1, 4)}.`, 130),
      Q(`A baker shares 3 pounds of oats equally among 5 bags. How many pounds in each bag?`, [`${f(3, 5)}`, `15`, `1 ${f(2, 3)}`, `1 ${f(1, 5)}`], fdiv, `3 ÷ 5 = ${f(3, 5)}.`, 130),
      Q(`What is 11 ÷ 2?`, [`5 ${f(1, 2)}`, `22`, `${f(2, 11)}`, `11`], fdiv, `11 ÷ 2 = 5 ${f(1, 2)}.`, 130),
      Q(`What is 2 ÷ 9?`, [`${f(2, 9)}`, `18`, `4 ${f(1, 2)}`, `${f(4, 9)}`], fdiv, `2 ÷ 9 = ${f(2, 9)}.`, 130),
      Q(`What is 13 ÷ 9?`, [`1 ${f(4, 9)}`, `117`, `${f(9, 13)}`, `2 ${f(8, 9)}`], fdiv, `13 ÷ 9 = 1 ${f(4, 9)}.`, 130),
      Q(`What is 6 ÷ 4?`, [`1 ${f(1, 2)}`, `24`, `${f(2, 3)}`, `3`], fdiv, `6 ÷ 4 = 1 ${f(1, 2)}.`, 131),
      Q(`Which division does ${f(5, 9)} show?`, [`5 ÷ 9`, `9 ÷ 5`, `5 × 9`, `9 − 5`], fdiv, `Numerator ÷ denominator.`, 131),
      Q(`Write ${f(13, 4)} as division.`, [`13 ÷ 4`, `4 ÷ 13`, `13 × 4`, `13 − 4`], fdiv, `The fraction bar means divide.`, 131),
      Q(`What is 7 ÷ 9?`, [`${f(7, 9)}`, `63`, `1 ${f(2, 7)}`, `1 ${f(5, 9)}`], fdiv, `7 ÷ 9 = ${f(7, 9)}.`, 131),
      Q(`What is 9 ÷ 4?`, [`2 ${f(1, 4)}`, `36`, `${f(4, 9)}`, `4 ${f(1, 2)}`], fdiv, `9 ÷ 4 = 2 ${f(1, 4)}.`, 131),
      Q(`Aki shares 7 pounds of pebbles among 3 aquariums. How many pounds in each?`, [`2 ${f(1, 3)}`, `21`, `${f(3, 7)}`, `4 ${f(2, 3)}`], fdiv, `7 ÷ 3 = 2 ${f(1, 3)}.`, 131),
      Q(`An artist shares 4 pounds of clay among 3 containers. How many pounds in each?`, [`1 ${f(1, 3)}`, `12`, `${f(3, 4)}`, `2 ${f(2, 3)}`], fdiv, `4 ÷ 3 = 1 ${f(1, 3)}.`, 132),
      Q(`Two gallons of juice go into pitchers. Each gets ${f(2, 3)} gallon. How many pitchers?`, [`3`, `4`, `1 ${f(1, 3)}`, `6`], fdiv, `3 × ${f(2, 3)} = 2.`, 132),
      Q(`${f(1, 4)} × 5 = 5 ÷ ?`, [`4`, `5`, `20`, `${f(1, 4)}`], fdiv, `Taking ${f(1, 4)} of 5 is dividing 5 by 4.`, 131),
      Q(`Spencer puts 6 lb of food equally into 3 boxes and says each holds ${f(3, 6)} lb. What did he reverse?`, [`The total and the number of boxes: it is 6 ÷ 3 = 2 lb`, `Nothing: he is right`, `He should multiply: 18 lb`, `The answer is 3 lb`], fdiv, `Items ÷ groups: 6 ÷ 3.`, 132)
    ]),

    "g5/11-2": L("11-2", "Solve Problems Involving Division", "Interpret Remainders", "5112", "pp. 133–136",
      { a: "#ff7a45", b: "#ffc53d", soft: "#fff4e6", ink: "#7a2e0e" }, "📦", "I can decide what to do with a remainder.", [
      Q(`Mr. Gomez shares 500 sheets of paper among 12 groups. How many whole sheets can each group have?`, [`41 sheets, with 8 left over`, `42 sheets`, `41 sheets, with 12 left over`, `40 sheets`], rem, `12 × 41 = 492; 500 − 492 = 8.`, 134),
      Q(`Mrs. Pierson shares 480 pencils among 25 children. How many whole pencils can each child get?`, [`19, with 5 left over`, `20`, `19.2`, `18, with 30 left over`], rem, `25 × 19 = 475; pencils can't be split, so 5 remain.`, 134),
      Q(`What is 14 ÷ 4?`, [`3 ${f(1, 2)}`, `56`, `${f(2, 7)}`, `7`], rem, `14 ÷ 4 = 3 ${f(1, 2)}.`, 134),
      Q(`What is 17 ÷ 9?`, [`1 ${f(8, 9)}`, `153`, `${f(9, 17)}`, `3 ${f(7, 9)}`], rem, `17 ÷ 9 = 1 ${f(8, 9)}.`, 134),
      Q(`What is 15 ÷ 6?`, [`2 ${f(1, 2)}`, `90`, `${f(2, 5)}`, `5`], rem, `15 ÷ 6 = 2 ${f(1, 2)}.`, 134),
      Q(`Grace walks 20 miles over 7 days, the same distance daily. How many miles per day?`, [`2 ${f(6, 7)}`, `140`, `${f(7, 20)}`, `5 ${f(5, 7)}`], rem, `20 ÷ 7 = 2 ${f(6, 7)}.`, 135),
      Q(`210 balloons for 50 children. How many whole balloons can each child get?`, [`4`, `5`, `4 1/5`, `3`], rem, `50 × 4 = 200; 10 are left over.`, 135),
      Q(`Which leftover can be split into fractional parts?`, [`Juice`, `Books on shelves`, `Children`, `Toy cars`], rem, `Juice can be shared in parts; books and people can't.`, 135),
      Q(`17 flowers for 5 friends equally (whole flowers). How many are left over?`, [`2`, `3`, `7`, `0`], rem, `5 × 3 = 15; 17 − 15 = 2.`, 135),
      Q(`A baker pours 25 pounds of flour equally into 4 canisters. How many pounds in each?`, [`6 ${f(1, 4)}`, `100`, `${f(4, 25)}`, `12 ${f(1, 2)}`], rem, `25 ÷ 4 = 6 ${f(1, 4)}.`, 135),
      Q(`Share 80 cups of water among 30 people. How many cups does each person get?`, [`2 ${f(2, 3)}`, `2400`, `${f(3, 8)}`, `5 ${f(1, 3)}`], rem, `80 ÷ 30 = 2 ${f(2, 3)}.`, 136),
      Q(`Ryan gives 320 pencils to 15 friends equally. How many can each get, and how many remain?`, [`21 each, 5 left`, `21 each, 15 left`, `22 each, 0 left`, `20 each, 20 left`], rem, `15 × 21 = 315; 320 − 315 = 5.`, 136),
      Q(`Rose cuts 150 inches of ribbon into 20 equal pieces. How long is each piece in inches?`, [`7 ${f(1, 2)}`, `3000`, `${f(2, 15)}`, `15`], rem, `150 ÷ 20 = 7 ${f(1, 2)}.`, 136),
      Q(`Drew has 169 toy cars. A box holds at most 30 cars. How many boxes does he need?`, [`6`, `5`, `5 19/30`, `7`], rem, `5 boxes hold 150; the 19 left need another box.`, 136),
      Q(`When can you split the leftovers into smaller parts?`, [`When the items can be cut or measured, like ribbon or juice`, `Always`, `Never`, `Only when the remainder is 1`], rem, `People, pencils and books can't be split.`, 133)
    ]),

    "g5/11-3": L("11-3", "Represent Division of Whole Numbers by Unit Fractions", "Unit Fractions in Wholes", "5113", "pp. 137–140",
      { a: "#00b894", b: "#55efc4", soft: "#e6fbf5", ink: "#0b5b47" }, "✂️", "I can show how many unit fractions fit in a whole number.", [
      Q(`Meghan has 6 sheets of paper. She uses ${f(1, 4)} sheet for each card. How many cards can she make?`, [`24`, `1 ${f(1, 2)}`, `${f(1, 24)}`, `48`], unitNL, `6 ÷ ${f(1, 4)} = 24.`, 138),
      Q(`Joey cuts a 5-foot board into pieces ${f(1, 3)} foot long. How many pieces?`, [`15`, `1 ${f(2, 3)}`, `${f(1, 15)}`, `30`], unitNL, `5 ÷ ${f(1, 3)} = 15.`, 138),
      Q(`On a number line, why do you count intervals instead of tick marks?`, [`Each interval is one piece`, `Tick marks are pieces`, `It doesn't matter`, `Intervals are wholes`], unitNL, `The pieces are the spaces between the marks.`, 138),
      Q(`What is 8 ÷ ${f(1, 2)}?`, [`16`, `4`, `${f(1, 16)}`, `32`], unitNL, `8 ÷ ${f(1, 2)} = 16.`, 138),
      Q(`What is 7 ÷ ${f(1, 4)}?`, [`28`, `1 ${f(3, 4)}`, `${f(1, 28)}`, `56`], unitNL, `7 ÷ ${f(1, 4)} = 28.`, 138),
      Q(`What is 3 ÷ ${f(1, 5)}?`, [`15`, `${f(3, 5)}`, `${f(1, 15)}`, `30`], unitNL, `3 ÷ ${f(1, 5)} = 15.`, 138),
      Q(`What is 9 ÷ ${f(1, 7)}?`, [`63`, `1 ${f(2, 7)}`, `${f(1, 63)}`, `126`], unitNL, `9 ÷ ${f(1, 7)} = 63.`, 138),
      Q(`What is 6 ÷ ${f(1, 3)}?`, [`18`, `2`, `${f(1, 18)}`, `36`], unitNL, `6 ÷ ${f(1, 3)} = 18.`, 139),
      Q(`What is 7 ÷ ${f(1, 8)}?`, [`56`, `${f(7, 8)}`, `${f(1, 56)}`, `112`], unitNL, `7 ÷ ${f(1, 8)} = 56.`, 139),
      Q(`What is 2 ÷ ${f(1, 9)}?`, [`18`, `${f(2, 9)}`, `${f(1, 18)}`, `36`], unitNL, `2 ÷ ${f(1, 9)} = 18.`, 139),
      Q(`What is 3 ÷ ${f(1, 10)}?`, [`30`, `${f(3, 10)}`, `${f(1, 30)}`, `60`], unitNL, `3 ÷ ${f(1, 10)} = 30.`, 139),
      Q(`A painter fills half-gallon cans from a 5-gallon container. How many cans?`, [`10`, `2 ${f(1, 2)}`, `${f(1, 10)}`, `20`], unitNL, `5 ÷ ${f(1, 2)} = 10.`, 139),
      Q(`Mrs. Lopez cuts each of 2 pizzas into eighths. How many slices does she have?`, [`16`, `10`, `17`, `15`], unitNL, `2 pizzas × 8 slices = 16.`, 140),
      Q(`A baker puts 4 pounds of flour into bags of ${f(1, 3)} pound. How many bags?`, [`12`, `1 ${f(1, 3)}`, `${f(1, 12)}`, `24`], unitNL, `4 ÷ ${f(1, 3)} = 12.`, 140),
      Q(`Kevin has 5 ft of wrapping paper. Each gift needs ${f(1, 3)} ft. He says he can wrap ${f(5, 3)} gifts. What is correct?`, [`15 gifts`, `${f(5, 3)} gifts`, `8 gifts`, `3 gifts`], unitNL, `3 thirds in each foot: 5 × 3 = 15.`, 140)
    ]),

    "g5/11-4": L("11-4", "Divide Whole Numbers by Unit Fractions", "Whole \u00f7 Unit Fraction", "5114", "pp. 141–144",
      { a: "#7c5cff", b: "#b39dff", soft: "#f1ecff", ink: "#3b2a8a" }, "🥜", "I can multiply to count groups of a unit fraction.", [
      Q(`A bag holds 10 cups of almonds. One serving is ${f(1, 4)} cup. How many servings?`, [`40`, `2 ${f(1, 2)}`, `${f(1, 40)}`, `80`], unitDiv, `10 ÷ ${f(1, 4)} = 40.`, 142),
      Q(`Mika writes 15 ÷ ${f(1, 3)} = 5. How many thirds fit into 15?`, [`45`, `5`, `${f(5, 3)}`, `18`], unitDiv, `3 thirds in each whole: 15 × 3 = 45.`, 142),
      Q(`What question does 15 ÷ 3 answer?`, [`How many groups of 3 are in 15`, `How many thirds are in 15`, `What is a third of 3`, `How many 15s are in 3`], unitDiv, `15 ÷ 3 = 5 groups of 3; 15 ÷ ${f(1, 3)} = 45 thirds.`, 142),
      Q(`What is 2 ÷ ${f(1, 6)}?`, [`12`, `${f(1, 3)}`, `${f(1, 12)}`, `24`], unitDiv, `2 ÷ ${f(1, 6)} = 12.`, 142),
      Q(`What is 9 ÷ ${f(1, 4)}?`, [`36`, `2 ${f(1, 4)}`, `${f(1, 36)}`, `72`], unitDiv, `9 ÷ ${f(1, 4)} = 36.`, 142),
      Q(`What is 6 ÷ ${f(1, 9)}?`, [`54`, `${f(2, 3)}`, `${f(1, 54)}`, `108`], unitDiv, `6 ÷ ${f(1, 9)} = 54.`, 142),
      Q(`What is 4 ÷ ${f(1, 3)}?`, [`12`, `1 ${f(1, 3)}`, `${f(1, 12)}`, `24`], unitDiv, `4 ÷ ${f(1, 3)} = 12.`, 142),
      Q(`What is 12 ÷ ${f(1, 3)}?`, [`36`, `4`, `${f(1, 36)}`, `72`], unitDiv, `12 ÷ ${f(1, 3)} = 36.`, 143),
      Q(`What is 9 ÷ ${f(1, 5)}?`, [`45`, `1 ${f(4, 5)}`, `${f(1, 45)}`, `90`], unitDiv, `9 ÷ ${f(1, 5)} = 45.`, 143),
      Q(`What is 10 ÷ ${f(1, 10)}?`, [`100`, `1`, `${f(1, 100)}`, `200`], unitDiv, `10 ÷ ${f(1, 10)} = 100.`, 143),
      Q(`What is 6 ÷ ${f(1, 8)}?`, [`48`, `${f(3, 4)}`, `${f(1, 48)}`, `96`], unitDiv, `6 ÷ ${f(1, 8)} = 48.`, 143),
      Q(`A 15-acre park is split into sections of ${f(1, 3)} acre. How many sections?`, [`45`, `5`, `${f(1, 45)}`, `90`], unitDiv, `15 ÷ ${f(1, 3)} = 45.`, 143),
      Q(`A clock chimes every ${f(1, 4)} hour. How many times will it chime in 6 hours?`, [`24`, `1 ${f(1, 2)}`, `${f(1, 24)}`, `48`], unitDiv, `6 ÷ ${f(1, 4)} = 24.`, 144),
      Q(`Jaxon pours 10 gallons into pitchers that hold ${f(1, 2)} gallon. How many pitchers does he fill?`, [`20`, `5`, `${f(1, 20)}`, `40`], unitDiv, `10 ÷ ${f(1, 2)} = 20.`, 144),
      Q(`Why does dividing by ${f(1, 4)} give four times as many groups?`, [`There are 4 fourths in every whole`, `Because 4 is bigger than 1`, `Dividing always makes it 4 times bigger`, `It gives one fourth as many`], unitDiv, `10 ÷ ${f(1, 4)} = 10 × 4.`, 141)
    ]),

    "g5/11-5": L("11-5", "Represent Division of Unit Fractions by Non-Zero Whole Numbers", "Share a Unit Fraction", "5115", "pp. 145–148",
      { a: "#ff5a5f", b: "#ff9a9e", soft: "#ffeef0", ink: "#7a1d24" }, "🌱", "I can model equal shares of a unit fraction.", [
      Q(`A farmer divides ${f(1, 5)} acre into 3 equal sections. What fraction of an acre is each section?`, [`${f(1, 15)}`, `${f(3, 5)}`, `15`, `${f(2, 15)}`], share, `${f(1, 5)} ÷ 3 = ${f(1, 15)}.`, 146),
      Q(`Peter shares ${f(1, 4)} gallon of water equally between two dogs. How much does each get?`, [`${f(1, 8)}`, `${f(1, 2)}`, `8`, `${f(1, 4)}`], share, `${f(1, 4)} ÷ 2 = ${f(1, 8)}.`, 146),
      Q(`When ${f(1, 4)} is split between 2 dogs, why does the denominator double?`, [`Each fourth is cut into 2 pieces, so the whole has 8 pieces`, `Because 4 + 4 = 8`, `The numerator doubles`, `It doesn't change`], share, `Each share is ${f(1, 8)} of the gallon.`, 146),
      Q(`What is ${f(1, 7)} ÷ 8?`, [`${f(1, 56)}`, `1 ${f(1, 7)}`, `56`, `${f(1, 28)}`], share, `${f(1, 7)} ÷ 8 = ${f(1, 56)}.`, 146),
      Q(`What is ${f(1, 6)} ÷ 2?`, [`${f(1, 12)}`, `${f(1, 3)}`, `12`, `${f(1, 6)}`], share, `${f(1, 6)} ÷ 2 = ${f(1, 12)}.`, 146),
      Q(`What is ${f(1, 9)} ÷ 3?`, [`${f(1, 27)}`, `${f(1, 3)}`, `27`, `${f(2, 27)}`], share, `${f(1, 9)} ÷ 3 = ${f(1, 27)}.`, 146),
      Q(`What is ${f(1, 2)} ÷ 7?`, [`${f(1, 14)}`, `3 ${f(1, 2)}`, `14`, `${f(1, 7)}`], share, `${f(1, 2)} ÷ 7 = ${f(1, 14)}.`, 146),
      Q(`What is ${f(1, 3)} ÷ 4?`, [`${f(1, 12)}`, `1 ${f(1, 3)}`, `12`, `${f(1, 6)}`], share, `${f(1, 3)} ÷ 4 = ${f(1, 12)}.`, 147),
      Q(`What is ${f(1, 8)} ÷ 3?`, [`${f(1, 24)}`, `${f(3, 8)}`, `24`, `${f(1, 12)}`], share, `${f(1, 8)} ÷ 3 = ${f(1, 24)}.`, 147),
      Q(`What is ${f(1, 5)} ÷ 5?`, [`${f(1, 25)}`, `1`, `25`, `${f(2, 25)}`], share, `${f(1, 5)} ÷ 5 = ${f(1, 25)}.`, 147),
      Q(`What is ${f(1, 6)} ÷ 8?`, [`${f(1, 48)}`, `1 ${f(1, 3)}`, `48`, `${f(1, 24)}`], share, `${f(1, 6)} ÷ 8 = ${f(1, 48)}.`, 147),
      Q(`Juanita shares ${f(1, 4)} pound of nuts equally with three friends (4 people). How much does each get?`, [`${f(1, 16)}`, `1`, `16`, `${f(1, 8)}`], share, `${f(1, 4)} ÷ 4 = ${f(1, 16)}.`, 147),
      Q(`A robot moves ${f(1, 2)} foot in 5 seconds at a steady speed. How far in one second?`, [`${f(1, 10)}`, `2 ${f(1, 2)}`, `10`, `${f(1, 5)}`], share, `${f(1, 2)} ÷ 5 = ${f(1, 10)}.`, 147),
      Q(`Raymond shares ${f(1, 3)} gallon of water among 3 hamsters. How much per hamster?`, [`${f(1, 9)}`, `1`, `9`, `${f(2, 9)}`], share, `${f(1, 3)} ÷ 3 = ${f(1, 9)}.`, 148),
      Q(`A student splits ${f(1, 5)} acre into 3 plots and labels each ${f(1, 3)} acre. What went wrong?`, [`${f(1, 3)} is a third of the small plot, not of the acre: each is ${f(1, 15)} acre`, `Nothing`, `Each should be ${f(3, 5)} acre`, `Each should be ${f(1, 8)} acre`], share, `Name the share as a fraction of the whole acre.`, 148)
    ]),

    "g5/11-6": L("11-6", "Divide Unit Fractions by Non-Zero Whole Numbers", "Unit Fraction \u00f7 Whole", "5116", "pp. 149–152",
      { a: "#ff9f1c", b: "#ffd166", soft: "#fff6e0", ink: "#7a4a00" }, "🥛", "I can multiply by a unit fraction to find an equal share.", [
      Q(`Ms. Myers pours ${f(1, 2)} gallon of milk equally into 6 cups. What fraction of a gallon is in each cup?`, [`${f(1, 12)}`, `3`, `12`, `${f(1, 6)}`], shareM, `${f(1, 2)} ÷ 6 = ${f(1, 12)}.`, 150),
      Q(`What is one third of ${f(1, 5)}?`, [`${f(1, 15)}`, `${f(3, 5)}`, `15`, `${f(2, 15)}`], shareM, `${f(1, 5)} ÷ 3 = ${f(1, 15)}.`, 150),
      Q(`What is ${f(1, 3)} ÷ 2?`, [`${f(1, 6)}`, `${f(2, 3)}`, `6`, `${f(1, 3)}`], shareM, `${f(1, 3)} ÷ 2 = ${f(1, 6)}.`, 150),
      Q(`What is ${f(1, 6)} ÷ 4?`, [`${f(1, 24)}`, `${f(2, 3)}`, `24`, `${f(1, 12)}`], shareM, `${f(1, 6)} ÷ 4 = ${f(1, 24)}.`, 150),
      Q(`What is ${f(1, 8)} ÷ 9?`, [`${f(1, 72)}`, `1 ${f(1, 8)}`, `72`, `${f(1, 36)}`], shareM, `${f(1, 8)} ÷ 9 = ${f(1, 72)}.`, 150),
      Q(`What is ${f(1, 3)} ÷ 7?`, [`${f(1, 21)}`, `2 ${f(1, 3)}`, `21`, `${f(2, 21)}`], shareM, `${f(1, 3)} ÷ 7 = ${f(1, 21)}.`, 150),
      Q(`Is ${f(1, 4)} ÷ 2 = ${f(1, 2)}?`, [`No, it is ${f(1, 8)}`, `Yes`, `No, it is ${f(2, 4)}`, `No, it is 8`], shareM, `Half of a fourth is an eighth.`, 151),
      Q(`Is ${f(1, 3)} ÷ 6 = ${f(1, 9)}?`, [`No, it is ${f(1, 18)}`, `Yes`, `No, it is ${f(6, 3)}`, `No, it is ${f(1, 2)}`], shareM, `3 × 6 = 18.`, 151),
      Q(`What is ${f(1, 8)} ÷ 10?`, [`${f(1, 80)}`, `1 ${f(1, 4)}`, `80`, `${f(1, 40)}`], shareM, `${f(1, 8)} ÷ 10 = ${f(1, 80)}.`, 151),
      Q(`What is ${f(1, 4)} ÷ 9?`, [`${f(1, 36)}`, `2 ${f(1, 4)}`, `36`, `${f(1, 18)}`], shareM, `${f(1, 4)} ÷ 9 = ${f(1, 36)}.`, 151),
      Q(`A garden covers ${f(1, 10)} acre. What area does each of four equal sections cover?`, [`${f(1, 40)}`, `${f(2, 5)}`, `40`, `${f(1, 20)}`], shareM, `${f(1, 10)} ÷ 4 = ${f(1, 40)}.`, 151),
      Q(`Sasha spends half her day in three classes of equal length. What fraction of the day is one class?`, [`${f(1, 6)}`, `1 ${f(1, 2)}`, `6`, `${f(1, 3)}`], shareM, `${f(1, 2)} ÷ 3 = ${f(1, 6)}.`, 152),
      Q(`What happens when you divide ${f(1, 7)} by 1?`, [`It stays ${f(1, 7)}`, `It becomes 7`, `It becomes 1`, `It becomes 0`], shareM, `One share is the whole amount.`, 152),
      Q(`Why is dividing by 6 the same as taking one sixth?`, [`Sharing into 6 equal parts gives one sixth of the amount to each`, `Because 6 × 6 = 36`, `They are different`, `Dividing by 6 makes it 6 times bigger`], shareM, `${f(1, 2)} ÷ 6 = ${f(1, 2)} × ${f(1, 6)}.`, 149),
      Q(`Peter splits ${f(1, 4)} lb of ham between two sandwiches. Could each have ${f(1, 2)} lb?`, [`No: each has ${f(1, 8)} lb, less than he started with`, `Yes`, `No: each has ${f(1, 4)} lb`, `No: each has 2 lb`], shareM, `Sharing makes each part smaller than the start.`, 152)
    ]),

    "g5/11-7": L("11-7", "Solve Problems Involving Fractions", "Fraction Division Problems", "5117", "pp. 155–158",
      { a: "#14b8a6", b: "#5eead4", soft: "#e6fffb", ink: "#0f4f49" }, "🎀", "I can decide whether to count groups or find the size of one group.", [
      Q(`Martha has 5 muffins. How many friends can have ${f(1, 4)} muffin each?`, [`20`, `1 ${f(1, 4)}`, `${f(1, 20)}`, `40`], which, `5 ÷ ${f(1, 4)} = 20.`, 156),
      Q(`Why is the answer to 5 ÷ ${f(1, 4)} more than 5?`, [`Each share is less than 1 muffin, so more friends get a share`, `Division always gives more`, `Because 5 > 4`, `It isn't`], which, `4 friends per muffin × 5 muffins = 20.`, 156),
      Q(`Elizabeth shares 3 ft of ribbon among 6 boxes, then splits each box's ribbon equally among 4 faces. How much is on each face?`, [`${f(1, 8)} ft`, `${f(1, 2)} ft`, `2 ft`, `${f(1, 4)} ft`], which, `3 ÷ 6 = ${f(1, 2)}; ${f(1, 2)} ÷ 4 = ${f(1, 8)}.`, 156),
      Q(`What is 2 ÷ ${f(1, 4)}?`, [`8`, `${f(1, 2)}`, `${f(1, 8)}`, `16`], which, `2 ÷ ${f(1, 4)} = 8.`, 156),
      Q(`What is ${f(1, 9)} ÷ 8?`, [`${f(1, 72)}`, `${f(8, 9)}`, `72`, `${f(1, 36)}`], which, `${f(1, 9)} ÷ 8 = ${f(1, 72)}.`, 156),
      Q(`What is 8 ÷ ${f(1, 8)}?`, [`64`, `1`, `${f(1, 64)}`, `128`], which, `8 ÷ ${f(1, 8)} = 64.`, 156),
      Q(`What is ${f(1, 8)} ÷ 5?`, [`${f(1, 40)}`, `${f(5, 8)}`, `40`, `${f(1, 20)}`], which, `${f(1, 8)} ÷ 5 = ${f(1, 40)}.`, 156),
      Q(`What is 4 ÷ ${f(1, 6)}?`, [`24`, `${f(2, 3)}`, `${f(1, 24)}`, `48`], which, `4 ÷ ${f(1, 6)} = 24.`, 157),
      Q(`What is 4 ÷ 5?`, [`${f(4, 5)}`, `20`, `1 ${f(1, 4)}`, `1 ${f(3, 5)}`], which, `4 ÷ 5 = ${f(4, 5)}.`, 157),
      Q(`What is 8 ÷ 3?`, [`2 ${f(2, 3)}`, `24`, `${f(3, 8)}`, `5 ${f(1, 3)}`], which, `8 ÷ 3 = 2 ${f(2, 3)}.`, 157),
      Q(`What is ${f(1, 7)} ÷ 5?`, [`${f(1, 35)}`, `${f(5, 7)}`, `35`, `${f(2, 35)}`], which, `${f(1, 7)} ÷ 5 = ${f(1, 35)}.`, 157),
      Q(`Saffron uses ${f(1, 8)} cup of chocolate chips per muffin. How many muffins with 4 cups?`, [`32`, `${f(1, 2)}`, `${f(1, 32)}`, `64`], which, `4 ÷ ${f(1, 8)} = 32.`, 157),
      Q(`Three runners share a ${f(1, 2)}-mile relay equally. How far does each run?`, [`${f(1, 6)}`, `1 ${f(1, 2)}`, `6`, `${f(1, 3)}`], which, `${f(1, 2)} ÷ 3 = ${f(1, 6)}.`, 158),
      Q(`Three gorillas share 5 pounds of fruit and 3 pounds of lettuce equally. How much food does each receive?`, [`2 ${f(2, 3)} pounds`, `1 ${f(2, 3)} pounds`, `1 pound`, `${f(3, 8)} pound`], which, `8 ÷ 3 = 2 ${f(2, 3)}.`, 157),
      Q(`Mike shares 60 cookies equally among 8 friends as whole cookies and keeps the rest. How many does he keep?`, [`4`, `7`, `8`, `0`], which, `8 × 7 = 56; 60 − 56 = 4.`, 158)
    ])
  });
})();
