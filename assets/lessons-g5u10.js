/* Grade 5 · Reveal Math · Unit 10: Multiply Fractions (Lessons 10-1 to 10-9)
   Questions follow the lesson PowerPoints (Student Edition Vol. 2, pp. 83–120). First choice is correct (shuffled on screen). */
(function () {
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) => ({ num, grade: 5, topic: 10, title, short, pin, pages, theme, icon, goal, questions });
  const fw = M("A fraction of a whole number", `Draw the wholes, split each into equal parts, shade the fraction of each and count the shaded parts. Group them into wholes.`, `3 × ${f(1, 2)}`, [`3 halves`, `1 ${f(1, 2)}`], "1½");
  const wf = M("Whole number × fraction", `Multiply the whole number by the numerator and keep the denominator. Then rename as a mixed number.`, `6 × ${f(2, 3)}`, [`${f(12, 3)}`, `4`], "4");
  const ff = M("A fraction of a fraction", `Shade one fraction one way and the other fraction the other way. The overlap is the product: count overlap parts out of all parts.`, `${f(2, 3)} × ${f(3, 4)}`, [`6 of 12 parts`, `${f(6, 12)} = ${f(1, 2)}`], "1/2");
  const fxf = M("Fraction × fraction", `Multiply the numerators, multiply the denominators, then simplify. A fraction less than 1 of something is less than it.`, `${f(1, 4)} × ${f(2, 3)}`, [`${f(2, 12)}`, `${f(1, 6)}`], "1/6");
  const area = M("Area with fractional sides", `Area = length × width. Partial tiles count as fractions of a square unit. Write the answer in square units.`, `${f(3, 4)} in × ${f(3, 4)} in`, [`${f(9, 16)}`, `square inch`], "9/16 in²");
  const amx = M("Area model for mixed numbers", `Split each mixed number into whole + fraction. The rectangle has 4 parts: multiply each pair and add all four areas.`, `2 ${f(1, 2)} × 3 ${f(1, 4)}`, [`6 + ${f(2, 4)} + ${f(3, 2)} + ${f(1, 8)}`, `8 ${f(1, 8)}`], "8 1/8");
  const mmx = M("Multiply mixed numbers", `Rename each mixed number as an improper fraction, multiply numerators and denominators, simplify, and compare with an estimate.`, `4 ${f(1, 2)} × 2 ${f(1, 3)}`, [`${f(9, 2)} × ${f(7, 3)} = ${f(63, 6)}`, `10 ${f(1, 2)}`], "10½");
  const scale = M("Multiplication as scaling", `Multiplying by a number <b>less than 1</b> makes it smaller, by <b>1</b> keeps it the same, by <b>more than 1</b> makes it larger.`, `6 × ${f(5, 8)}`, [`${f(5, 8)} < 1`, `less than 6`], "less");
  const fprob = M("Fraction of a quantity", `Find the whole at each step. "A fraction of" means multiply. Simplify and label the units.`, `${f(2, 3)} of $57`, [`57 ÷ 3 = 19`, `2 × 19 = 38`], "$38");
  Object.assign(window.LESSONS, {
    "g5/10-1": L("10-1", "Represent Multiplication of a Whole Number by a Fraction", "Model a Fraction of a Number", "5101", "pp. 83–86",
      { a: "#2f80ed", b: "#56ccf2", soft: "#eaf4fe", ink: "#123e75" }, "🎏", "I can model a fraction of a whole number.", [
      Q(`A banner is 5 feet long. Its width is ${f(3, 4)} of its length. How wide is it?`, [`3 ${f(3, 4)}`, `${f(3, 4)}`, `5 ${f(3, 4)}`, `4`], fw, `5 × ${f(3, 4)} = 3 ${f(3, 4)}.`, 84),
      Q(`Six rectangles each have ${f(2, 3)} shaded. How many whole rectangles does the shading cover?`, [`4`, `${f(2, 3)}`, `6 ${f(2, 3)}`, `5`], fw, `6 × ${f(2, 3)} = 4.`, 84),
      Q(`In a model for 6 × ${f(2, 3)}, what does the denominator 3 tell you?`, [`Each whole is split into 3 equal parts`, `There are 3 wholes`, `Shade 3 parts`, `The answer is 3`], fw, `The denominator names the size of each part.`, 84),
      Q(`What is 2 × ${f(5, 8)}?`, [`1 ${f(1, 4)}`, `${f(5, 8)}`, `2 ${f(5, 8)}`, `1 ${f(1, 2)}`], fw, `2 × ${f(5, 8)} = 1 ${f(1, 4)}.`, 84),
      Q(`What is 8 × ${f(5, 8)}?`, [`5`, `${f(5, 8)}`, `8 ${f(5, 8)}`, `6`], fw, `8 × ${f(5, 8)} = 5.`, 84),
      Q(`What is 9 × ${f(1, 6)}?`, [`1 ${f(1, 2)}`, `${f(1, 6)}`, `9 ${f(1, 6)}`, `2`], fw, `9 × ${f(1, 6)} = 1 ${f(1, 2)}.`, 84),
      Q(`What is 4 × ${f(3, 5)}?`, [`2 ${f(2, 5)}`, `${f(3, 5)}`, `4 ${f(3, 5)}`, `2 ${f(3, 5)}`], fw, `4 × ${f(3, 5)} = 2 ${f(2, 5)}.`, 85),
      Q(`What is 5 × ${f(5, 6)}?`, [`4 ${f(1, 6)}`, `${f(5, 6)}`, `5 ${f(5, 6)}`, `4 ${f(1, 3)}`], fw, `5 × ${f(5, 6)} = 4 ${f(1, 6)}.`, 85),
      Q(`What is 7 × ${f(11, 12)}?`, [`6 ${f(5, 12)}`, `${f(11, 12)}`, `7 ${f(11, 12)}`, `6 ${f(1, 2)}`], fw, `7 × ${f(11, 12)} = 6 ${f(5, 12)}.`, 85),
      Q(`What is 8 × ${f(1, 5)}?`, [`1 ${f(3, 5)}`, `${f(1, 5)}`, `8 ${f(1, 5)}`, `1 ${f(4, 5)}`], fw, `8 × ${f(1, 5)} = 1 ${f(3, 5)}.`, 85),
      Q(`Deena has a 9 cm bracelet. White beads cover ${f(7, 10)} of it. How long is the white part?`, [`6 ${f(3, 10)}`, `${f(7, 10)}`, `9 ${f(7, 10)}`, `6 ${f(2, 5)}`], fw, `9 × ${f(7, 10)} = 6 ${f(3, 10)}.`, 85),
      Q(`George bakes 6 loaves. Each needs ${f(3, 4)} cup of zucchini. How much in all?`, [`4 ${f(1, 2)}`, `${f(3, 4)}`, `6 ${f(3, 4)}`, `5`], fw, `6 × ${f(3, 4)} = 4 ${f(1, 2)}.`, 86),
      Q(`The Johnsons eat ${f(7, 8)} of each of 6 pizzas. How much pizza do they eat?`, [`5 ${f(1, 4)}`, `${f(7, 8)}`, `6 ${f(7, 8)}`, `5 ${f(1, 2)}`], fw, `6 × ${f(7, 8)} = 5 ${f(1, 4)}.`, 86),
      Q(`Julio takes ${f(2, 3)} of 12 markers and Rafael takes ${f(1, 4)} of the 12. How many does each take?`, [`Julio 8, Rafael 3`, `Julio 6, Rafael 4`, `Julio 4, Rafael 3`, `Julio 8, Rafael 4`], fw, `12 ÷ 3 × 2 = 8 and 12 ÷ 4 = 3.`, 86),
      Q(`Louise says ${f(4, 5)} × 6 = ${f(24, 30)}. What do six groups of four fifths show?`, [`${f(24, 5)} = 4 ${f(4, 5)}`, `${f(24, 30)}`, `${f(4, 5)}`, `24`], fw, `6 × 4 fifths = 24 fifths, not thirtieths.`, 86)
    ]),

    "g5/10-2": L("10-2", "Multiply a Whole Number by a Fraction", "Whole Number \u00d7 Fraction", "5102", "pp. 87–90",
      { a: "#ff7a45", b: "#ffc53d", soft: "#fff4e6", ink: "#7a2e0e" }, "🥧", "I can multiply a whole number by a fraction.", [
      Q(`Judges ate ${f(2, 3)} of each of six pies. How many pies did they eat altogether?`, [`4`, `${f(2, 3)}`, `6 ${f(2, 3)}`, `5`], wf, `6 × ${f(2, 3)} = 4.`, 88),
      Q(`A swimmer swims ${f(5, 8)} mile every day for 7 days. How far does she swim?`, [`4 ${f(3, 8)}`, `${f(5, 8)}`, `7 ${f(5, 8)}`, `4 ${f(1, 2)}`], wf, `7 × ${f(5, 8)} = 4 ${f(3, 8)}.`, 88),
      Q(`What is 8 × ${f(2, 3)}?`, [`5 ${f(1, 3)}`, `${f(2, 3)}`, `8 ${f(2, 3)}`, `5 ${f(2, 3)}`], wf, `8 × ${f(2, 3)} = 5 ${f(1, 3)}.`, 88),
      Q(`What is 7 × ${f(7, 12)}?`, [`4 ${f(1, 12)}`, `${f(7, 12)}`, `7 ${f(7, 12)}`, `4 ${f(1, 6)}`], wf, `7 × ${f(7, 12)} = 4 ${f(1, 12)}.`, 88),
      Q(`What is 7 × ${f(4, 5)}?`, [`5 ${f(3, 5)}`, `${f(4, 5)}`, `7 ${f(4, 5)}`, `5 ${f(4, 5)}`], wf, `7 × ${f(4, 5)} = 5 ${f(3, 5)}.`, 88),
      Q(`What is 6 × ${f(5, 8)}?`, [`3 ${f(3, 4)}`, `${f(5, 8)}`, `6 ${f(5, 8)}`, `4`], wf, `6 × ${f(5, 8)} = 3 ${f(3, 4)}.`, 88),
      Q(`What is ${f(3, 4)} × 6?`, [`4 ${f(1, 2)}`, `${f(3, 4)}`, `6 ${f(3, 4)}`, `5`], wf, `${f(3, 4)} × 6 = 4 ${f(1, 2)}.`, 89),
      Q(`What is ${f(5, 8)} × 9?`, [`5 ${f(5, 8)}`, `${f(5, 8)}`, `9 ${f(5, 8)}`, `5 ${f(3, 4)}`], wf, `${f(5, 8)} × 9 = 5 ${f(5, 8)}.`, 89),
      Q(`What is ${f(4, 9)} × 5?`, [`2 ${f(2, 9)}`, `${f(4, 9)}`, `5 ${f(4, 9)}`, `2 ${f(1, 3)}`], wf, `${f(4, 9)} × 5 = 2 ${f(2, 9)}.`, 89),
      Q(`What is 9 × ${f(2, 5)}?`, [`3 ${f(3, 5)}`, `${f(2, 5)}`, `9 ${f(2, 5)}`, `3 ${f(4, 5)}`], wf, `9 × ${f(2, 5)} = 3 ${f(3, 5)}.`, 89),
      Q(`A pack has 18 bottles. Each holds ${f(2, 12)} gallon. How much water is in the pack?`, [`3`, `${f(1, 6)}`, `18 ${f(1, 6)}`, `4`], wf, `18 × ${f(2, 12)} = 3.`, 89),
      Q(`A male seal weighs 3 tons. A female weighs ${f(3, 4)} as much. How much does she weigh?`, [`2 ${f(1, 4)}`, `${f(3, 4)}`, `3 ${f(3, 4)}`, `2 ${f(1, 2)}`], wf, `3 × ${f(3, 4)} = 2 ${f(1, 4)}.`, 90),
      Q(`Timora spends ${f(4, 5)} of a 7-hour school day in class. How long is that?`, [`5 ${f(3, 5)}`, `${f(4, 5)}`, `7 ${f(4, 5)}`, `5 ${f(4, 5)}`], wf, `7 × ${f(4, 5)} = 5 ${f(3, 5)}.`, 90),
      Q(`How do you know 7 × ${f(5, 8)} is less than 7?`, [`${f(5, 8)} is less than 1`, `7 is odd`, `You must multiply first`, `It is greater than 7`], wf, `Each day is less than a whole mile.`, 88),
      Q(`Which number tells the size of each fractional part?`, [`The denominator`, `The numerator`, `The whole number`, `The product`], wf, `In ${f(5, 8)}, eighths are the parts.`, 87)
    ]),

    "g5/10-3": L("10-3", "Represent Multiplication of a Fraction by a Fraction", "Fraction of a Fraction", "5103", "pp. 93–96",
      { a: "#00b894", b: "#55efc4", soft: "#e6fbf5", ink: "#0b5b47" }, "🌻", "I can use an area model to show a fraction of a fraction.", [
      Q(`Flowers cover ${f(2, 3)} of a garden. Sunflowers cover ${f(3, 4)} of the flower area. What fraction of the garden has sunflowers?`, [`${f(1, 2)}`, `${f(5, 7)}`, `1 ${f(5, 12)}`, `1`], ff, `${f(3, 4)} × ${f(2, 3)} = ${f(1, 2)}.`, 94),
      Q(`A strip has 12 equal parts. What fraction of the strip is ${f(1, 3)} of ${f(3, 4)} of it?`, [`${f(1, 4)}`, `${f(4, 7)}`, `1 ${f(1, 12)}`, `${f(1, 2)}`], ff, `${f(1, 3)} × ${f(3, 4)} = ${f(1, 4)}.`, 94),
      Q(`In an area model of a fraction times a fraction, what does the overlap show?`, [`The product`, `The sum`, `The first fraction only`, `The whole`], ff, `Overlapping parts are the fraction of a fraction.`, 93),
      Q(`What is ${f(5, 6)} × ${f(1, 5)}?`, [`${f(1, 6)}`, `${f(6, 11)}`, `1 ${f(1, 30)}`, `${f(1, 3)}`], ff, `${f(5, 6)} × ${f(1, 5)} = ${f(1, 6)}.`, 94),
      Q(`What is ${f(9, 10)} × ${f(2, 3)}?`, [`${f(3, 5)}`, `${f(11, 13)}`, `1 ${f(17, 30)}`, `${f(4, 5)}`], ff, `${f(9, 10)} × ${f(2, 3)} = ${f(3, 5)}.`, 94),
      Q(`What is ${f(3, 4)} × ${f(1, 5)}?`, [`${f(3, 20)}`, `${f(4, 9)}`, `${f(19, 20)}`, `${f(1, 5)}`], ff, `${f(3, 4)} × ${f(1, 5)} = ${f(3, 20)}.`, 94),
      Q(`What is ${f(3, 8)} × ${f(3, 4)}?`, [`${f(9, 32)}`, `${f(1, 2)}`, `1 ${f(1, 8)}`, `${f(5, 16)}`], ff, `${f(3, 8)} × ${f(3, 4)} = ${f(9, 32)}.`, 94),
      Q(`What is ${f(5, 6)} × ${f(3, 5)}?`, [`${f(1, 2)}`, `${f(8, 11)}`, `1 ${f(13, 30)}`, `1`], ff, `${f(5, 6)} × ${f(3, 5)} = ${f(1, 2)}.`, 95),
      Q(`What is ${f(4, 5)} × ${f(5, 6)}?`, [`${f(2, 3)}`, `${f(9, 11)}`, `1 ${f(19, 30)}`, `1`], ff, `${f(4, 5)} × ${f(5, 6)} = ${f(2, 3)}.`, 95),
      Q(`What is ${f(1, 6)} × ${f(1, 3)}?`, [`${f(1, 18)}`, `${f(2, 9)}`, `${f(1, 2)}`, `${f(1, 9)}`], ff, `${f(1, 6)} × ${f(1, 3)} = ${f(1, 18)}.`, 95),
      Q(`What is ${f(2, 5)} × ${f(5, 8)}?`, [`${f(1, 4)}`, `${f(7, 13)}`, `1 ${f(1, 40)}`, `${f(1, 2)}`], ff, `${f(2, 5)} × ${f(5, 8)} = ${f(1, 4)}.`, 95),
      Q(`Matías uses ${f(2, 3)} of a garden for vegetables. Potatoes fill ${f(3, 8)} of that area. What fraction of the garden grows potatoes?`, [`${f(1, 4)}`, `${f(5, 11)}`, `1 ${f(1, 24)}`, `${f(1, 2)}`], ff, `${f(3, 8)} × ${f(2, 3)} = ${f(1, 4)}.`, 95),
      Q(`Hazel runs ${f(2, 5)} of a ${f(5, 8)}-mile route. How far does she run?`, [`${f(1, 4)}`, `${f(7, 13)}`, `1 ${f(1, 40)}`, `${f(1, 2)}`], ff, `${f(2, 5)} × ${f(5, 8)} = ${f(1, 4)}.`, 96),
      Q(`A recipe uses ${f(1, 2)} teaspoon of baking soda. How much does ${f(3, 4)} of the recipe need?`, [`${f(3, 8)}`, `${f(2, 3)}`, `1 ${f(1, 4)}`, `${f(1, 2)}`], ff, `${f(3, 4)} × ${f(1, 2)} = ${f(3, 8)}.`, 96),
      Q(`A garden model has 12 equal squares. Flowers cover 8; sunflowers cover 6 of those. What fraction of the garden grows sunflowers?`, [`${f(1, 2)}`, `${f(3, 4)}`, `${f(2, 3)}`, `${f(6, 8)}`], ff, `6 of 12 squares = ${f(1, 2)}.`, 96)
    ]),

    "g5/10-4": L("10-4", "Multiply a Fraction by a Fraction", "Fraction \u00d7 Fraction", "5104", "pp. 97–100",
      { a: "#7c5cff", b: "#b39dff", soft: "#f1ecff", ink: "#3b2a8a" }, "🍞", "I can multiply two fractions and simplify the product.", [
      Q(`Sol gets ${f(2, 3)} of a slice of toast and eats ${f(1, 4)} of that piece. How much of the slice does he eat?`, [`${f(1, 6)}`, `${f(3, 7)}`, `${f(11, 12)}`, `${f(1, 3)}`], fxf, `${f(1, 4)} × ${f(2, 3)} = ${f(1, 6)}.`, 98),
      Q(`Ewan colours ${f(5, 6)} of a sheet. He uses purple on ${f(1, 4)} of the coloured area. What fraction of the sheet is purple?`, [`${f(5, 24)}`, `${f(3, 5)}`, `1 ${f(1, 12)}`, `${f(1, 4)}`], fxf, `${f(1, 4)} × ${f(5, 6)} = ${f(5, 24)}.`, 98),
      Q(`What is ${f(1, 5)} × ${f(3, 8)}?`, [`${f(3, 40)}`, `${f(4, 13)}`, `${f(23, 40)}`, `${f(1, 10)}`], fxf, `${f(1, 5)} × ${f(3, 8)} = ${f(3, 40)}.`, 98),
      Q(`What is ${f(3, 4)} × ${f(7, 10)}?`, [`${f(21, 40)}`, `${f(5, 7)}`, `1 ${f(9, 20)}`, `${f(11, 20)}`], fxf, `${f(3, 4)} × ${f(7, 10)} = ${f(21, 40)}.`, 98),
      Q(`What is ${f(3, 4)} × ${f(4, 5)}?`, [`${f(3, 5)}`, `${f(7, 9)}`, `1 ${f(11, 20)}`, `${f(4, 5)}`], fxf, `${f(3, 4)} × ${f(4, 5)} = ${f(3, 5)}.`, 98),
      Q(`What is ${f(5, 12)} × ${f(2, 3)}?`, [`${f(5, 18)}`, `${f(7, 15)}`, `1 ${f(1, 12)}`, `${f(1, 3)}`], fxf, `${f(5, 12)} × ${f(2, 3)} = ${f(5, 18)}.`, 98),
      Q(`What is ${f(2, 3)} × ${f(7, 8)}?`, [`${f(7, 12)}`, `${f(9, 11)}`, `1 ${f(13, 24)}`, `${f(2, 3)}`], fxf, `${f(2, 3)} × ${f(7, 8)} = ${f(7, 12)}.`, 99),
      Q(`What is ${f(2, 3)} × ${f(4, 9)}?`, [`${f(8, 27)}`, `${f(1, 2)}`, `1 ${f(1, 9)}`, `${f(1, 3)}`], fxf, `${f(2, 3)} × ${f(4, 9)} = ${f(8, 27)}.`, 99),
      Q(`What is ${f(3, 7)} × ${f(4, 5)}?`, [`${f(12, 35)}`, `${f(7, 12)}`, `1 ${f(8, 35)}`, `${f(13, 35)}`], fxf, `${f(3, 7)} × ${f(4, 5)} = ${f(12, 35)}.`, 99),
      Q(`What is ${f(4, 5)} × ${f(1, 8)}?`, [`${f(1, 10)}`, `${f(5, 13)}`, `${f(37, 40)}`, `${f(1, 5)}`], fxf, `${f(4, 5)} × ${f(1, 8)} = ${f(1, 10)}.`, 99),
      Q(`Aisha uses ${f(3, 4)} bag of oranges on Sunday. On Monday she uses ${f(4, 5)} as much. How much on Monday?`, [`${f(3, 5)}`, `${f(7, 9)}`, `1 ${f(11, 20)}`, `${f(4, 5)}`], fxf, `${f(4, 5)} × ${f(3, 4)} = ${f(3, 5)}.`, 99),
      Q(`Friends eat ${f(4, 5)} of the ${f(2, 3)} bag of snacks Cristina shares. How much do they eat?`, [`${f(8, 15)}`, `${f(3, 4)}`, `1 ${f(7, 15)}`, `${f(3, 5)}`], fxf, `${f(4, 5)} × ${f(2, 3)} = ${f(8, 15)}.`, 100),
      Q(`Which unit fraction times ${f(1, 3)} equals ${f(1, 24)}?`, [`${f(1, 8)}`, `${f(1, 21)}`, `${f(1, 6)}`, `${f(1, 27)}`], fxf, `3 × 8 = 24.`, 100),
      Q(`Why is ${f(1, 4)} × ${f(5, 6)} less than ${f(5, 6)}?`, [`You take only a part (${f(1, 4)}) of ${f(5, 6)}`, `Multiplying always makes numbers smaller`, `Because 1 is less than 5`, `It is not less`], fxf, `A fraction less than 1 of an amount is less than the amount.`, 98),
      Q(`Joelle thinks ${f(7, 8)} × ${f(3, 10)} is greater than ${f(3, 8)} × ${f(7, 10)}. Is she correct?`, [`No: both equal ${f(21, 80)}`, `Yes`, `No: the second is greater`, `No: both equal ${f(10, 18)}`], fxf, `Same numerators and same denominators multiplied.`, 100)
    ]),

    "g5/10-5": L("10-5", "Determine the Area of Rectangles with Fractional Side Lengths", "Area with Fractional Sides", "5105", "pp. 101–104",
      { a: "#ff5a5f", b: "#ff9a9e", soft: "#ffeef0", ink: "#7a1d24" }, "📐", "I can find area when a side length includes a fraction.", [
      Q(`A rectangle measures 4 units by 5 ${f(1, 2)} units. What is its area in square units?`, [`22`, `5 ${f(1, 2)}`, `9 ${f(1, 2)}`, `23`], area, `4 × 5 ${f(1, 2)} = 22.`, 102),
      Q(`A square measures ${f(3, 4)} inch on each side. What is its area in square inches?`, [`${f(9, 16)}`, `${f(3, 4)}`, `1 ${f(1, 2)}`, `${f(5, 8)}`], area, `${f(3, 4)} × ${f(3, 4)} = ${f(9, 16)}.`, 102),
      Q(`What is 4 ${f(1, 2)} × 7 ${f(1, 5)}?`, [`32 ${f(2, 5)}`, `28 ${f(1, 10)}`, `11 ${f(7, 10)}`, `32 ${f(3, 5)}`], area, `4 ${f(1, 2)} × 7 ${f(1, 5)} = 32 ${f(2, 5)}.`, 102),
      Q(`What is 3 ${f(1, 2)} × 3 ${f(2, 3)}?`, [`12 ${f(5, 6)}`, `9 ${f(1, 3)}`, `7 ${f(1, 6)}`, `13`], area, `3 ${f(1, 2)} × 3 ${f(2, 3)} = 12 ${f(5, 6)}.`, 102),
      Q(`What is 1 ${f(5, 6)} × ${f(1, 3)}?`, [`${f(11, 18)}`, `${f(5, 18)}`, `2 ${f(1, 6)}`, `${f(2, 3)}`], area, `1 ${f(5, 6)} × ${f(1, 3)} = ${f(11, 18)}.`, 102),
      Q(`What is ${f(2, 3)} × ${f(3, 5)}?`, [`${f(2, 5)}`, `${f(5, 8)}`, `1 ${f(4, 15)}`, `${f(3, 5)}`], area, `${f(2, 3)} × ${f(3, 5)} = ${f(2, 5)}.`, 103),
      Q(`What is 2 ${f(1, 3)} × 2?`, [`4 ${f(2, 3)}`, `2 ${f(1, 3)}`, `4 ${f(1, 3)}`, `5`], area, `2 ${f(1, 3)} × 2 = 4 ${f(2, 3)}.`, 103),
      Q(`What is 1 ${f(1, 4)} × 3?`, [`3 ${f(3, 4)}`, `1 ${f(1, 4)}`, `4 ${f(1, 4)}`, `4`], area, `1 ${f(1, 4)} × 3 = 3 ${f(3, 4)}.`, 103),
      Q(`What is 1 ${f(3, 4)} × 1 ${f(1, 4)}?`, [`2 ${f(3, 16)}`, `1 ${f(3, 16)}`, `3`, `2 ${f(1, 4)}`], area, `1 ${f(3, 4)} × 1 ${f(1, 4)} = 2 ${f(3, 16)}.`, 103),
      Q(`A table is 1 ${f(3, 4)} ft long and 2 ft wide. What is its area in square feet?`, [`3 ${f(1, 2)}`, `1 ${f(3, 4)}`, `3 ${f(3, 4)}`, `4`], area, `1 ${f(3, 4)} × 2 = 3 ${f(1, 2)}.`, 103),
      Q(`A geologist surveys land ${f(3, 4)} mile wide and ${f(7, 8)} mile long. What is its area in square miles?`, [`${f(21, 32)}`, `${f(5, 6)}`, `1 ${f(5, 8)}`, `${f(11, 16)}`], area, `${f(3, 4)} × ${f(7, 8)} = ${f(21, 32)}.`, 103),
      Q(`A field measures ${f(4, 5)} mile by ${f(9, 10)} mile. Find its area in square miles.`, [`${f(18, 25)}`, `${f(13, 15)}`, `1 ${f(7, 10)}`, `${f(19, 25)}`], area, `${f(4, 5)} × ${f(9, 10)} = ${f(18, 25)}.`, 104),
      Q(`A square covers ${f(16, 25)} square inch. What is its side length?`, [`${f(4, 5)} inch`, `${f(8, 25)} inch`, `${f(16, 5)} inches`, `${f(4, 25)} inch`], area, `${f(4, 5)} × ${f(4, 5)} = ${f(16, 25)}.`, 104),
      Q(`How many quarter-square-unit tiles fill 3 square units?`, [`12`, `3`, `7`, `4`], area, `4 quarters in each square unit: 3 × 4 = 12.`, 104),
      Q(`For 4 by 5 ${f(1, 2)}, a student counts 20 whole tiles and 4 half tiles and says the area is 24. What is correct?`, [`22 square units`, `24 square units`, `20 square units`, `26 square units`], area, `4 half tiles make 2 whole tiles: 20 + 2 = 22.`, 104)
    ]),

    "g5/10-6": L("10-6", "Represent Multiplication of Mixed Numbers", "Area Model: Mixed Numbers", "5106", "pp. 105–108",
      { a: "#ff9f1c", b: "#ffd166", soft: "#fff6e0", ink: "#7a4a00" }, "🟦", "I can use an area model to multiply mixed numbers.", [
      Q(`What is 6 ${f(2, 3)} × 4 ${f(1, 4)}?`, [`28 ${f(1, 3)}`, `24 ${f(1, 6)}`, `10 ${f(11, 12)}`, `28 ${f(2, 3)}`], amx, `6 ${f(2, 3)} × 4 ${f(1, 4)} = 28 ${f(1, 3)}.`, 106),
      Q(`An area model for 6 ${f(2, 3)} × 4 ${f(1, 4)} has how many partial products?`, [`4`, `2`, `3`, `6`], amx, `Each factor splits into 2 parts: 2 × 2 = 4 areas.`, 106),
      Q(`What is 3 ${f(2, 5)} × 3 ${f(2, 3)}?`, [`12 ${f(7, 15)}`, `9 ${f(4, 15)}`, `7 ${f(1, 15)}`, `12 ${f(8, 15)}`], amx, `3 ${f(2, 5)} × 3 ${f(2, 3)} = 12 ${f(7, 15)}.`, 106),
      Q(`What is 1 ${f(1, 4)} × 7 ${f(5, 6)}?`, [`9 ${f(19, 24)}`, `7 ${f(5, 24)}`, `9 ${f(1, 12)}`, `9 ${f(5, 6)}`], amx, `1 ${f(1, 4)} × 7 ${f(5, 6)} = 9 ${f(19, 24)}.`, 106),
      Q(`What is 2 ${f(2, 5)} × 5 ${f(1, 2)}?`, [`13 ${f(1, 5)}`, `10 ${f(1, 5)}`, `7 ${f(9, 10)}`, `13 ${f(2, 5)}`], amx, `2 ${f(2, 5)} × 5 ${f(1, 2)} = 13 ${f(1, 5)}.`, 106),
      Q(`What is 4 ${f(1, 2)} × 2 ${f(2, 3)}?`, [`12`, `8 ${f(1, 3)}`, `7 ${f(1, 6)}`, `13`], amx, `4 ${f(1, 2)} × 2 ${f(2, 3)} = 12.`, 106),
      Q(`What is 1 ${f(1, 3)} × 1 ${f(1, 2)}?`, [`2`, `1 ${f(1, 6)}`, `2 ${f(5, 6)}`, `3`], amx, `1 ${f(1, 3)} × 1 ${f(1, 2)} = 2.`, 107),
      Q(`What is 1 ${f(1, 4)} × 1 ${f(1, 5)}?`, [`1 ${f(1, 2)}`, `1 ${f(1, 20)}`, `2 ${f(9, 20)}`, `2`], amx, `1 ${f(1, 4)} × 1 ${f(1, 5)} = 1 ${f(1, 2)}.`, 107),
      Q(`What is ${f(3, 5)} × 4 ${f(1, 2)}?`, [`2 ${f(7, 10)}`, `${f(3, 10)}`, `5 ${f(1, 10)}`, `2 ${f(4, 5)}`], amx, `${f(3, 5)} × 4 ${f(1, 2)} = 2 ${f(7, 10)}.`, 107),
      Q(`What is 3 ${f(1, 3)} × 1 ${f(1, 2)}?`, [`5`, `3 ${f(1, 6)}`, `4 ${f(5, 6)}`, `6`], amx, `3 ${f(1, 3)} × 1 ${f(1, 2)} = 5.`, 107),
      Q(`What is 2 ${f(1, 4)} × 2 ${f(2, 3)}?`, [`6`, `4 ${f(1, 6)}`, `4 ${f(11, 12)}`, `7`], amx, `2 ${f(1, 4)} × 2 ${f(2, 3)} = 6.`, 107),
      Q(`Aiden cooks 3 ${f(2, 3)} boxes of pasta. The team eats ${f(1, 3)} of it. How many boxes does the team eat?`, [`1 ${f(2, 9)}`, `${f(2, 9)}`, `4`, `1 ${f(1, 3)}`], amx, `3 ${f(2, 3)} × ${f(1, 3)} = 1 ${f(2, 9)}.`, 107),
      Q(`Saffron needs 2 ${f(1, 2)} times as much flour as sugar. She uses 3 ${f(1, 4)} cups of sugar. How much flour?`, [`8 ${f(1, 8)}`, `6 ${f(1, 8)}`, `5 ${f(3, 4)}`, `8 ${f(1, 4)}`], amx, `2 ${f(1, 2)} × 3 ${f(1, 4)} = 8 ${f(1, 8)}.`, 107),
      Q(`For 2 ${f(1, 2)} × 3 ${f(1, 4)}, what is the area of the small corner where the fractions meet?`, [`${f(1, 8)} square unit`, `${f(3, 4)} square unit`, `${f(1, 2)} square unit`, `${f(3, 8)} square unit`], amx, `${f(1, 2)} × ${f(1, 4)} = ${f(1, 8)}.`, 108),
      Q(`A student finds 2 ${f(1, 2)} × 3 ${f(1, 2)} by multiplying only 2 × 3 and ${f(1, 2)} × ${f(1, 2)}. What is missing?`, [`The two middle parts: 2 × ${f(1, 2)} and ${f(1, 2)} × 3`, `Nothing`, `Adding the wholes`, `Multiplying by 2`], amx, `All four partial products must be added.`, 108)
    ]),

    "g5/10-7": L("10-7", "Multiply Mixed Numbers", "Multiply Mixed Numbers", "5107", "pp. 109–112",
      { a: "#14b8a6", b: "#5eead4", soft: "#e6fffb", ink: "#0f4f49" }, "🧮", "I can rewrite mixed numbers as fractions to multiply.", [
      Q(`Taye moves 4 ${f(3, 5)} wheelbarrows of soil. Rosa moves 2 ${f(1, 3)} times as much. How much does she move?`, [`10 ${f(11, 15)}`, `8 ${f(1, 5)}`, `6 ${f(14, 15)}`, `10 ${f(4, 5)}`], mmx, `4 ${f(3, 5)} × 2 ${f(1, 3)} = 10 ${f(11, 15)}.`, 110),
      Q(`Ava is 4 ${f(1, 2)} years old. Ethan is 2 ${f(1, 3)} times her age. How old is Ethan?`, [`10 ${f(1, 2)}`, `8 ${f(1, 6)}`, `6 ${f(5, 6)}`, `11`], mmx, `4 ${f(1, 2)} × 2 ${f(1, 3)} = 10 ${f(1, 2)}.`, 110),
      Q(`What is 1 ${f(3, 5)} × 7 ${f(1, 5)}?`, [`11 ${f(13, 25)}`, `7 ${f(3, 25)}`, `8 ${f(4, 5)}`, `11 ${f(14, 25)}`], mmx, `1 ${f(3, 5)} × 7 ${f(1, 5)} = 11 ${f(13, 25)}.`, 110),
      Q(`What is 7 ${f(3, 5)} × 4 ${f(1, 4)}?`, [`32 ${f(3, 10)}`, `28 ${f(3, 20)}`, `11 ${f(17, 20)}`, `32 ${f(2, 5)}`], mmx, `7 ${f(3, 5)} × 4 ${f(1, 4)} = 32 ${f(3, 10)}.`, 110),
      Q(`What is 6 ${f(2, 3)} × 2 ${f(3, 10)}?`, [`15 ${f(1, 3)}`, `12 ${f(1, 5)}`, `8 ${f(29, 30)}`, `15 ${f(2, 3)}`], mmx, `6 ${f(2, 3)} × 2 ${f(3, 10)} = 15 ${f(1, 3)}.`, 110),
      Q(`What is 2 ${f(3, 5)} × 1 ${f(1, 3)}?`, [`3 ${f(7, 15)}`, `2 ${f(1, 5)}`, `3 ${f(14, 15)}`, `3 ${f(8, 15)}`], mmx, `2 ${f(3, 5)} × 1 ${f(1, 3)} = 3 ${f(7, 15)}.`, 111),
      Q(`What is 1 ${f(3, 4)} × 3 ${f(1, 3)}?`, [`5 ${f(5, 6)}`, `3 ${f(1, 4)}`, `5 ${f(1, 12)}`, `6`], mmx, `1 ${f(3, 4)} × 3 ${f(1, 3)} = 5 ${f(5, 6)}.`, 111),
      Q(`What is 3 ${f(3, 4)} × 2 ${f(1, 2)}?`, [`9 ${f(3, 8)}`, `6 ${f(3, 8)}`, `6 ${f(1, 4)}`, `9 ${f(1, 2)}`], mmx, `3 ${f(3, 4)} × 2 ${f(1, 2)} = 9 ${f(3, 8)}.`, 111),
      Q(`What is 2 ${f(1, 4)} × 3 ${f(3, 5)}?`, [`8 ${f(1, 10)}`, `6 ${f(3, 20)}`, `5 ${f(17, 20)}`, `8 ${f(1, 5)}`], mmx, `2 ${f(1, 4)} × 3 ${f(3, 5)} = 8 ${f(1, 10)}.`, 111),
      Q(`What is 4 ${f(1, 4)} × ${f(5, 6)}?`, [`3 ${f(13, 24)}`, `${f(5, 24)}`, `5 ${f(1, 12)}`, `3 ${f(7, 12)}`], mmx, `4 ${f(1, 4)} × ${f(5, 6)} = 3 ${f(13, 24)}.`, 111),
      Q(`Natalie's backpack weighs 6 ${f(2, 3)} lb. Her brother's weighs 2 ${f(1, 4)} times as much. How much does it weigh?`, [`15`, `12 ${f(1, 6)}`, `8 ${f(11, 12)}`, `16`], mmx, `6 ${f(2, 3)} × 2 ${f(1, 4)} = 15.`, 111),
      Q(`Michelle's street is 1 ${f(1, 2)} miles long. Lucas's is 1 ${f(2, 5)} times as long. How long is it?`, [`2 ${f(1, 10)}`, `1 ${f(1, 5)}`, `2 ${f(9, 10)}`, `2 ${f(1, 5)}`], mmx, `1 ${f(1, 2)} × 1 ${f(2, 5)} = 2 ${f(1, 10)}.`, 112),
      Q(`A rectangle is 1 ${f(1, 3)} yd by 5 ${f(1, 4)} yd. What is its area in square yards?`, [`7`, `5 ${f(1, 12)}`, `6 ${f(7, 12)}`, `8`], mmx, `1 ${f(1, 3)} × 5 ${f(1, 4)} = 7.`, 112),
      Q(`Write 5 ${f(1, 2)} as a fraction with denominator 2.`, [`${f(11, 2)}`, `${f(6, 2)}`, `${f(10, 2)}`, `${f(7, 2)}`], mmx, `5 = ${f(10, 2)}, plus ${f(1, 2)}.`, 112),
      Q(`Bernardo writes 5 ${f(1, 2)} × ${f(2, 3)} = 5 ${f(2, 6)}. How can you tell it is too large?`, [`Multiplying by ${f(2, 3)} must give less than 5 ${f(1, 2)}`, `It is correct`, `The answer must be a whole number`, `It must be greater than 5 ${f(1, 2)}`], mmx, `The product is ${f(11, 3)} = 3 ${f(2, 3)}.`, 112)
    ]),

    "g5/10-8": L("10-8", "Multiplication as Scaling", "Multiplication as Scaling", "5108", "pp. 113–116",
      { a: "#e84393", b: "#fd79a8", soft: "#ffeaf4", ink: "#6d1240" }, "🔍", "I can compare a product with a factor without multiplying.", [
      Q(`Simon walked ${f(2, 3)} as far as Miguel. Ming walked 1 ${f(1, 2)} times as far as Miguel. Who walked the farthest?`, [`Ming`, `Simon`, `Miguel`, `They walked the same`], scale, `1 ${f(1, 2)} > 1 > ${f(2, 3)}.`, 114),
      Q(`A tutor sees 2 ${f(3, 4)} times as many students on Wednesday as on Monday. Which day has more students?`, [`Wednesday`, `Monday`, `The same`, `You need Monday's number`], scale, `2 ${f(3, 4)} is greater than 1.`, 114),
      Q(`Without multiplying, compare 5 × 1 ${f(9, 10)} with 5.`, [`Greater than 5`, `Less than 5`, `Equal to 5`], scale, `The other factor 1 ${f(9, 10)} is greater than 1.`, 114),
      Q(`Without multiplying, compare 9 × 1 with 9.`, [`Equal to 9`, `Greater than 9`, `Less than 9`], scale, `The other factor 1 is equal to 1.`, 114),
      Q(`Without multiplying, compare 6 × ${f(5, 8)} with 6.`, [`Less than 6`, `Greater than 6`, `Equal to 6`], scale, `The other factor ${f(5, 8)} is less than 1.`, 114),
      Q(`Without multiplying, compare 3 × ${f(4, 5)} with 3.`, [`Less than 3`, `Greater than 3`, `Equal to 3`], scale, `The other factor ${f(4, 5)} is less than 1.`, 114),
      Q(`Without multiplying, compare 42 × ${f(1, 2)} with 42.`, [`Less than 42`, `Greater than 42`, `Equal to 42`], scale, `The other factor ${f(1, 2)} is less than 1.`, 115),
      Q(`Without multiplying, compare 35 × 2 with 35.`, [`Greater than 35`, `Less than 35`, `Equal to 35`], scale, `The other factor 2 is greater than 1.`, 115),
      Q(`Without multiplying, compare 26 × ${f(3, 2)} with 26.`, [`Greater than 26`, `Less than 26`, `Equal to 26`], scale, `The other factor ${f(3, 2)} is greater than 1.`, 115),
      Q(`Without multiplying, compare 8 × 1 ${f(5, 8)} with 8.`, [`Greater than 8`, `Less than 8`, `Equal to 8`], scale, `The other factor 1 ${f(5, 8)} is greater than 1.`, 114),
      Q(`Jamie is ${f(4, 5)} as tall as Harriet. Jenny is 1 ${f(2, 5)} times as tall as Harriet. Who is tallest?`, [`Jenny`, `Jamie`, `Harriet`, `All the same`], scale, `1 ${f(2, 5)} > 1.`, 115),
      Q(`Daisy weighs ${f(1, 3)} as much as Max. Charlie weighs ${f(3, 8)} as much as Daisy. Who is lightest?`, [`Charlie`, `Daisy`, `Max`, `They are equal`], scale, `Charlie is less than Daisy, who is less than Max.`, 116),
      Q(`Duante takes ${f(8, 9)} of James's race time. Kofi takes ${f(7, 8)} of James's time. Who finishes first?`, [`Kofi`, `Duante`, `James`, `They tie`], scale, `${f(7, 8)} < ${f(8, 9)}, so Kofi takes the least time.`, 116),
      Q(`How does multiplying by a number greater than 1 change a positive number?`, [`It makes it greater`, `It makes it smaller`, `It stays the same`, `It becomes 1`], scale, `Scaling by more than 1 stretches the amount.`, 113),
      Q(`Does multiplying any whole number by ${f(8, 9)} always make it smaller?`, [`No: 0 × 8/9 = 0, which is not smaller`, `Yes, always`, `No: it makes it bigger`, `Only for even numbers`], scale, `Positive numbers get smaller, but zero stays zero.`, 116)
    ]),

    "g5/10-9": L("10-9", "Solve Problems Involving Fractions", "Fraction Problems", "5109", "pp. 117–120",
      { a: "#0984e3", b: "#74b9ff", soft: "#e8f3ff", ink: "#0b3a66" }, "🧠", "I can use multiplication to find a fraction of a quantity.", [
      Q(`Two thirds of a class are boys. Three fourths of the boys bring water. What fraction of the class brings water?`, [`${f(1, 2)}`, `${f(5, 7)}`, `1 ${f(5, 12)}`, `1`], fprob, `${f(3, 4)} × ${f(2, 3)} = ${f(1, 2)}.`, 118),
      Q(`Victor has $57. He spends ${f(2, 3)} of his money on a game. How many dollars does the game cost?`, [`38`, `${f(2, 3)}`, `57 ${f(2, 3)}`, `39`], fprob, `57 × ${f(2, 3)} = 38.`, 118),
      Q(`Victor spends ${f(2, 3)} of $57 on a game. How much money does he have left?`, [`$19`, `$38`, `$57`, `$29`], fprob, `$57 − $38 = $19, which is 1/3 of $57.`, 118),
      Q(`What is 8 ${f(3, 4)} × ${f(1, 2)}?`, [`4 ${f(3, 8)}`, `${f(3, 8)}`, `9 ${f(1, 4)}`, `4 ${f(1, 2)}`], fprob, `8 ${f(3, 4)} × ${f(1, 2)} = 4 ${f(3, 8)}.`, 118),
      Q(`What is 5 ${f(1, 8)} × 1 ${f(1, 5)}?`, [`6 ${f(3, 20)}`, `5 ${f(1, 40)}`, `6 ${f(13, 40)}`, `6 ${f(1, 5)}`], fprob, `5 ${f(1, 8)} × 1 ${f(1, 5)} = 6 ${f(3, 20)}.`, 118),
      Q(`What is ${f(3, 4)} × ${f(1, 3)}?`, [`${f(1, 4)}`, `${f(4, 7)}`, `1 ${f(1, 12)}`, `${f(1, 2)}`], fprob, `${f(3, 4)} × ${f(1, 3)} = ${f(1, 4)}.`, 118),
      Q(`What is ${f(7, 8)} × 1 ${f(1, 3)}?`, [`1 ${f(1, 6)}`, `${f(7, 24)}`, `2 ${f(5, 24)}`, `1 ${f(1, 3)}`], fprob, `${f(7, 8)} × 1 ${f(1, 3)} = 1 ${f(1, 6)}.`, 119),
      Q(`What is 40 × ${f(7, 8)}?`, [`35`, `${f(7, 8)}`, `40 ${f(7, 8)}`, `36`], fprob, `40 × ${f(7, 8)} = 35.`, 119),
      Q(`What is ${f(2, 3)} × ${f(5, 6)}?`, [`${f(5, 9)}`, `${f(7, 9)}`, `1 ${f(1, 2)}`, `${f(2, 3)}`], fprob, `${f(2, 3)} × ${f(5, 6)} = ${f(5, 9)}.`, 119),
      Q(`What is 1 ${f(3, 4)} × 2 ${f(1, 2)}?`, [`4 ${f(3, 8)}`, `2 ${f(3, 8)}`, `4 ${f(1, 4)}`, `4 ${f(1, 2)}`], fprob, `1 ${f(3, 4)} × 2 ${f(1, 2)} = 4 ${f(3, 8)}.`, 119),
      Q(`A rug measures 2 ${f(2, 3)} ft by 1 ${f(3, 4)} ft. What is its area in square feet?`, [`4 ${f(2, 3)}`, `2 ${f(1, 2)}`, `4 ${f(5, 12)}`, `5`], fprob, `2 ${f(2, 3)} × 1 ${f(3, 4)} = 4 ${f(2, 3)}.`, 119),
      Q(`Sasha eats half of the ${f(3, 4)} pizza left over. How much of the whole pizza does she eat?`, [`${f(3, 8)}`, `${f(2, 3)}`, `1 ${f(1, 4)}`, `${f(1, 2)}`], fprob, `${f(1, 2)} × ${f(3, 4)} = ${f(3, 8)}.`, 120),
      Q(`Maya's roses are ${f(2, 3)} of her flowers. Of the roses, ${f(5, 6)} are pink. What fraction of all her flowers are pink roses?`, [`${f(5, 9)}`, `${f(7, 9)}`, `1 ${f(1, 2)}`, `${f(2, 3)}`], fprob, `${f(5, 6)} × ${f(2, 3)} = ${f(5, 9)}.`, 120),
      Q(`Connor reads ${f(7, 8)} of a 40-page chapter. Simon reads ${f(1, 5)} as many pages as Connor. How many pages does each read?`, [`Connor 35, Simon 7`, `Connor 35, Simon 8`, `Connor 5, Simon 1`, `Connor 32, Simon 7`], fprob, `40 × ${f(7, 8)} = 35; 35 × ${f(1, 5)} = 7.`, 120),
      Q(`A bag holds 8 cups of flour and is ${f(6, 7)} full. Saffron uses ${f(1, 3)} of the flour inside. How much does she use?`, [`2 ${f(2, 7)} cups`, `6 ${f(6, 7)} cups`, `2 ${f(2, 3)} cups`, `4 ${f(4, 7)} cups`], fprob, `8 × ${f(6, 7)} = ${f(48, 7)}; × ${f(1, 3)} = ${f(16, 7)} = 2 ${f(2, 7)}.`, 119)
    ])
  });
})();
