/* Grade 5 · Reveal Math · Unit 9: Add and Subtract Fractions (Lessons 9-1 to 9-9)
   Questions follow the lesson PowerPoints (Student Edition Vol. 2, pp. 37–74). First choice is correct (shuffled on screen). */
(function () {
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) => ({ num, grade: 5, topic: 9, title, short, pin, pages, theme, icon, goal, questions });
  const bench = M("Benchmark fractions", `Round each fraction to 0, ${f(1, 2)} or 1 by comparing the numerator with the denominator. Then add or subtract the benchmarks.`, `${f(2, 3)} + ${f(7, 8)}`, [`${f(2, 3)} ≈ ${f(1, 2)}, ${f(7, 8)} ≈ 1`, `≈ 1 ${f(1, 2)}`], "about 1½");
  const strips = M("Same-size pieces", `You can only count pieces that are the same size. Use strips to rename both fractions with equal-sized parts, then count them together.`, `${f(1, 2)} + ${f(1, 8)}`, [`${f(1, 2)} = ${f(4, 8)}`, `${f(4, 8)} + ${f(1, 8)} = ${f(5, 8)}`], "5/8");
  const addU = M("Add unlike fractions", `List multiples to find a common denominator, rename both fractions, add the numerators, keep the denominator and simplify.`, `${f(1, 6)} + ${f(4, 9)}`, [`Common denominator 18`, `${f(3, 18)} + ${f(8, 18)} = ${f(11, 18)}`], "11/18");
  const subL = M("Difference on a number line", `Mark both fractions on one number line split into a shared unit. The gap between them is the difference.`, `${f(2, 3)} − ${f(1, 2)}`, [`Sixths: ${f(4, 6)} − ${f(3, 6)}`, `${f(1, 6)}`], "1/6");
  const subU = M("Subtract unlike fractions", `Rename both fractions with a common denominator, subtract the numerators, keep the denominator. Check by adding.`, `${f(3, 4)} − ${f(1, 3)}`, [`${f(9, 12)} − ${f(4, 12)}`, `${f(5, 12)}`], "5/12");
  const addMx = M("Add mixed numbers", `Add the whole numbers, rename and add the fractions. If the fractions make 1 or more, regroup into another whole.`, `3 ${f(1, 2)} + 2 ${f(1, 3)}`, [`3 ${f(3, 6)} + 2 ${f(2, 6)}`, `5 ${f(5, 6)}`], "5 5/6");
  const subMx = M("Subtract mixed numbers", `Rename the fractions with a common denominator, subtract the fractions, then the wholes. Check by adding back.`, `2 ${f(2, 3)} − 1 ${f(1, 4)}`, [`2 ${f(8, 12)} − 1 ${f(3, 12)}`, `1 ${f(5, 12)}`], "1 5/12");
  const regr = M("Regrouping", `If the fraction you subtract is larger, trade 1 whole for fractional parts first. If the sum of fractions is 1 or more, make another whole.`, `4 ${f(1, 8)} − 2 ${f(3, 4)}`, [`3 ${f(9, 8)} − 2 ${f(6, 8)}`, `1 ${f(3, 8)}`], "1 3/8");
  const prob = M("Total or difference?", `Name the unknown. Joining amounts → add. Comparing, finding what is left or how much more → subtract. Label the answer.`, `Ran 2 ${f(2, 3)} mi, then 1 ${f(5, 6)} mi farther`, [`Farther → add`, `4 ${f(1, 2)} mi`], "4 1/2 miles");
  Object.assign(window.LESSONS, {
    "g5/9-1": L("9-1", "Estimate Sums and Differences of Fractions", "Estimate with Benchmarks", "5091", "pp. 37–40",
      { a: "#2f80ed", b: "#56ccf2", soft: "#eaf4fe", ink: "#123e75" }, "🎯", "I can use benchmarks to estimate sums and differences.", [
      Q(`Ravi has ${f(2, 3)} gallon and ${f(7, 8)} gallon of paint. About how much is that?`, [`About 1 ${f(1, 2)} gallons`, `About 1 gallon`, `About ${f(1, 2)} gallon`, `About 2 1/2 gallons`], bench, `${f(2, 3)} ≈ ${f(1, 2)} and ${f(7, 8)} ≈ 1.`, 38),
      Q(`Which benchmark is ${f(7, 8)} closest to?`, [`1`, `${f(1, 2)}`, `0`, `2`], bench, `7 is close to 8, so the fraction is close to 1.`, 38),
      Q(`Estimate ${f(1, 3)} + ${f(2, 5)}.`, [`≈ 1`, `≈ 1 ${f(1, 2)}`, `≈ 0`, `≈ 2`], bench, `Both are close to ${f(1, 2)}: ${f(1, 2)} + ${f(1, 2)} = 1.`, 38),
      Q(`Estimate ${f(2, 3)} − ${f(1, 6)}.`, [`≈ ${f(1, 2)}`, `≈ 0`, `≈ 1`, `≈ 1 ${f(1, 2)}`], bench, `${f(2, 3)} ≈ ${f(1, 2)} and ${f(1, 6)} ≈ 0, so the difference is about ${f(1, 2)}.`, 38),
      Q(`Estimate ${f(5, 12)} + ${f(5, 6)}.`, [`≈ 1 ${f(1, 2)}`, `≈ ${f(1, 2)}`, `≈ 2`, `≈ 0`], bench, `${f(5, 12)} ≈ ${f(1, 2)}, ${f(5, 6)} ≈ 1.`, 38),
      Q(`Is ${f(3, 4)} + ${f(2, 3)} greater or less than 1?`, [`Greater than 1`, `Less than 1`, `Equal to 1`, `Less than 0`], bench, `Both fractions are more than ${f(1, 2)}.`, 39),
      Q(`Is ${f(2, 5)} + ${f(1, 4)} greater or less than 1?`, [`Less than 1`, `Greater than 1`, `Equal to 1`, `Greater than 2`], bench, `Both fractions are less than ${f(1, 2)}.`, 39),
      Q(`A student says ${f(1, 4)} + ${f(5, 6)} = ${f(3, 4)}. Is that reasonable?`, [`No: ${f(5, 6)} alone is more than ${f(3, 4)}`, `Yes`, `No: the sum is about ${f(1, 2)}`, `Yes, because 1 + 5 = 6`], bench, `${f(1, 4)} + about 1 is more than 1.`, 39),
      Q(`Is ${f(2, 5)} + ${f(1, 2)} = ${f(9, 10)} reasonable?`, [`Yes`, `No: it should be about ${f(1, 2)}`, `No: it should be more than 1`, `No: it should be 3/7`], bench, `About ${f(1, 2)} + ${f(1, 2)} = 1, and ${f(9, 10)} is close to 1.`, 39),
      Q(`Estimate ${f(9, 10)} + ${f(2, 3)}.`, [`≈ 1 ${f(1, 2)}`, `≈ 1`, `≈ ${f(1, 2)}`, `≈ 3`], bench, `${f(9, 10)} ≈ 1 and ${f(2, 3)} ≈ ${f(1, 2)}.`, 39),
      Q(`Estimate ${f(9, 10)} − ${f(4, 5)}.`, [`≈ 0`, `≈ ${f(1, 2)}`, `≈ 1`, `≈ 1 ${f(1, 2)}`], bench, `Both are close to 1, so the difference is close to 0.`, 39),
      Q(`Dan uses ${f(2, 3)} cup of water on Monday and ${f(2, 3)} cup on Friday. Does he use more than a cup?`, [`Yes, 1 ${f(1, 3)} cups`, `No, less than 1 cup`, `Exactly 1 cup`, `No, ${f(4, 6)} cup`], bench, `${f(2, 3)} + ${f(2, 3)} = ${f(4, 3)} = 1 ${f(1, 3)}.`, 39),
      Q(`Zelda has ${f(7, 8)} gallon of milk and uses ${f(1, 3)} gallon. About how much remains?`, [`About ${f(1, 2)} gallon`, `About 1 gallon`, `About 0 gallons`, `About 1 ${f(1, 2)} gallons`], bench, `1 − ${f(1, 2)} = ${f(1, 2)}.`, 40),
      Q(`Estimate 2 ${f(7, 8)} + 1 ${f(5, 8)}.`, [`About 4 ${f(1, 2)}`, `About 3`, `About 3 ${f(1, 2)}`, `About 5 1/2`], bench, `3 + 1 ${f(1, 2)} = 4 ${f(1, 2)}.`, 40),
      Q(`When is a fraction closer to ${f(1, 2)} than to 1?`, [`When its numerator is close to half the denominator`, `When its numerator is almost equal to the denominator`, `When the denominator is large`, `When the numerator is 1`], bench, `${f(5, 12)}: 5 is close to 6, half of 12.`, 37)
    ]),

    "g5/9-2": L("9-2", "Represent Addition of Fractions with Unlike Denominators", "Add with Fraction Strips", "5092", "pp. 43–46",
      { a: "#ff7a45", b: "#ffc53d", soft: "#fff4e6", ink: "#7a2e0e" }, "🧩", "I can use fraction strips to add parts of the same size.", [
      Q(`Frida walks ${f(1, 2)} mile, then ${f(1, 8)} mile more. How far does she walk?`, [`${f(5, 8)}`, `${f(1, 5)}`, `1 ${f(5, 8)}`, `${f(3, 4)}`], strips, `${f(1, 2)} = ${f(4, 8)}, so ${f(4, 8)} + ${f(1, 8)} = ${f(5, 8)} mile.`, 44),
      Q(`Why can't you add ${f(1, 2)} and ${f(1, 8)} by counting 2 pieces?`, [`The pieces are not the same size`, `Because 2 + 8 = 10`, `Because halves can't be added`, `You can: the answer is 2/10`], strips, `Only equal-sized pieces can be counted together.`, 46),
      Q(`A fourth strip and two third strips are laid end to end. What fraction of a whole do they cover?`, [`${f(11, 12)}`, `${f(3, 7)}`, `1 ${f(11, 12)}`, `1`], strips, `${f(1, 4)} + ${f(2, 3)} = ${f(11, 12)}.`, 44),
      Q(`What is ${f(4, 5)} + ${f(3, 10)}?`, [`1 ${f(1, 10)}`, `${f(7, 15)}`, `${f(1, 10)}`, `1 ${f(1, 5)}`], strips, `${f(4, 5)} + ${f(3, 10)} = 1 ${f(1, 10)}.`, 44),
      Q(`What is ${f(1, 4)} + ${f(3, 10)}?`, [`${f(11, 20)}`, `${f(2, 7)}`, `1 ${f(11, 20)}`, `${f(3, 5)}`], strips, `${f(1, 4)} + ${f(3, 10)} = ${f(11, 20)}.`, 44),
      Q(`What is ${f(1, 6)} + ${f(1, 8)}?`, [`${f(7, 24)}`, `${f(1, 7)}`, `1 ${f(7, 24)}`, `${f(1, 3)}`], strips, `${f(1, 6)} + ${f(1, 8)} = ${f(7, 24)}.`, 44),
      Q(`What is ${f(1, 2)} + ${f(3, 10)}?`, [`${f(4, 5)}`, `${f(1, 3)}`, `1 ${f(4, 5)}`, `${f(9, 10)}`], strips, `${f(1, 2)} + ${f(3, 10)} = ${f(4, 5)}.`, 45),
      Q(`What is ${f(5, 8)} + ${f(1, 4)}?`, [`${f(7, 8)}`, `${f(1, 2)}`, `1 ${f(7, 8)}`, `1`], strips, `${f(5, 8)} + ${f(1, 4)} = ${f(7, 8)}.`, 45),
      Q(`What is ${f(3, 4)} + ${f(1, 6)}?`, [`${f(11, 12)}`, `${f(2, 5)}`, `1 ${f(11, 12)}`, `1`], strips, `${f(3, 4)} + ${f(1, 6)} = ${f(11, 12)}.`, 45),
      Q(`What is ${f(2, 5)} + ${f(7, 10)}?`, [`1 ${f(1, 10)}`, `${f(3, 5)}`, `${f(1, 10)}`, `1 ${f(1, 5)}`], strips, `${f(2, 5)} + ${f(7, 10)} = 1 ${f(1, 10)}.`, 45),
      Q(`What is ${f(7, 8)} + ${f(2, 3)}?`, [`1 ${f(13, 24)}`, `${f(9, 11)}`, `${f(13, 24)}`, `1 ${f(7, 12)}`], strips, `${f(7, 8)} + ${f(2, 3)} = 1 ${f(13, 24)}.`, 45),
      Q(`Emily drinks ${f(2, 5)} L of water, then ${f(1, 2)} L more. How much does she drink?`, [`${f(9, 10)}`, `${f(3, 7)}`, `1 ${f(9, 10)}`, `1`], strips, `${f(2, 5)} + ${f(1, 2)} = ${f(9, 10)}.`, 45),
      Q(`Matias mixes ${f(1, 8)} cup of almonds with ${f(3, 4)} cup of cashews. How much is that?`, [`${f(7, 8)}`, `${f(1, 3)}`, `1 ${f(7, 8)}`, `1`], strips, `${f(1, 8)} + ${f(3, 4)} = ${f(7, 8)}.`, 46),
      Q(`Marnie walks ${f(1, 4)} mile and then ${f(3, 8)} mile. How far does she walk?`, [`${f(5, 8)}`, `${f(1, 3)}`, `1 ${f(5, 8)}`, `${f(3, 4)}`], strips, `${f(1, 4)} + ${f(3, 8)} = ${f(5, 8)}.`, 46),
      Q(`Which equal-sized pieces could you use to add ${f(1, 6)} + ${f(1, 4)}?`, [`Twelfths`, `Tenths`, `Sixths only`, `Fourths only`], strips, `6 and 4 both divide 12.`, 44)
    ]),

    "g5/9-3": L("9-3", "Add Fractions with Unlike Denominators", "Add Unlike Fractions", "5093", "pp. 47–50",
      { a: "#00b894", b: "#55efc4", soft: "#e6fbf5", ink: "#0b5b47" }, "➕", "I can rename fractions with a common denominator and add.", [
      Q(`Paloma has ${f(1, 6)} of one pan of snacks and ${f(4, 9)} of another. What fraction of a pan is that in all?`, [`${f(11, 18)}`, `${f(1, 3)}`, `1 ${f(11, 18)}`, `${f(2, 3)}`], addU, `${f(1, 6)} + ${f(4, 9)} = ${f(11, 18)}.`, 48),
      Q(`Which is a common denominator for ${f(1, 6)} and ${f(4, 9)}?`, [`18`, `15`, `9`, `54 only`], addU, `18 is a multiple of both 6 and 9.`, 48),
      Q(`What is ${f(3, 4)} + ${f(7, 8)}?`, [`1 ${f(5, 8)}`, `${f(5, 6)}`, `${f(5, 8)}`, `1 ${f(3, 4)}`], addU, `${f(3, 4)} + ${f(7, 8)} = 1 ${f(5, 8)}.`, 48),
      Q(`What is ${f(5, 6)} + ${f(1, 8)}?`, [`${f(23, 24)}`, `${f(3, 7)}`, `1 ${f(23, 24)}`, `1`], addU, `${f(5, 6)} + ${f(1, 8)} = ${f(23, 24)}.`, 48),
      Q(`What is ${f(5, 8)} + ${f(11, 12)}?`, [`1 ${f(13, 24)}`, `${f(4, 5)}`, `${f(13, 24)}`, `1 ${f(7, 12)}`], addU, `${f(5, 8)} + ${f(11, 12)} = 1 ${f(13, 24)}.`, 48),
      Q(`What is ${f(3, 10)} + ${f(1, 2)}?`, [`${f(4, 5)}`, `${f(1, 3)}`, `1 ${f(4, 5)}`, `${f(9, 10)}`], addU, `${f(3, 10)} + ${f(1, 2)} = ${f(4, 5)}.`, 48),
      Q(`What is ${f(2, 3)} + ${f(3, 4)}?`, [`1 ${f(5, 12)}`, `${f(5, 7)}`, `${f(5, 12)}`, `1 ${f(1, 2)}`], addU, `${f(2, 3)} + ${f(3, 4)} = 1 ${f(5, 12)}.`, 49),
      Q(`What is ${f(1, 6)} + ${f(3, 8)}?`, [`${f(13, 24)}`, `${f(2, 7)}`, `1 ${f(13, 24)}`, `${f(7, 12)}`], addU, `${f(1, 6)} + ${f(3, 8)} = ${f(13, 24)}.`, 49),
      Q(`What is ${f(3, 5)} + ${f(1, 4)}?`, [`${f(17, 20)}`, `${f(4, 9)}`, `1 ${f(17, 20)}`, `${f(9, 10)}`], addU, `${f(3, 5)} + ${f(1, 4)} = ${f(17, 20)}.`, 49),
      Q(`What is ${f(2, 9)} + ${f(5, 12)}?`, [`${f(23, 36)}`, `${f(1, 3)}`, `1 ${f(23, 36)}`, `${f(2, 3)}`], addU, `${f(2, 9)} + ${f(5, 12)} = ${f(23, 36)}.`, 49),
      Q(`What is ${f(7, 10)} + ${f(2, 3)}?`, [`1 ${f(11, 30)}`, `${f(9, 13)}`, `${f(11, 30)}`, `1 ${f(2, 5)}`], addU, `${f(7, 10)} + ${f(2, 3)} = 1 ${f(11, 30)}.`, 49),
      Q(`A club has ${f(1, 8)} of one pizza and ${f(4, 10)} of another. How much pizza is left in all?`, [`${f(21, 40)}`, `${f(3, 13)}`, `1 ${f(21, 40)}`, `${f(11, 20)}`], addU, `${f(1, 8)} + ${f(4, 10)} = ${f(21, 40)}.`, 49),
      Q(`Heather uses ${f(2, 3)} foot of yarn, then another ${f(1, 12)} foot. How much in all?`, [`${f(3, 4)}`, `${f(1, 5)}`, `1 ${f(3, 4)}`, `${f(5, 6)}`], addU, `${f(2, 3)} + ${f(1, 12)} = ${f(3, 4)}.`, 50),
      Q(`Mia adds ${f(2, 9)} and ${f(3, 4)} using 18 as the denominator. Does it work?`, [`No: 18 is not a multiple of 4`, `Yes`, `No: 18 is too big`, `Yes, any even number works`], addU, `Use 36, a multiple of both 9 and 4.`, 50),
      Q(`Why can two different common denominators give the same sum?`, [`Equivalent fractions name the same amount`, `Because denominators don't matter`, `They give different sums`, `Only the smallest one is correct`], addU, `${f(3, 8)} + ${f(7, 10)} = ${f(43, 40)} = ${f(86, 80)}.`, 47)
    ]),

    "g5/9-4": L("9-4", "Represent Subtraction of Fractions with Unlike Denominators", "Subtract on a Number Line", "5094", "pp. 51–54",
      { a: "#7c5cff", b: "#b39dff", soft: "#f1ecff", ink: "#3b2a8a" }, "📏", "I can use a model to find the distance between two fractions.", [
      Q(`Binta's boards are ${f(2, 3)} yd and ${f(1, 2)} yd. How much should she cut off the longer board?`, [`${f(1, 6)}`, `1`, `1 ${f(1, 6)}`, `${f(1, 3)}`], subL, `${f(2, 3)} − ${f(1, 2)} = ${f(1, 6)}.`, 52),
      Q(`Strips show ${f(3, 5)} and ${f(1, 2)}. How much longer is the first strip?`, [`${f(1, 10)}`, `${f(2, 3)}`, `1 ${f(1, 10)}`, `${f(1, 5)}`], subL, `${f(3, 5)} − ${f(1, 2)} = ${f(1, 10)}.`, 52),
      Q(`What is ${f(2, 3)} − ${f(3, 8)}?`, [`${f(7, 24)}`, `${f(1, 5)}`, `1 ${f(7, 24)}`, `${f(1, 3)}`], subL, `${f(2, 3)} − ${f(3, 8)} = ${f(7, 24)}.`, 52),
      Q(`What is ${f(7, 8)} − ${f(7, 12)}?`, [`${f(7, 24)}`, `1 ${f(7, 24)}`, `${f(1, 3)}`, `${f(1, 4)}`], subL, `${f(7, 8)} − ${f(7, 12)} = ${f(7, 24)}.`, 52),
      Q(`What is ${f(3, 4)} − ${f(1, 8)}?`, [`${f(5, 8)}`, `${f(1, 2)}`, `1 ${f(5, 8)}`, `${f(3, 4)}`], subL, `${f(3, 4)} − ${f(1, 8)} = ${f(5, 8)}.`, 52),
      Q(`What is ${f(5, 8)} − ${f(1, 2)}?`, [`${f(1, 8)}`, `${f(2, 3)}`, `1 ${f(1, 8)}`, `${f(1, 4)}`], subL, `${f(5, 8)} − ${f(1, 2)} = ${f(1, 8)}.`, 53),
      Q(`What is ${f(3, 4)} − ${f(2, 3)}?`, [`${f(1, 12)}`, `1`, `1 ${f(1, 12)}`, `${f(1, 6)}`], subL, `${f(3, 4)} − ${f(2, 3)} = ${f(1, 12)}.`, 53),
      Q(`What is ${f(5, 6)} − ${f(1, 4)}?`, [`${f(7, 12)}`, `2`, `1 ${f(7, 12)}`, `${f(2, 3)}`], subL, `${f(5, 6)} − ${f(1, 4)} = ${f(7, 12)}.`, 53),
      Q(`What is ${f(11, 12)} − ${f(1, 6)}?`, [`${f(3, 4)}`, `1 ${f(2, 3)}`, `1 ${f(3, 4)}`, `${f(5, 6)}`], subL, `${f(11, 12)} − ${f(1, 6)} = ${f(3, 4)}.`, 53),
      Q(`What is ${f(2, 5)} − ${f(1, 6)}?`, [`${f(7, 30)}`, `1`, `1 ${f(7, 30)}`, `${f(4, 15)}`], subL, `${f(2, 5)} − ${f(1, 6)} = ${f(7, 30)}.`, 53),
      Q(`Zoe has ${f(9, 10)} pound of cherries and eats ${f(1, 5)} pound. How much is left?`, [`${f(7, 10)}`, `1 ${f(3, 5)}`, `1 ${f(7, 10)}`, `${f(4, 5)}`], subL, `${f(9, 10)} − ${f(1, 5)} = ${f(7, 10)}.`, 53),
      Q(`Saffron needs ${f(3, 4)} cup of flour but has ${f(1, 3)} cup. How much more does she need?`, [`${f(5, 12)}`, `2`, `1 ${f(5, 12)}`, `${f(1, 2)}`], subL, `${f(3, 4)} − ${f(1, 3)} = ${f(5, 12)}.`, 53),
      Q(`Victoria walks ${f(5, 6)} mile. Miguel walks ${f(3, 4)} mile. Who walks farther, and by how much?`, [`Victoria, by ${f(1, 12)} mile`, `Miguel, by ${f(1, 12)} mile`, `Victoria, by ${f(1, 2)} mile`, `Miguel, by ${f(1, 4)} mile`], subL, `${f(10, 12)} − ${f(9, 12)} = ${f(1, 12)}.`, 54),
      Q(`Why do tenths work for showing ${f(3, 5)} and ${f(1, 2)}?`, [`5 and 2 both divide 10`, `Because 3 + 5 + 2 = 10`, `Tenths always work`, `Because 1/2 is a tenth`], subL, `${f(3, 5)} = ${f(6, 10)} and ${f(1, 2)} = ${f(5, 10)}.`, 52),
      Q(`A student marks ${f(2, 3)} and ${f(1, 2)} on a line and says the gap is ${f(1, 3)}. Is that possible?`, [`No: the gap is ${f(1, 6)}`, `Yes`, `No: the gap is ${f(1, 2)}`, `No: the gap is 1`], subL, `${f(4, 6)} − ${f(3, 6)} = ${f(1, 6)}.`, 54)
    ]),

    "g5/9-5": L("9-5", "Subtract Fractions with Unlike Denominators", "Subtract Unlike Fractions", "5095", "pp. 55–58",
      { a: "#ff5a5f", b: "#ff9a9e", soft: "#ffeef0", ink: "#7a1d24" }, "➖", "I can subtract fractions by writing equivalent fractions.", [
      Q(`Joana starts with ${f(3, 4)} quart of juice and has ${f(1, 3)} quart left. How much did she use?`, [`${f(5, 12)}`, `2`, `1 ${f(5, 12)}`, `${f(1, 2)}`], subU, `${f(3, 4)} − ${f(1, 3)} = ${f(5, 12)}.`, 56),
      Q(`Jodie has walked ${f(1, 2)} mile of a ${f(7, 8)}-mile trail. How much farther does she have to walk?`, [`${f(3, 8)}`, `1`, `1 ${f(3, 8)}`, `${f(1, 2)}`], subU, `${f(7, 8)} − ${f(1, 2)} = ${f(3, 8)}.`, 56),
      Q(`What is ${f(3, 10)} − ${f(1, 5)}?`, [`${f(1, 10)}`, `${f(2, 5)}`, `1 ${f(1, 10)}`, `${f(1, 5)}`], subU, `${f(3, 10)} − ${f(1, 5)} = ${f(1, 10)}.`, 56),
      Q(`What is ${f(7, 8)} − ${f(2, 3)}?`, [`${f(5, 24)}`, `1`, `1 ${f(5, 24)}`, `${f(1, 4)}`], subU, `${f(7, 8)} − ${f(2, 3)} = ${f(5, 24)}.`, 56),
      Q(`What is ${f(1, 2)} − ${f(5, 12)}?`, [`${f(1, 12)}`, `${f(2, 5)}`, `1 ${f(1, 12)}`, `${f(1, 6)}`], subU, `${f(1, 2)} − ${f(5, 12)} = ${f(1, 12)}.`, 56),
      Q(`What is ${f(1, 5)} − ${f(1, 6)}?`, [`${f(1, 30)}`, `1 ${f(1, 30)}`, `${f(1, 15)}`, `${f(8, 15)}`], subU, `${f(1, 5)} − ${f(1, 6)} = ${f(1, 30)}.`, 56),
      Q(`What is ${f(7, 8)} − ${f(1, 3)}?`, [`${f(13, 24)}`, `1 ${f(1, 5)}`, `1 ${f(13, 24)}`, `${f(7, 12)}`], subU, `${f(7, 8)} − ${f(1, 3)} = ${f(13, 24)}.`, 57),
      Q(`What is ${f(7, 9)} − ${f(1, 6)}?`, [`${f(11, 18)}`, `2`, `1 ${f(11, 18)}`, `${f(2, 3)}`], subU, `${f(7, 9)} − ${f(1, 6)} = ${f(11, 18)}.`, 57),
      Q(`What is ${f(9, 10)} − ${f(3, 4)}?`, [`${f(3, 20)}`, `1`, `1 ${f(3, 20)}`, `${f(1, 5)}`], subU, `${f(9, 10)} − ${f(3, 4)} = ${f(3, 20)}.`, 57),
      Q(`What is ${f(7, 12)} − ${f(3, 8)}?`, [`${f(5, 24)}`, `1`, `1 ${f(5, 24)}`, `${f(1, 4)}`], subU, `${f(7, 12)} − ${f(3, 8)} = ${f(5, 24)}.`, 57),
      Q(`What is ${f(6, 7)} − ${f(1, 2)}?`, [`${f(5, 14)}`, `1`, `1 ${f(5, 14)}`, `${f(3, 7)}`], subU, `${f(6, 7)} − ${f(1, 2)} = ${f(5, 14)}.`, 57),
      Q(`Eddie has ${f(3, 4)} quart of water and drinks ${f(2, 5)} quart. How much is left?`, [`${f(7, 20)}`, `1`, `1 ${f(7, 20)}`, `${f(2, 5)}`], subU, `${f(3, 4)} − ${f(2, 5)} = ${f(7, 20)}.`, 58),
      Q(`Alan walks ${f(7, 9)} mile of an ${f(11, 12)}-mile path. How far does he have left?`, [`${f(5, 36)}`, `1 ${f(1, 3)}`, `1 ${f(5, 36)}`, `${f(1, 6)}`], subU, `${f(11, 12)} − ${f(7, 9)} = ${f(5, 36)}.`, 58),
      Q(`Why must the parts be the same size before we subtract?`, [`So we subtract the same kind of piece`, `Because the numerators must match`, `It isn't needed`, `So the answer is a whole number`], subU, `Twelfths minus twelfths makes sense; fourths minus thirds does not.`, 55),
      Q(`A student subtracts ${f(1, 3)} from ${f(3, 4)} and gets ${f(2, 1)}. How can you spot the mistake?`, [`The answer can't be more than ${f(3, 4)}`, `It is correct`, `The answer must be negative`, `The answer must be a whole number`], subU, `Subtracting from ${f(3, 4)} gives less than ${f(3, 4)}; the answer is ${f(5, 12)}.`, 58)
    ]),

    "g5/9-6": L("9-6", "Add Mixed Numbers with Unlike Denominators", "Add Mixed Numbers", "5096", "pp. 59–62",
      { a: "#ff9f1c", b: "#ffd166", soft: "#fff6e0", ink: "#7a4a00" }, "🧃", "I can combine whole numbers and fractions to find a total.", [
      Q(`Lorenzo needs 3 ${f(1, 2)} cups of pineapple juice and 2 ${f(1, 3)} cups of apple juice. How much juice in all?`, [`5 ${f(5, 6)}`, `5 ${f(2, 5)}`, `4 ${f(5, 6)}`, `6`], addMx, `3 ${f(1, 2)} + 2 ${f(1, 3)} = 5 ${f(5, 6)}.`, 60),
      Q(`What is 7 ${f(1, 4)} + 2 ${f(4, 5)}?`, [`10 ${f(1, 20)}`, `9 ${f(5, 9)}`, `9 ${f(1, 20)}`, `10 ${f(1, 10)}`], addMx, `7 ${f(1, 4)} + 2 ${f(4, 5)} = 10 ${f(1, 20)}.`, 60),
      Q(`What is 7 ${f(3, 10)} + 4 ${f(1, 3)}?`, [`11 ${f(19, 30)}`, `11 ${f(4, 13)}`, `10 ${f(19, 30)}`, `11 ${f(2, 3)}`], addMx, `7 ${f(3, 10)} + 4 ${f(1, 3)} = 11 ${f(19, 30)}.`, 60),
      Q(`What is 6 ${f(11, 12)} + 4 ${f(1, 2)}?`, [`11 ${f(5, 12)}`, `10 ${f(6, 7)}`, `10 ${f(5, 12)}`, `11 ${f(1, 2)}`], addMx, `6 ${f(11, 12)} + 4 ${f(1, 2)} = 11 ${f(5, 12)}.`, 60),
      Q(`What is 9 ${f(2, 5)} + 7 ${f(5, 6)}?`, [`17 ${f(7, 30)}`, `16 ${f(7, 11)}`, `16 ${f(7, 30)}`, `17 ${f(4, 15)}`], addMx, `9 ${f(2, 5)} + 7 ${f(5, 6)} = 17 ${f(7, 30)}.`, 60),
      Q(`What is 3 ${f(3, 10)} + 4 ${f(2, 5)}?`, [`7 ${f(7, 10)}`, `7 ${f(1, 3)}`, `6 ${f(7, 10)}`, `7 ${f(4, 5)}`], addMx, `3 ${f(3, 10)} + 4 ${f(2, 5)} = 7 ${f(7, 10)}.`, 61),
      Q(`What is 1 ${f(3, 4)} + 5 ${f(1, 6)}?`, [`6 ${f(11, 12)}`, `6 ${f(2, 5)}`, `5 ${f(11, 12)}`, `7`], addMx, `1 ${f(3, 4)} + 5 ${f(1, 6)} = 6 ${f(11, 12)}.`, 61),
      Q(`What is 6 ${f(3, 8)} + 2 ${f(1, 6)}?`, [`8 ${f(13, 24)}`, `8 ${f(2, 7)}`, `7 ${f(13, 24)}`, `8 ${f(7, 12)}`], addMx, `6 ${f(3, 8)} + 2 ${f(1, 6)} = 8 ${f(13, 24)}.`, 61),
      Q(`What is 8 ${f(7, 10)} + 3 ${f(2, 3)}?`, [`12 ${f(11, 30)}`, `11 ${f(9, 13)}`, `11 ${f(11, 30)}`, `12 ${f(2, 5)}`], addMx, `8 ${f(7, 10)} + 3 ${f(2, 3)} = 12 ${f(11, 30)}.`, 61),
      Q(`What is 5 ${f(1, 3)} + 2 ${f(11, 12)}?`, [`8 ${f(1, 4)}`, `7 ${f(4, 5)}`, `7 ${f(1, 4)}`, `8 ${f(1, 3)}`], addMx, `5 ${f(1, 3)} + 2 ${f(11, 12)} = 8 ${f(1, 4)}.`, 61),
      Q(`A snowman's body is 3 ${f(2, 3)} ft tall. Its head adds 1 ${f(1, 8)} ft. How tall is it?`, [`4 ${f(19, 24)}`, `4 ${f(3, 11)}`, `3 ${f(19, 24)}`, `4 ${f(5, 6)}`], addMx, `3 ${f(2, 3)} + 1 ${f(1, 8)} = 4 ${f(19, 24)}.`, 61),
      Q(`What is 4 ${f(7, 10)} + 2 ${f(3, 4)}?`, [`7 ${f(9, 20)}`, `6 ${f(5, 7)}`, `6 ${f(9, 20)}`, `7 ${f(1, 2)}`], addMx, `4 ${f(7, 10)} + 2 ${f(3, 4)} = 7 ${f(9, 20)}.`, 62),
      Q(`A student adds 4 ${f(7, 10)} and 2 ${f(3, 4)} and writes 6 ${f(29, 20)}. What is this as a mixed number?`, [`7 ${f(9, 20)}`, `6 ${f(9, 20)}`, `8 ${f(9, 20)}`, `6 ${f(29, 20)}`], addMx, `${f(29, 20)} = 1 ${f(9, 20)}, so 7 ${f(9, 20)}.`, 62),
      Q(`Lorenzo rewrites 3 ${f(1, 2)} as ${f(7, 2)} and 2 ${f(1, 3)} as ${f(7, 3)}. Will he get the same total?`, [`Yes, 35/6 = 5 5/6`, `No, it gives a bigger answer`, `No, improper fractions can't be added`, `Only if he multiplies`], addMx, `${f(21, 6)} + ${f(14, 6)} = ${f(35, 6)} = 5 ${f(5, 6)}.`, 60),
      Q(`When does the sum of two fractions make another whole?`, [`When the fractional parts add up to 1 or more`, `Always`, `When the denominators are equal`, `Never`], addMx, `${f(11, 12)} + ${f(6, 12)} = ${f(17, 12)} = 1 ${f(5, 12)}.`, 59)
    ]),

    "g5/9-7": L("9-7", "Subtract Mixed Numbers with Unlike Denominators", "Subtract Mixed Numbers", "5097", "pp. 63–66",
      { a: "#14b8a6", b: "#5eead4", soft: "#e6fffb", ink: "#0f4f49" }, "🐕", "I can compare mixed numbers by finding their difference.", [
      Q(`Jorge's leash is 2 ${f(2, 3)} yd long. Magda's is 1 ${f(1, 4)} yd. How much longer is Jorge's?`, [`1 ${f(5, 12)}`, `2`, `2 ${f(5, 12)}`, `1 ${f(1, 2)}`], subMx, `2 ${f(2, 3)} − 1 ${f(1, 4)} = 1 ${f(5, 12)}.`, 64),
      Q(`Marcella walks 2 ${f(2, 3)} miles. Jacques walks 3 ${f(5, 6)} miles. How much farther does Jacques walk?`, [`1 ${f(1, 6)}`, `2`, `2 ${f(1, 6)}`, `1 ${f(1, 3)}`], subMx, `3 ${f(5, 6)} − 2 ${f(2, 3)} = 1 ${f(1, 6)}.`, 64),
      Q(`What is 9 ${f(2, 3)} − 8 ${f(1, 5)}?`, [`1 ${f(7, 15)}`, `1 ${f(1, 2)}`, `2 ${f(7, 15)}`, `1 ${f(8, 15)}`], subMx, `9 ${f(2, 3)} − 8 ${f(1, 5)} = 1 ${f(7, 15)}.`, 64),
      Q(`What is 9 ${f(5, 8)} − 7 ${f(7, 12)}?`, [`2 ${f(1, 24)}`, `2 ${f(1, 2)}`, `3 ${f(1, 24)}`, `2 ${f(1, 12)}`], subMx, `9 ${f(5, 8)} − 7 ${f(7, 12)} = 2 ${f(1, 24)}.`, 64),
      Q(`What is 7 ${f(7, 10)} − 5 ${f(2, 3)}?`, [`2 ${f(1, 30)}`, `2 ${f(5, 7)}`, `3 ${f(1, 30)}`, `2 ${f(1, 15)}`], subMx, `7 ${f(7, 10)} − 5 ${f(2, 3)} = 2 ${f(1, 30)}.`, 64),
      Q(`What is 3 ${f(2, 3)} − 1 ${f(1, 5)}?`, [`2 ${f(7, 15)}`, `2 ${f(1, 2)}`, `3 ${f(7, 15)}`, `2 ${f(8, 15)}`], subMx, `3 ${f(2, 3)} − 1 ${f(1, 5)} = 2 ${f(7, 15)}.`, 65),
      Q(`What is 6 ${f(7, 8)} − 5 ${f(5, 6)}?`, [`1 ${f(1, 24)}`, `2`, `2 ${f(1, 24)}`, `1 ${f(1, 12)}`], subMx, `6 ${f(7, 8)} − 5 ${f(5, 6)} = 1 ${f(1, 24)}.`, 65),
      Q(`What is 4 ${f(3, 4)} − 1 ${f(1, 3)}?`, [`3 ${f(5, 12)}`, `5`, `4 ${f(5, 12)}`, `3 ${f(1, 2)}`], subMx, `4 ${f(3, 4)} − 1 ${f(1, 3)} = 3 ${f(5, 12)}.`, 65),
      Q(`What is 3 ${f(7, 10)} − 1 ${f(3, 8)}?`, [`2 ${f(13, 40)}`, `4`, `3 ${f(13, 40)}`, `2 ${f(7, 20)}`], subMx, `3 ${f(7, 10)} − 1 ${f(3, 8)} = 2 ${f(13, 40)}.`, 65),
      Q(`What is 8 ${f(9, 10)} − 5 ${f(1, 6)}?`, [`3 ${f(11, 15)}`, `5`, `4 ${f(11, 15)}`, `3 ${f(23, 30)}`], subMx, `8 ${f(9, 10)} − 5 ${f(1, 6)} = 3 ${f(11, 15)}.`, 65),
      Q(`A class has 5 ${f(1, 2)} gallons of juice and uses 3 ${f(1, 3)} gallons. How much is left?`, [`2 ${f(1, 6)}`, `2`, `3 ${f(1, 6)}`, `2 ${f(1, 3)}`], subMx, `5 ${f(1, 2)} − 3 ${f(1, 3)} = 2 ${f(1, 6)}.`, 66),
      Q(`Two boards weigh 6 ${f(3, 4)} lb together. One weighs 3 ${f(5, 8)} lb. What does the other weigh?`, [`3 ${f(1, 8)}`, `3 ${f(1, 2)}`, `4 ${f(1, 8)}`, `3 ${f(1, 4)}`], subMx, `6 ${f(3, 4)} − 3 ${f(5, 8)} = 3 ${f(1, 8)}.`, 65),
      Q(`How can you check 2 ${f(2, 3)} − 1 ${f(1, 4)} = 1 ${f(5, 12)}?`, [`Add 1 ${f(5, 12)} + 1 ${f(1, 4)} and get 2 ${f(2, 3)}`, `Add 2 ${f(2, 3)} + 1 ${f(1, 4)}`, `Subtract 1 ${f(5, 12)} from 1 ${f(1, 4)}`, `Multiply the wholes`], subMx, `Addition undoes subtraction.`, 64),
      Q(`Write 4 ${f(5, 6)} as a fraction with denominator 12.`, [`${f(58, 12)}`, `${f(10, 12)}`, `${f(48, 12)}`, `${f(29, 12)}`], subMx, `4 = ${f(48, 12)} and ${f(5, 6)} = ${f(10, 12)}: ${f(58, 12)}.`, 66),
      Q(`Brian subtracts ${f(9, 4)} from ${f(29, 6)} as if both denominators were 6. What is the actual difference?`, [`2 ${f(7, 12)}`, `3 ${f(1, 3)}`, `${f(20, 6)}`, `2 ${f(1, 2)}`], subMx, `${f(58, 12)} − ${f(27, 12)} = ${f(31, 12)} = 2 ${f(7, 12)}.`, 66)
    ]),

    "g5/9-8": L("9-8", "Add and Subtract Mixed Numbers with Regrouping", "Regroup Mixed Numbers", "5098", "pp. 67–70",
      { a: "#e84393", b: "#fd79a8", soft: "#ffeaf4", ink: "#6d1240" }, "🔄", "I can regroup a whole when I add or subtract mixed numbers.", [
      Q(`Two lengths are 4 ${f(1, 8)} in and 2 ${f(3, 4)} in. What is their difference?`, [`1 ${f(3, 8)}`, `2 ${f(1, 2)}`, `2 ${f(5, 8)}`, `2 ${f(3, 8)}`], regr, `4 ${f(1, 8)} − 2 ${f(3, 4)} = 1 ${f(3, 8)}.`, 68),
      Q(`Gia and Oren sell 4 ${f(2, 3)} quarts of lemonade, then 3 ${f(1, 2)} quarts. How much do they sell?`, [`8 ${f(1, 6)}`, `7 ${f(3, 5)}`, `7 ${f(1, 6)}`, `8 ${f(1, 3)}`], regr, `4 ${f(2, 3)} + 3 ${f(1, 2)} = 8 ${f(1, 6)}.`, 68),
      Q(`What is 10 ${f(1, 8)} − 6 ${f(5, 6)}?`, [`3 ${f(7, 24)}`, `6`, `4 ${f(17, 24)}`, `4 ${f(7, 24)}`], regr, `10 ${f(1, 8)} − 6 ${f(5, 6)} = 3 ${f(7, 24)}.`, 68),
      Q(`What is 8 ${f(1, 8)} − 7 ${f(3, 4)}?`, [`${f(3, 8)}`, `1 ${f(1, 2)}`, `1 ${f(5, 8)}`, `1 ${f(3, 8)}`], regr, `8 ${f(1, 8)} − 7 ${f(3, 4)} = ${f(3, 8)}.`, 68),
      Q(`What is 8 ${f(5, 6)} + 2 ${f(2, 3)}?`, [`11 ${f(1, 2)}`, `10 ${f(7, 9)}`, `10 ${f(1, 2)}`, `11 ${f(2, 3)}`], regr, `8 ${f(5, 6)} + 2 ${f(2, 3)} = 11 ${f(1, 2)}.`, 68),
      Q(`What is 7 ${f(1, 3)} − 4 ${f(5, 6)}?`, [`2 ${f(1, 2)}`, `4 ${f(1, 3)}`, `3 ${f(1, 2)}`, `2 ${f(2, 3)}`], regr, `7 ${f(1, 3)} − 4 ${f(5, 6)} = 2 ${f(1, 2)}.`, 68),
      Q(`What is 5 ${f(2, 5)} − 3 ${f(2, 3)}?`, [`1 ${f(11, 15)}`, `2`, `2 ${f(4, 15)}`, `2 ${f(11, 15)}`], regr, `5 ${f(2, 5)} − 3 ${f(2, 3)} = 1 ${f(11, 15)}.`, 69),
      Q(`What is 4 ${f(5, 6)} + 3 ${f(3, 4)}?`, [`8 ${f(7, 12)}`, `7 ${f(4, 5)}`, `7 ${f(7, 12)}`, `8 ${f(2, 3)}`], regr, `4 ${f(5, 6)} + 3 ${f(3, 4)} = 8 ${f(7, 12)}.`, 69),
      Q(`What is 6 ${f(1, 8)} − 4 ${f(1, 3)}?`, [`1 ${f(19, 24)}`, `2`, `2 ${f(5, 24)}`, `2 ${f(19, 24)}`], regr, `6 ${f(1, 8)} − 4 ${f(1, 3)} = 1 ${f(19, 24)}.`, 69),
      Q(`What is 3 ${f(1, 5)} − 2 ${f(3, 4)}?`, [`${f(9, 20)}`, `3`, `1 ${f(11, 20)}`, `1 ${f(9, 20)}`], regr, `3 ${f(1, 5)} − 2 ${f(3, 4)} = ${f(9, 20)}.`, 69),
      Q(`What is 10 ${f(1, 4)} + 4 ${f(11, 12)}?`, [`15 ${f(1, 6)}`, `14 ${f(3, 4)}`, `14 ${f(1, 6)}`, `15 ${f(1, 4)}`], regr, `10 ${f(1, 4)} + 4 ${f(11, 12)} = 15 ${f(1, 6)}.`, 69),
      Q(`Andrea walks 2 ${f(5, 6)} miles to the store and 1 ${f(1, 4)} miles to the park. How far in all?`, [`4 ${f(1, 12)}`, `3 ${f(3, 5)}`, `3 ${f(1, 12)}`, `4 ${f(1, 6)}`], regr, `2 ${f(5, 6)} + 1 ${f(1, 4)} = 4 ${f(1, 12)}.`, 69),
      Q(`In 4 ${f(1, 8)} − 2 ${f(3, 4)}, why do you need to regroup?`, [`${f(1, 8)} is less than ${f(6, 8)}`, `The wholes are different`, `The denominators are equal`, `You don't need to regroup`], regr, `Trade 1 whole: 4 ${f(1, 8)} = 3 ${f(9, 8)}.`, 68),
      Q(`How many twenty-fourths equal 3 ${f(5, 8)}?`, [`3 ${f(15, 24)}`, `3 ${f(5, 24)}`, `3 ${f(8, 24)}`, `3 ${f(20, 24)}`], regr, `${f(5, 8)} = ${f(15, 24)}.`, 70),
      Q(`Pearl says 7 ${f(5, 8)} − 4 ${f(2, 3)} = 3 ${f(1, 24)}. What is correct?`, [`2 ${f(23, 24)}`, `3 ${f(1, 24)}`, `3 ${f(23, 24)}`, `2 ${f(1, 24)}`], regr, `${f(15, 24)} < ${f(16, 24)}, so regroup: 6 ${f(39, 24)} − 4 ${f(16, 24)} = 2 ${f(23, 24)}.`, 70)
    ]),

    "g5/9-9": L("9-9", "Solve Problems Involving Fractions and Mixed Numbers", "Fraction Word Problems", "5099", "pp. 71–74",
      { a: "#0984e3", b: "#74b9ff", soft: "#e8f3ff", ink: "#0b3a66" }, "🏃", "I can choose addition or subtraction to solve a word problem.", [
      Q(`Myra ran 2 ${f(2, 3)} miles on Monday. On Thursday she ran 1 ${f(5, 6)} miles farther. How far did she run on Thursday?`, [`4 ${f(1, 2)}`, `3 ${f(7, 9)}`, `3 ${f(1, 2)}`, `4 ${f(2, 3)}`], prob, `2 ${f(2, 3)} + 1 ${f(5, 6)} = 4 ${f(1, 2)}.`, 72),
      Q(`Yin spent 5 hours at the park, including 2 ${f(1, 4)} hours of soccer. How long on other activities?`, [`2 ${f(3, 4)}`, `3 ${f(1, 4)}`, `3 ${f(3, 4)}`, `3`], prob, `5 − 2 ${f(1, 4)} = 2 ${f(3, 4)}.`, 72),
      Q(`Myra ran 1 ${f(5, 6)} miles farther on Thursday than on Monday. Is the unknown a total or a difference?`, [`A total: add`, `A difference: subtract`, `Neither`, `A product: multiply`], prob, `Farther than Monday → Monday + extra.`, 72),
      Q(`What is 8 ${f(1, 4)} − 3 ${f(7, 10)}?`, [`4 ${f(11, 20)}`, `6`, `5 ${f(9, 20)}`, `5 ${f(11, 20)}`], prob, `8 ${f(1, 4)} − 3 ${f(7, 10)} = 4 ${f(11, 20)}.`, 72),
      Q(`What is 7 ${f(11, 12)} + 3 ${f(2, 3)}?`, [`11 ${f(7, 12)}`, `10 ${f(13, 15)}`, `10 ${f(7, 12)}`, `11 ${f(2, 3)}`], prob, `7 ${f(11, 12)} + 3 ${f(2, 3)} = 11 ${f(7, 12)}.`, 72),
      Q(`What is 10 ${f(5, 8)} − 3 ${f(3, 4)}?`, [`6 ${f(7, 8)}`, `7 ${f(1, 2)}`, `7 ${f(1, 8)}`, `7 ${f(7, 8)}`], prob, `10 ${f(5, 8)} − 3 ${f(3, 4)} = 6 ${f(7, 8)}.`, 72),
      Q(`What is 2 ${f(7, 8)} + 1 ${f(2, 3)}?`, [`4 ${f(13, 24)}`, `3 ${f(9, 11)}`, `3 ${f(13, 24)}`, `4 ${f(7, 12)}`], prob, `2 ${f(7, 8)} + 1 ${f(2, 3)} = 4 ${f(13, 24)}.`, 73),
      Q(`What is 4 ${f(3, 10)} − 2 ${f(3, 4)}?`, [`1 ${f(11, 20)}`, `2`, `2 ${f(9, 20)}`, `2 ${f(11, 20)}`], prob, `4 ${f(3, 10)} − 2 ${f(3, 4)} = 1 ${f(11, 20)}.`, 73),
      Q(`What is 1 ${f(1, 3)} − ${f(3, 5)}?`, [`${f(11, 15)}`, `2`, `1 ${f(4, 15)}`, `1 ${f(11, 15)}`], prob, `1 ${f(1, 3)} − ${f(3, 5)} = ${f(11, 15)}.`, 73),
      Q(`What is 6 ${f(2, 3)} − 2 ${f(5, 6)}?`, [`3 ${f(5, 6)}`, `5`, `4 ${f(1, 6)}`, `4 ${f(5, 6)}`], prob, `6 ${f(2, 3)} − 2 ${f(5, 6)} = 3 ${f(5, 6)}.`, 73),
      Q(`Poppy's bag holds 15 lb. It has 10 ${f(5, 8)} lb in it. How much more fits?`, [`4 ${f(3, 8)}`, `5 ${f(5, 8)}`, `5 ${f(3, 8)}`, `4 ${f(1, 2)}`], prob, `15 − 10 ${f(5, 8)} = 4 ${f(3, 8)}.`, 73),
      Q(`Rick was 54 ${f(5, 6)} in tall and grew 1 ${f(1, 4)} in. How tall is he now?`, [`56 ${f(1, 12)}`, `55 ${f(3, 5)}`, `55 ${f(1, 12)}`, `56 ${f(1, 6)}`], prob, `54 ${f(5, 6)} + 1 ${f(1, 4)} = 56 ${f(1, 12)}.`, 74),
      Q(`Andy walks 2 ${f(2, 3)} miles Saturday and 3 ${f(1, 2)} miles Sunday. What is his weekend total?`, [`6 ${f(1, 6)}`, `5 ${f(3, 5)}`, `5 ${f(1, 6)}`, `6 ${f(1, 3)}`], prob, `2 ${f(2, 3)} + 3 ${f(1, 2)} = 6 ${f(1, 6)}.`, 74),
      Q(`Myra ran 4 ${f(3, 5)} miles Tuesday and 1 ${f(1, 2)} miles less on Friday. How far did she run Friday?`, [`3 ${f(1, 10)}`, `3 ${f(2, 3)}`, `4 ${f(1, 10)}`, `3 ${f(1, 5)}`], prob, `4 ${f(3, 5)} − 1 ${f(1, 2)} = 3 ${f(1, 10)}.`, 74),
      Q(`Caleb lives 2 ${f(1, 4)} miles from a park and Andre lives 1 ${f(2, 3)} miles away. Who lives closer, and by how much?`, [`Andre, by ${f(7, 12)} mile`, `Caleb, by ${f(7, 12)} mile`, `Andre, by 1 ${f(7, 12)} miles`, `Caleb, by ${f(5, 12)} mile`], prob, `2 ${f(3, 12)} − 1 ${f(8, 12)} = ${f(7, 12)}.`, 74)
    ])
  });
})();
