/* Grade 5 · Reveal Math · Unit 14: Algebraic Thinking (Lessons 14-1 to 14-6)
   Questions follow the lesson PowerPoints (Student Edition Vol. 2, pp. 231–256). First choice is correct (shuffled on screen). */
(function () {
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) => ({ num, grade: 5, topic: 14, title, short, pin, pages, theme, icon, goal, questions });
  const wexp = M("Writing expressions", `Put the first step in parentheses, then write the next operation outside. Read it aloud to check it matches the words.`, `Add 35 and 72, then × 12`, [`(35 + 72)`, `(35 + 72) × 12`], "(35 + 72) × 12");
  const iexp = M("Interpreting expressions", `Look at the grouped part. "4 × (9 + 1)" is 4 times the sum. "(6 × 8) + 6" is 6 more than the product. Compare without calculating.`, `9 × (18 − 5)`, [`9 times the difference`], "9 times");
  const eval = M("Order of operations", `1. Parentheses. 2. Multiply and divide from left to right. 3. Add and subtract from left to right.`, `6 + (3 × 8) ÷ 4`, [`6 + 24 ÷ 4`, `6 + 6 = 12`], "12");
  const pat = M("Two patterns", `Start each pattern and apply its rule. Line up terms in the same position to compare them.`, `A: +2, B: +6 from 0`, [`A: 0, 2, 4, 6`, `B: 0, 6, 12, 18`], "B = 3 × A");
  const rel = M("Relating patterns", `If both start at 0, divide the rules to find the factor. Then multiply (A → B) or divide (B → A) to find a missing term.`, `A +1, B +5; A = 10`, [`Factor 5`, `B = 50`], "50");
  const gpat = M("Graphing patterns", `Each pair of corresponding terms makes an ordered pair (x, y). The points line up when the relationship is constant.`, `$5 per day, 8 days`, [`(days, cost)`, `(8, 40)`], "(8, 40)");
  Object.assign(window.LESSONS, {
    "g5/14-1": L("14-1", "Write Numerical Expressions", "Write Expressions", "5141", "pp. 231–234",
      { a: "#2f80ed", b: "#56ccf2", soft: "#eaf4fe", ink: "#123e75" }, "✍️", "I can write numerical expressions that show the steps in a calculation.", [
      Q(`The school orders 9 boxes, each with 6 yellow and 3 pink highlighters. Which expression shows the total?`, [`9 × (6 + 3)`, `9 × 6 + 3`, `(9 × 6) × 3`, `9 + 6 + 3`], wexp, `Each box holds 6 + 3; there are 9 boxes.`, 232),
      Q(`Add 35 and 72, then multiply the sum by 12.`, [`(35 + 72) × 12`, `35 + 72 × 12`, `35 + (72 × 12)`, `(35 × 72) + 12`], wexp, `Group the sum first.`, 232),
      Q(`Why does 35 + 72 × 12 mean something different?`, [`It multiplies 72 by 12 first`, `It adds first`, `It is the same`, `It divides`], wexp, `Without parentheses, multiplication comes first.`, 232),
      Q(`Subtract 2 from 5, then divide by 6.`, [`(5 − 2) ÷ 6`, `5 − 2 ÷ 6`, `(2 − 5) ÷ 6`, `6 ÷ (5 − 2)`], wexp, `Group the difference.`, 232),
      Q(`Add 10 and 5, then multiply by 4.`, [`(10 + 5) × 4`, `10 + 5 × 4`, `10 × 5 + 4`, `4 + 10 × 5`], wexp, `Group the sum.`, 232),
      Q(`Divide 40 by 5, then subtract 2.`, [`(40 ÷ 5) − 2`, `40 ÷ (5 − 2)`, `(5 ÷ 40) − 2`, `2 − 40 ÷ 5`], wexp, `Divide first, then subtract.`, 233),
      Q(`Multiply 4 by 8, then add 7.`, [`(4 × 8) + 7`, `4 × (8 + 7)`, `(4 + 8) × 7`, `7 × 4 + 8`], wexp, `Product first.`, 233),
      Q(`Subtract the sum of 4.8 and 5.6 from 16.9.`, [`16.9 − (4.8 + 5.6)`, `(16.9 − 4.8) + 5.6`, `(4.8 + 5.6) − 16.9`, `16.9 − 4.8 + 5.6`], wexp, `The sum is grouped and subtracted from 16.9.`, 233),
      Q(`Divide 48 by the difference of 32 and 8.`, [`48 ÷ (32 − 8)`, `(48 ÷ 32) − 8`, `48 ÷ 32 − 8`, `(32 − 8) ÷ 48`], wexp, `The difference is grouped.`, 233),
      Q(`Add 2 ${f(1, 2)} and 4 ${f(2, 3)}, then subtract ${f(1, 8)}.`, [`(2 ${f(1, 2)} + 4 ${f(2, 3)}) − ${f(1, 8)}`, `2 ${f(1, 2)} + 4 ${f(2, 3)} × ${f(1, 8)}`, `${f(1, 8)} − (2 ${f(1, 2)} + 4 ${f(2, 3)})`, `(2 ${f(1, 2)} − 4 ${f(2, 3)}) + ${f(1, 8)}`], wexp, `Group the sum first.`, 233),
      Q(`Each snack pack has 4 carrot sticks and 3 celery sticks. Which expression shows the sticks in 25 packs?`, [`25 × (4 + 3)`, `25 × 4 + 3`, `25 + 4 + 3`, `(25 + 4) × 3`], wexp, `Each pack has 4 + 3 sticks.`, 233),
      Q(`Katie has 49 cookies. She gives away 4 and shares the rest among 9 friends. Which expression shows one share?`, [`(49 − 4) ÷ 9`, `49 − 4 ÷ 9`, `49 ÷ 9 − 4`, `(49 + 4) ÷ 9`], wexp, `Subtract first, then share.`, 234),
      Q(`Eight trays each hold 5 apples and 2 oranges. Which expression shows the total fruit?`, [`8 × (5 + 2)`, `8 × 5 + 2`, `(8 + 5) × 2`, `8 + 5 + 2`], wexp, `Each tray has 5 + 2.`, 234),
      Q(`A coach buys 6 bags of 4 balls and gives 3 away. Which expression shows how many remain?`, [`(6 × 4) − 3`, `6 × (4 − 3)`, `6 + 4 − 3`, `(6 − 3) × 4`], wexp, `Find the total first, then subtract 3.`, 234),
      Q(`Christine plants 12 of her 48 marigolds in pots and the rest in rows of 4. Which expression shows the rows?`, [`(48 − 12) ÷ 4`, `48 − 12 ÷ 4`, `48 ÷ 4 − 12`, `(48 + 12) ÷ 4`], wexp, `The rest is 48 − 12.`, 234)
    ]),

    "g5/14-2": L("14-2", "Interpret Numerical Expressions", "Interpret Expressions", "5142", "pp. 235–238",
      { a: "#ff7a45", b: "#ffc53d", soft: "#fff4e6", ink: "#7a2e0e" }, "🔎", "I can explain and compare expressions without calculating their values.", [
      Q(`Compare (10 × 18) + 4 with 10 × (18 + 4). Which adds more to 10 × 18?`, [`10 × (18 + 4): it adds 10 × 4 = 40`, `(10 × 18) + 4`, `They are equal`, `Neither adds anything`], iexp, `10 × (18 + 4) = 10 × 18 + 10 × 4.`, 236),
      Q(`Which is greater: (1,525 + 1,583) ÷ 12 or 1,525 + 1,583?`, [`1,525 + 1,583`, `(1,525 + 1,583) ÷ 12`, `They are equal`, `You must add first`], iexp, `Dividing a sum by 12 makes it smaller.`, 236),
      Q(`How does (10 × 7) + 3 compare with 10 × 7?`, [`3 more than the product`, `3 times the product`, `3 less than the product`, `The same`], iexp, `+ 3 outside the parentheses.`, 236),
      Q(`How does 4 × (9 + 1) compare with 9 + 1?`, [`4 times the sum`, `4 more than the sum`, `4 less than the sum`, `The same`], iexp, `The sum is multiplied by 4.`, 236),
      Q(`How does 2 × (10 + 2) compare with 10 + 2?`, [`2 times the sum`, `2 more than the sum`, `Half of the sum`, `The same`], iexp, `× 2.`, 236),
      Q(`Describe 9 × (18 − 5).`, [`9 times the difference of 18 and 5`, `5 less than 9 times 18`, `9 more than 18 − 5`, `18 − 5 divided by 9`], iexp, `The difference is grouped and multiplied by 9.`, 237),
      Q(`Describe (80 ÷ 20) × 4.`, [`4 times the quotient of 80 and 20`, `80 divided by 4`, `4 more than 80 ÷ 20`, `20 times 4`], iexp, `The quotient is grouped.`, 237),
      Q(`Which is greater: 120 ÷ 12 or (120 ÷ 12) − 9?`, [`120 ÷ 12`, `(120 ÷ 12) − 9`, `They are equal`, `You can't tell`], iexp, `The second is 9 less.`, 237),
      Q(`Compare 6 × (2 + 7) and (6 × 2) + (6 × 7).`, [`They are equal`, `The first is greater`, `The second is greater`, `You can't tell`], iexp, `The distributive property.`, 237),
      Q(`Compare 8 × (4 + 2) and (8 × 4) + 2.`, [`The first is greater`, `The second is greater`, `They are equal`, `You can't tell`], iexp, `The first adds 8 × 2 = 16, not 2.`, 237),
      Q(`Compare 50.5 × 7.2 and (50.5 − 4.8) × 7.2.`, [`The first is greater`, `The second is greater`, `They are equal`, `You can't tell`], iexp, `The second multiplies a smaller number by 7.2.`, 237),
      Q(`Is (5 × 4.39) + (5 × 8.99) five times as much as 4.39 + 8.99?`, [`Yes`, `No, it is 5 more`, `No, it is the same`, `No, it is less`], iexp, `5 × 4.39 + 5 × 8.99 = 5 × (4.39 + 8.99).`, 238),
      Q(`How does (895 + 345) ÷ 5 compare with 895 + 345?`, [`It is one fifth of the sum`, `It is 5 times the sum`, `It is 5 less than the sum`, `It is the same`], iexp, `Dividing by 5 gives one fifth.`, 238),
      Q(`Eight boxes each have 4 blue pens and 2 green pens. Which expression counts them all?`, [`8 × (4 + 2)`, `(8 × 4) + 2`, `8 + 4 + 2`, `(8 + 4) × 2`], iexp, `Each box has 4 + 2 pens.`, 238),
      Q(`Do (9 × 18) − 5 and 9 × (18 − 5) have the same meaning?`, [`No: one subtracts 5 from the product, the other is 9 times the difference`, `Yes`, `Only if 18 = 5`, `Yes, parentheses don't matter`], iexp, `Grouping changes what is done first.`, 238)
    ]),

    "g5/14-3": L("14-3", "Evaluate Numerical Expressions", "Evaluate Expressions", "5143", "pp. 239–242",
      { a: "#00b894", b: "#55efc4", soft: "#e6fbf5", ink: "#0b5b47" }, "🧾", "I can evaluate expressions using grouping symbols and the order of operations.", [
      Q(`Evaluate 6 + (3 × 8) ÷ 4.`, [`12`, `7 ${f(1, 2)}`, `9`, `30`], eval, `6 + 24 ÷ 4 = 6 + 6.`, 240),
      Q(`Does 10 × 3 + 2 have the same value as (10 × 3) + 2?`, [`Yes: multiplication comes first anyway`, `No`, `Only if you add first`, `No: one is 50`], eval, `Both equal 32.`, 240),
      Q(`What is 10 × (3 + 2)?`, [`50`, `32`, `15`, `60`], eval, `Grouping 3 + 2 first gives 10 × 5.`, 240),
      Q(`Evaluate (54 ÷ 9) + 6.`, [`12`, `3.6`, `60`, `15`], eval, `6 + 6.`, 240),
      Q(`Evaluate 3 × (10 + 1).`, [`33`, `31`, `13`, `30`], eval, `3 × 11.`, 240),
      Q(`Evaluate 2 + 2 × 3.`, [`8`, `12`, `7`, `10`], eval, `2 + 6.`, 240),
      Q(`Evaluate 37 + 8 ÷ 2 − 5.`, [`36`, `17.5`, `35`, `40`], eval, `37 + 4 − 5.`, 241),
      Q(`Evaluate 100 × 4 + 6 − 10.`, [`396`, `0`, `404`, `390`], eval, `400 + 6 − 10.`, 241),
      Q(`Evaluate 56 ÷ 8 − 3 + 2 × 5.`, [`14`, `40`, `30`, `4`], eval, `7 − 3 + 10.`, 241),
      Q(`Evaluate 56 ÷ (8 − 3 + 2) × 5.`, [`40`, `14`, `8`, `1.6`], eval, `56 ÷ 7 × 5.`, 241),
      Q(`Evaluate ${f(3, 4)} × (2 ${f(1, 2)} + 6 ${f(1, 4)}).`, [`6 ${f(9, 16)}`, `8 ${f(3, 4)}`, `6 ${f(3, 4)}`, `2 ${f(1, 16)}`], eval, `${f(3, 4)} × ${f(35, 4)} = ${f(105, 16)}.`, 241),
      Q(`Evaluate 5.8 × (6.75 + 3.25) ÷ 2.`, [`29`, `58`, `11.6`, `19.6`], eval, `5.8 × 10 ÷ 2.`, 241),
      Q(`Where do parentheses go in 24 ÷ 6 × 4 + 7 to make the value 8?`, [`24 ÷ (6 × 4) + 7`, `(24 ÷ 6) × 4 + 7`, `24 ÷ 6 × (4 + 7)`, `24 ÷ (6 × 4 + 7)`], eval, `24 ÷ 24 + 7 = 8.`, 241),
      Q(`What is the value of (6 ÷ 2 + 9) ÷ 3?`, [`4`, `6`, `1`, `12`], eval, `(3 + 9) ÷ 3.`, 242),
      Q(`Brenna evaluates 36 ÷ 2 × 9 ÷ 3 and gets ${f(2, 3)}. What is correct?`, [`54: work left to right, 18 × 9 ÷ 3`, `${f(2, 3)} is right`, `6`, `162`], eval, `Multiply and divide from left to right.`, 242)
    ]),

    "g5/14-4": L("14-4", "Numerical Patterns", "Numerical Patterns", "5144", "pp. 245–248",
      { a: "#7c5cff", b: "#b39dff", soft: "#f1ecff", ink: "#3b2a8a" }, "🏋️", "I can generate two patterns from rules and compare terms in the same position.", [
      Q(`Alex and Jenna start with 0 sit-ups. Alex adds 2 each day; Jenna adds 6. How many does Jenna do on the day Alex does 20?`, [`60`, `24`, `26`, `40`], pat, `Jenna's terms are 3 times Alex's.`, 246),
      Q(`Jenna completes 54 sit-ups one day. How many does Alex do that day?`, [`18`, `50`, `162`, `27`], pat, `54 ÷ 3 = 18.`, 246),
      Q(`Why divide by 3 instead of subtracting 4 to find Alex's total?`, [`Jenna's terms are always 3 times Alex's`, `Jenna always does 4 more`, `Alex does 3 more`, `You must subtract`], pat, `0, 2, 4 … and 0, 6, 12 …: × 3.`, 246),
      Q(`What comes next: 3, 12, 48, …?`, [`192`, `60`, `51`, `96`], pat, `Multiply by 4.`, 246),
      Q(`What comes next: 4, 7, 10, …?`, [`13`, `14`, `20`, `11`], pat, `Add 3.`, 246),
      Q(`What comes next: 2, 6, 18, …?`, [`54`, `24`, `36`, `22`], pat, `Multiply by 3.`, 246),
      Q(`What comes next: 9, 14, 19, …?`, [`24`, `23`, `28`, `38`], pat, `Add 5.`, 246),
      Q(`Quentin adds 1 jumping jack per lap; Tyler adds 4. Both start at 0. Quentin does 4. How many does Tyler do?`, [`16`, `8`, `7`, `20`], pat, `Tyler's terms are 4 times Quentin's.`, 247),
      Q(`Tyler does 40 jumping jacks. How many does Quentin do?`, [`10`, `36`, `160`, `44`], pat, `40 ÷ 4.`, 247),
      Q(`What comes next: 9, 36, 144, …?`, [`576`, `153`, `180`, `288`], pat, `Multiply by 4.`, 247),
      Q(`What comes next: 6, 30, 150, …?`, [`750`, `174`, `300`, `156`], pat, `Multiply by 5.`, 247),
      Q(`Pattern A: 0, 2, 4, 6, 8. Pattern B: 0, 6, 12, 18, 24. What rule generates each?`, [`A adds 2; B adds 6`, `A adds 6; B adds 2`, `Both add 2`, `A × 2; B × 6`], pat, `Look at the step between terms.`, 247),
      Q(`If A is 28 and B is three times A, what is B?`, [`84`, `31`, `25`, `56`], pat, `28 × 3.`, 248),
      Q(`Start at 0 and add 6. What are the first five terms?`, [`0, 6, 12, 18, 24`, `6, 12, 18, 24, 30`, `0, 6, 36, 216, …`, `0, 1, 2, 3, 4`], pat, `Start at 0.`, 248),
      Q(`Alex adds 2 sit-ups a day and Jenna adds 6, both from 0. A student says Jenna always does 4 more than Alex. Is that true?`, [`No: Jenna does 3 times as many`, `Yes`, `Only on day 1`, `Only on day 2`], pat, `Day 2: 4 and 12 differ by 8.`, 248)
    ]),

    "g5/14-5": L("14-5", "Relate Numerical Patterns", "Relate Patterns", "5145", "pp. 249–252",
      { a: "#ff5a5f", b: "#ff9a9e", soft: "#ffeef0", ink: "#7a1d24" }, "🔗", "I can use the relationship between two patterns to find a missing term.", [
      Q(`Both patterns start at 0. A adds 1 and B adds 5. Which term in B matches 10 in A?`, [`50`, `15`, `2`, `10`], rel, `B = 5 × A.`, 250),
      Q(`Same patterns: which term in A matches 70 in B?`, [`14`, `350`, `65`, `75`], rel, `70 ÷ 5.`, 250),
      Q(`A starts at 0 and adds 3. B starts at 0 and adds 6. How do corresponding terms compare?`, [`Each B term is 2 times the A term`, `Each B term is 3 more`, `Each B term is half`, `They are equal`], rel, `6 ÷ 3 = 2.`, 250),
      Q(`A term in B is 60 (A adds 3, B adds 6). What is its partner in A?`, [`30`, `120`, `57`, `20`], rel, `60 ÷ 2.`, 250),
      Q(`A adds 8. B adds 24. What factor takes A to B?`, [`Multiply by 3`, `Add 16`, `Multiply by 16`, `Multiply by 2`], rel, `24 ÷ 8 = 3.`, 250),
      Q(`A adds 2. B adds 10. What factor takes A to B?`, [`Multiply by 5`, `Add 8`, `Multiply by 8`, `Multiply by 2`], rel, `10 ÷ 2 = 5.`, 250),
      Q(`A adds 4. B adds 2. What factor takes A to B?`, [`Multiply by ${f(1, 2)}`, `Multiply by 2`, `Subtract 2`, `Multiply by 4`], rel, `2 ÷ 4 = ${f(1, 2)}.`, 251),
      Q(`B = 4 × A. If B is 16, what is A?`, [`4`, `64`, `12`, `20`], rel, `16 ÷ 4.`, 251),
      Q(`B = 4 × A. If A is 8, what is B?`, [`32`, `12`, `2`, `4`], rel, `8 × 4.`, 251),
      Q(`A adds 7. B adds 35. What factor takes A to B?`, [`Multiply by 5`, `Add 28`, `Multiply by 7`, `Multiply by 4`], rel, `35 ÷ 7 = 5.`, 251),
      Q(`Saffron uses 3 cups of water for 6 cups of flour and 4 cups of water for 8 cups of flour. How much water for 48 cups of flour?`, [`24 cups`, `96 cups`, `45 cups`, `12 cups`], rel, `Water is half the flour.`, 251),
      Q(`Start both at 0. A adds 1 and B adds 6. What value in B matches 5 in A?`, [`30`, `11`, `6`, `35`], rel, `5 × 6.`, 252),
      Q(`Start both at 0. A adds 4 and B adds 8. Which term in B corresponds to 24 in A?`, [`48`, `28`, `12`, `32`], rel, `B = 2 × A.`, 252),
      Q(`Start both at 0. A adds 3 and B adds 12. Which term in A corresponds to 72 in B?`, [`18`, `288`, `24`, `69`], rel, `72 ÷ 4.`, 252),
      Q(`A starts at 0 and adds 2. B starts at 0 and adds 8. Is each B term six more than its A term?`, [`No: each B term is 4 times the A term`, `Yes`, `Only the first term`, `Yes, always 6 more`], rel, `2 and 8, 4 and 16: × 4.`, 252)
    ]),

    "g5/14-6": L("14-6", "Graphs of Numerical Patterns", "Graph Patterns", "5146", "pp. 253–256",
      { a: "#ff9f1c", b: "#ffd166", soft: "#fff6e0", ink: "#7a4a00" }, "🚲", "I can graph pairs of corresponding terms and use the graph to solve problems.", [
      Q(`Martin rents a bike for $20 per day. What point (days, cost) shows 7 days?`, [`(7, 140)`, `(140, 7)`, `(7, 27)`, `(20, 7)`], gpat, `7 × $20 = $140.`, 254),
      Q(`Half-day rentals cost half the daily price ($20 per day). How much for 4 ${f(1, 2)} days?`, [`$90`, `$80`, `$100`, `$45`], gpat, `4 × 20 + 10.`, 254),
      Q(`x = 6 and y = 3 × x. What is the ordered pair?`, [`(6, 18)`, `(18, 6)`, `(6, 9)`, `(3, 18)`], gpat, `y = 18.`, 254),
      Q(`x = 3 and y = 5 × x. What is the ordered pair?`, [`(3, 15)`, `(15, 3)`, `(3, 8)`, `(5, 15)`], gpat, `y = 15.`, 254),
      Q(`x = 4 and y = 5 × x. What is the ordered pair?`, [`(4, 20)`, `(20, 4)`, `(4, 9)`, `(5, 20)`], gpat, `y = 20.`, 254),
      Q(`A scooter costs $5 per day. What is the ordered pair (days, cost) for 3 days?`, [`(3, 15)`, `(15, 3)`, `(3, 8)`, `(5, 3)`], gpat, `3 × 5 = 15.`, 255),
      Q(`What rule does the cost column follow for the $5-per-day scooter?`, [`Add 5`, `Add 1`, `Multiply by 2`, `Add 10`], gpat, `Each extra day adds $5.`, 255),
      Q(`How much do 8 days of scooter rental cost at $5 per day?`, [`$40`, `$13`, `$45`, `$35`], gpat, `8 × 5.`, 255),
      Q(`How much do 6 ${f(1, 2)} days cost at $5 per day?`, [`$32.50`, `$30`, `$35`, `$31.50`], gpat, `6.5 × 5.`, 255),
      Q(`x = 7 and y = 4 × x. What is the ordered pair?`, [`(7, 28)`, `(28, 7)`, `(7, 11)`, `(4, 28)`], gpat, `y = 28.`, 255),
      Q(`If the scooter pattern continues, which point shows 5 days?`, [`(5, 25)`, `(25, 5)`, `(5, 10)`, `(5, 20)`], gpat, `5 × 5.`, 255),
      Q(`At $5 per day, how many days cost $35?`, [`7 days, at (7, 35)`, `35 days`, `5 days, at (5, 35)`, `7 days, at (35, 7)`], gpat, `35 ÷ 5 = 7.`, 255),
      Q(`Malik starts at (0, 0). Current goes up by 10 and light strength by 2 each step. What point comes next?`, [`(10, 2)`, `(2, 10)`, `(10, 10)`, `(12, 0)`], gpat, `Add 10 to x and 2 to y.`, 256),
      Q(`Continue Malik's pattern. What point follows (20, 4)?`, [`(30, 6)`, `(22, 14)`, `(30, 4)`, `(40, 8)`], gpat, `x + 10, y + 2.`, 256),
      Q(`A student plots 8 days at $5 per day as (40, 8) with days on the x-axis. Is that correct?`, [`No: it should be (8, 40)`, `Yes`, `No: it should be (8, 13)`, `No: it should be (5, 8)`], gpat, `x = days, y = cost.`, 256)
    ])
  });
})();
