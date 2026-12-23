/* Grade 3 · Reveal Math · Unit 8: Fraction Equivalence and Comparison (Lessons 8-1 to 8-7)
   Questions follow the Student Edition (Vol. 2, pp. 37–64). First choice is correct (shuffled on screen).
   Pictures come from g3kit.js (window.G3). */
(function () {
  const { bar, pie, nl } = window.G3;
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) =>
    ({ num, grade: 3, topic: 8, title, short, pin, pages, theme, icon, goal, questions });

  const eqv = M("Equivalent fractions", `<b>Equivalent fractions</b> name the same part of the same whole. Shade both on same-size models: if the shaded amounts match, they are equivalent.`,
    `Are ${f(1, 2)} and ${f(2, 4)} equivalent?`, [`Shade 1 of 2 parts of a square`, `Shade 2 of 4 parts of the same square`, `The shaded amounts are the same`], "Yes");
  const tiles = M("Use fraction tiles", `Line up tiles under the same whole. Tiles that make the same length show equivalent fractions.`,
    `${f(1, 3)} = ?/6`, [`One ${f(1, 3)} tile is as long as two ${f(1, 6)} tiles`, `So ${f(1, 3)} = ${f(2, 6)}`], f(2, 6));
  const nleq = M("Equivalent fractions on number lines", `Draw number lines the same length with 0 and 1 lined up. Fractions at the <b>same point</b> are equivalent.`,
    `${f(4, 6)} = ?/3`, [`Mark ${f(4, 6)} on a line in sixths`, `Draw a line in thirds below it`, `${f(2, 3)} is at the same point`], f(2, 3));
  const whole = M("Same whole?", `You can only compare fractions when they refer to the <b>same whole</b>. ${f(1, 2)} of a big pizza is more than ${f(1, 2)} of a small pizza.`,
    `${f(1, 2)} of a 10 cm strip and ${f(1, 2)} of a 6 cm strip`, [`Half of 10 cm is 5 cm`, `Half of 6 cm is 3 cm`, `Different wholes → different amounts`], "Not the same");
  const sameD = M("Same denominator", `When the denominators are the same, the parts are the same size. The fraction with the <b>greater numerator</b> is greater.`,
    `Compare ${f(5, 8)} and ${f(3, 8)}.`, [`Both are eighths`, `5 eighths is more than 3 eighths`], `${f(5, 8)} > ${f(3, 8)}`);
  const sameN = M("Same numerator", `When the numerators are the same, look at the size of the parts. The fraction with the <b>lesser denominator</b> has bigger parts, so it is greater.`,
    `Compare ${f(3, 4)} and ${f(3, 8)}.`, [`Fourths are bigger than eighths`, `3 big parts are more than 3 small parts`], `${f(3, 4)} > ${f(3, 8)}`);
  const cmp = M("Compare fractions", `Same denominator → greater numerator is greater. Same numerator → lesser denominator is greater. Same point on the number line → equivalent.`,
    `Compare ${f(3, 4)} and ${f(6, 8)}.`, [`Mark both on same-size number lines`, `They are at the same point`], `${f(3, 4)} = ${f(6, 8)}`);

  Object.assign(window.LESSONS, {
    "g3/8-1": L("8-1", "Understand Equivalent Fractions", "Equivalent Fractions", "3081", "pp. 37–40",
      { a: "#7c3aed", b: "#c084fc", soft: "#f5efff", ink: "#3b0764" }, "🥪", "I can use models to understand equivalent fractions.", [
      Q(`Mr. Gill cuts one sandwich in half and gives 1 part to his daughter. He cuts a same-size sandwich into fourths and gives 2 parts to his son. Did they get the same amount?${bar([[2, 1], [4, 2]])}`, ["Yes, " + f(1, 2) + " and " + f(2, 4) + " are the same amount", "No, the son got more", "No, the daughter got more", "You cannot tell"], eqv, `${f(1, 2)} and ${f(2, 4)} shade the same amount of the same whole.`, 38),
      Q(`What are <b>equivalent fractions</b>?`, ["Fractions that name the same part of the same whole", "Fractions with the same numerator", "Fractions with the same denominator", "Fractions that are both less than 1"], eqv, `Fractions that represent the same part of a whole are equivalent fractions.`, 38),
      Q(`Is ${f(3, 6)} of a circle equivalent to ${f(1, 2)} of the same circle?${pie([[6, 3], [2, 1]])}`, ["Yes, they cover the same amount", "No, 3 is more than 1", "No, sixths are smaller", "Only if the circles are different"], eqv, `3 of 6 equal parts is exactly half of the circle.`, 38),
      Q(`The first circle shows ${f(1, 4)}. The second circle is cut into 8 equal parts. How many eighths show the same amount?${pie([[4, 1], [8, 0]])}`, ["2", "1", "4", "8"], eqv, `Each fourth is 2 eighths, so ${f(1, 4)} = ${f(2, 8)}.`, 39),
      Q(`${f(1, 3)} of the first strip is shaded. Which fraction of the second strip is the same amount?${bar([[3, 1], [6, 0]])}`, [f(2, 6), f(1, 6), f(3, 6), f(4, 6)], eqv, `Each third is 2 sixths: ${f(1, 3)} = ${f(2, 6)}.`, 39),
      Q(`Which fraction is equivalent to ${f(3, 4)}?${bar([[4, 3], [8, 6]])}`, [f(6, 8), f(3, 8), f(4, 8), f(5, 8)], eqv, `3 fourths cover the same length as 6 eighths.`, 39),
      Q(`Cherry pie: ${f(4, 6)} left. Key lime pie: ${f(2, 3)} left. Peach pie: ${f(3, 4)} left. Which two pies have the same amount left?`, ["Cherry and key lime", "Cherry and peach", "Key lime and peach", "All three"], eqv, `${f(4, 6)} = ${f(2, 3)}. ${f(3, 4)} is more than both.`, 39),
      Q(`Hannah's two same-size squares: one has 2 of 8 parts shaded, the other 1 of 4 parts shaded. She says they are NOT equivalent. Is she right?`, [`No, ${f(2, 8)} = ${f(1, 4)}`, "Yes, 2 is not 1", "Yes, 8 parts are smaller", `No, ${f(2, 8)} is bigger`], eqv, `Each fourth is 2 eighths, so 2 eighths and 1 fourth shade the same amount.`, 39),
      Q(`Are ${f(1, 4)} and ${f(2, 3)} equivalent?${pie([[4, 1], [3, 2]])}`, ["Not equivalent", "Equivalent", "Only on a number line", "Only if you shade more"], eqv, `${f(1, 4)} is a small part; ${f(2, 3)} is most of the circle.`, 40),
      Q(`Are ${f(1, 3)} and ${f(2, 6)} equivalent?${pie([[3, 1], [6, 2]])}`, ["Equivalent", "Not equivalent", "Only for squares", "You cannot tell"], eqv, `Each third is 2 sixths, so they shade the same amount.`, 40),
      Q(`Are ${f(1, 3)} and ${f(2, 4)} equivalent?${pie([[3, 1], [4, 2]])}`, ["Not equivalent", "Equivalent", "Equivalent because 1 + 1 = 2", "You cannot tell"], eqv, `${f(2, 4)} is a half, which is more than ${f(1, 3)}.`, 40),
      Q(`${f(1, 2)} and ${f(2, 4)} are equivalent. Which fraction is also equivalent to ${f(1, 2)}?`, [f(4, 8), f(1, 8), f(2, 8), f(4, 4)], eqv, `The numerator is half of the denominator: 4 is half of 8.`, 40),
      Q(`What pattern do fractions equal to ${f(1, 2)} have?`, ["The denominator is double the numerator", "The numerator is 1", "The numerator is double the denominator", "The denominator is 2 more than the numerator"], eqv, `${f(1, 2)}, ${f(2, 4)}, ${f(3, 6)}, ${f(4, 8)}: each denominator is 2 times the numerator.`, 40),
      Q(`Why must the two models be the <b>same size</b> when you check for equivalent fractions?`, ["Fractions only match if they are parts of the same whole", "So they are the same color", "So they have the same number of parts", "It does not matter"], eqv, `Equivalent fractions name the same amount of the SAME whole.`, 38),
      Q(`Which pair of fractions is equivalent?`, [`${f(2, 3)} and ${f(4, 6)}`, `${f(2, 3)} and ${f(2, 6)}`, `${f(1, 4)} and ${f(1, 8)}`, `${f(3, 4)} and ${f(3, 8)}`], eqv, `Each third is 2 sixths, so 2 thirds = 4 sixths.`, 39)
    ]),

    "g3/8-2": L("8-2", "Represent Equivalent Fractions", "Represent Equivalent Fractions", "3082", "pp. 41–44",
      { a: "#f97316", b: "#fbbf24", soft: "#fff5e8", ink: "#7c2d12" }, "🍕", "I can use models to make equivalent fractions.", [
      Q(`Leo ate ${f(3, 4)} of his pizza. Nora ate the same amount of a same-size pizza cut into 8 pieces. How many pieces did Nora eat?${pie([[4, 3], [8, 6]])}`, ["6", "3", "4", "8"], tiles, `${f(3, 4)} = ${f(6, 8)}, so Nora ate 6 pieces.`, 42),
      Q(`Which fraction is equivalent to ${f(2, 4)}?`, [f(1, 2), f(2, 8), f(1, 4), f(4, 2)], tiles, `2 fourths is half of the whole: ${f(2, 4)} = ${f(1, 2)}.`, 42),
      Q(`${f(1, 4)} = ? / 8${pie([[4, 1], [8, 2]])}`, ["2", "1", "4", "6"], tiles, `Each fourth is 2 eighths, so ${f(1, 4)} = ${f(2, 8)}.`, 43),
      Q(`${f(2, 3)} = ? / 6${bar([[3, 2], [6, 4]])}`, ["4", "2", "3", "5"], tiles, `Each third is 2 sixths, so 2 thirds = 4 sixths.`, 43),
      Q(`${f(1, 2)} = ? / 8${bar([[2, 1], [8, 4]])}`, ["4", "2", "1", "6"], tiles, `Half of 8 eighths is 4 eighths.`, 43),
      Q(`${f(2, 4)} = ? / 6`, ["3", "2", "4", "1"], tiles, `${f(2, 4)} is one half, and one half of 6 sixths is 3 sixths.`, 43),
      Q(`Jacob folded paper into 4 equal parts and shaded 3. Sarah folded the same-size paper into 8 equal parts and shaded the same amount. What equivalent fractions did they show?`, [`${f(3, 4)} = ${f(6, 8)}`, `${f(3, 4)} = ${f(3, 8)}`, `${f(3, 4)} = ${f(4, 8)}`, `${f(4, 3)} = ${f(8, 6)}`], tiles, `Each fourth is 2 eighths: 3 fourths = 6 eighths.`, 43),
      Q(`Use fraction tiles: ? / 4 = ${f(6, 8)}`, ["3", "6", "2", "4"], tiles, `2 eighths fit under each fourth, so 6 eighths = 3 fourths.`, 44),
      Q(`Use fraction tiles: ${f(1, 3)} = ? / 6`, ["2", "1", "3", "4"], tiles, `One third tile matches two sixth tiles.`, 44),
      Q(`Use fraction tiles: ${f(1, 4)} = ? / 8`, ["2", "1", "4", "3"], tiles, `One fourth tile matches two eighth tiles.`, 44),
      Q(`Use fraction tiles: ${f(4, 8)} = ? / 2`, ["1", "2", "4", "8"], tiles, `4 eighths cover the same length as 1 half.`, 44),
      Q(`Use fraction tiles: ${f(2, 3)} = ? / 6`, ["4", "2", "3", "6"], tiles, `Two third tiles match four sixth tiles.`, 44),
      Q(`Ava says ${f(1, 2)} is always the same amount as ${f(3, 6)}. Charlotte says that is not always true. Who is right?`, ["Charlotte: they are equal only when they are parts of the same whole", "Ava: they are always equal", "Neither", "Both"], whole, `${f(1, 2)} = ${f(3, 6)} for the same whole. Half of a big pizza is not the same as 3 sixths of a small one.`, 44),
      Q(`Bella wrote ${f(1, 4)} = ${f(3, 12)}. How did she use multiplication?`, ["She multiplied the numerator and the denominator by 3", "She multiplied only the denominator by 3", "She added 3 to both numbers", "She multiplied only the numerator by 3"], tiles, `1 × 3 = 3 and 4 × 3 = 12. Each fourth is cut into 3 equal parts.`, 44),
      Q(`What pattern do you see in ${f(3, 4)} = ${f(6, 8)}?`, ["Both numbers are doubled", "Both numbers go up by 3", "The numerator is doubled only", "The denominator is halved"], tiles, `3 × 2 = 6 and 4 × 2 = 8: each part is cut in two.`, 42)
    ]),

    "g3/8-3": L("8-3", "Represent Equivalent Fractions on a Number Line", "Equivalent on a Number Line", "3083", "pp. 45–48",
      { a: "#0ea5e9", b: "#67e8f9", soft: "#e9f8ff", ink: "#0c4a6e" }, "📏", "I can use number lines to find equivalent fractions.", [
      Q(`Jin marked ${f(4, 6)} on a number line. How many thirds are at the same point?${nl([{ d: 6, pt: 4, label: "4/6" }, { d: 3, pt: 2, label: "?" }])}`, [f(2, 3), f(1, 3), f(3, 3), f(4, 3)], nleq, `${f(4, 6)} and ${f(2, 3)} are at the same point, so they are equivalent.`, 46),
      Q(`Fractions at the same point on number lines of the same length are…`, ["equivalent", "always greater than 1", "unit fractions", "never equal"], nleq, `Fractions at the same point on a number line represent equivalent fractions.`, 46),
      Q(`Which fractions are equivalent to ${f(6, 8)}?${nl([{ d: 8, pt: 6, label: "6/8" }, { d: 4, pt: 3 }])}`, [f(3, 4), f(2, 4), f(6, 4), f(1, 4)], nleq, `${f(6, 8)} is at the same point as ${f(3, 4)}.`, 46),
      Q(`Name the equivalent fractions shown by the points.${nl([{ d: 2, pt: 1 }, { d: 4, pt: 2 }])}`, [`${f(1, 2)} = ${f(2, 4)}`, `${f(1, 2)} = ${f(1, 4)}`, `${f(2, 2)} = ${f(4, 4)}`, `${f(1, 4)} = ${f(2, 8)}`], nleq, `Both points are halfway: ${f(1, 2)} = ${f(2, 4)}.`, 47),
      Q(`Name the equivalent fractions shown by the points.${nl([{ d: 3, pt: 1 }, { d: 6, pt: 2 }])}`, [`${f(1, 3)} = ${f(2, 6)}`, `${f(1, 3)} = ${f(1, 6)}`, `${f(2, 3)} = ${f(4, 6)}`, `${f(1, 6)} = ${f(2, 3)}`], nleq, `The points line up: ${f(1, 3)} = ${f(2, 6)}.`, 47),
      Q(`Name the equivalent fractions shown by the points.${nl([{ d: 4, pt: 3 }, { d: 8, pt: 6 }])}`, [`${f(3, 4)} = ${f(6, 8)}`, `${f(3, 4)} = ${f(3, 8)}`, `${f(3, 8)} = ${f(6, 8)}`, `${f(2, 4)} = ${f(4, 8)}`], nleq, `Both points are at the same place: ${f(3, 4)} = ${f(6, 8)}.`, 47),
      Q(`Owen walks ${f(1, 2)} of a path. His friend walks ${f(2, 4)} of the same path. Who walked farther?`, ["They walked the same distance", "Owen", "His friend", "You cannot tell"], nleq, `${f(1, 2)} and ${f(2, 4)} are at the same point on a number line.`, 47),
      Q(`? / 8 = ${f(3, 4)}`, ["6", "3", "4", "5"], nleq, `On number lines, ${f(3, 4)} lines up with ${f(6, 8)}.`, 48),
      Q(`? / 6 = ${f(1, 2)}`, ["3", "1", "2", "6"], nleq, `Halfway on a line in sixths is ${f(3, 6)}.`, 48),
      Q(`${f(2, 2)} = 3 / ?`, ["3", "2", "6", "1"], nleq, `${f(2, 2)} = 1, and 1 = ${f(3, 3)}.`, 48),
      Q(`? / 8 = ${f(2, 4)}`, ["4", "2", "6", "8"], nleq, `${f(2, 4)} is one half, which is ${f(4, 8)}.`, 48),
      Q(`? / 8 = ${f(1, 4)}`, ["2", "1", "4", "3"], nleq, `${f(1, 4)} lines up with ${f(2, 8)}.`, 48),
      Q(`Is ${f(3, 4)} equivalent to ${f(5, 6)}?${nl([{ d: 4, pt: 3 }, { d: 6, pt: 5 }])}`, ["No, the points are not at the same place", "Yes, both are close to 1", "Yes, both are 1 part away from 1", "You cannot tell"], nleq, `${f(5, 6)} is closer to 1 than ${f(3, 4)}, so they are not equivalent.`, 48),
      Q(`Why must the number lines be the same length, with 0 and 1 lined up?`, ["So the same point means the same amount of the same whole", "So they look nicer", "So the tick marks are the same", "It does not matter"], nleq, `Equivalent fractions must refer to the same whole.`, 46),
      Q(`Which fraction is at the same point as ${f(2, 3)}?`, [f(4, 6), f(2, 6), f(3, 4), f(2, 4)], nleq, `Each third is 2 sixths, so ${f(2, 3)} = ${f(4, 6)}.`, 46)
    ]),

    "g3/8-4": L("8-4", "Understand Fractions of Different Wholes", "Different Wholes", "3084", "pp. 49–52",
      { a: "#16a34a", b: "#86efac", soft: "#ecfdf3", ink: "#14532d" }, "🍉", "I can explain why fractions of different wholes are not always equal.", [
      Q(`Hector says ${f(1, 2)} of a small hexagon is the same amount as ${f(1, 2)} of a large hexagon. Is he right?`, ["No, the wholes are not the same size", "Yes, both are one half", "Yes, they are both hexagons", "No, halves are never equal"], whole, `${f(1, 2)} of the small hexagon is less than ${f(1, 2)} of the large hexagon.`, 50),
      Q(`To compare fractions, the wholes must be…`, ["the same shape and size", "different sizes", "cut into the same number of parts", "the same color"], whole, `To compare fractions, the wholes must be the same shape and size.`, 50),
      Q(`Cale walks ${f(1, 2)} the distance to his school. Sophia walks ${f(1, 2)} the distance to her school. Did they walk the same distance?`, ["You cannot tell: the distances to the schools may be different", "Yes, they both walked one half", "No, Cale walked more", "No, Sophia walked more"], whole, `Half of a long walk is more than half of a short walk. We need to know the whole distances.`, 50),
      Q(`Shenae eats ${f(1, 3)} of her sandwich. Brody eats ${f(1, 3)} of his. What do you need to know to tell if they ate the same amount?`, ["Whether the sandwiches are the same size", "The color of the sandwiches", "How many sandwiches they have", "Nothing, they ate the same"], whole, `${f(1, 3)} of a bigger sandwich is more food.`, 51),
      Q(`Blayke is ${f(1, 2)} the height of her brother. Drew is ${f(1, 2)} the height of his sister. Are Blayke and Drew the same height?`, ["You cannot tell without the heights of the brother and sister", "Yes", "No, Blayke is taller", "No, Drew is taller"], whole, `The wholes (brother and sister) may be different heights.`, 51),
      Q(`Two watermelon slices are each ${f(1, 4)} of a watermelon, but one watermelon is much bigger. Are the parts equivalent?`, ["No, the wholes are different sizes", "Yes, both are one fourth", "Yes, they are both watermelons", "You cannot tell"], whole, `One fourth of a big watermelon is more than one fourth of a small one.`, 51),
      Q(`Two same-size watermelons are each cut in half. Is half of one equivalent to half of the other?`, ["Yes, the wholes are the same", "No, they are different watermelons", "No, halves are never equal", "You cannot tell"], whole, `When the wholes are the same size and shape, equal fractions are the same amount.`, 51),
      Q(`Kara swam ${f(1, 3)} of a 100-meter race. Marcus swam ${f(1, 3)} of a 500-meter race. Who swam farther?`, ["Marcus", "Kara", "They swam the same", "You cannot tell"], whole, `${f(1, 3)} of 500 meters is more than ${f(1, 3)} of 100 meters.`, 52),
      Q(`Which picture shows two models of ${f(1, 3)} that represent the SAME amount?`, ["Two same-size strips, each with 1 of 3 equal parts shaded", "A big strip and a small strip, each with 1 of 3 parts shaded", "A strip in thirds and a strip in fourths", "A circle in thirds and a big square in thirds"], whole, `Same-size wholes with 1 of 3 equal parts shaded show the same amount.`, 52),
      Q(`Which models of ${f(1, 2)} do NOT represent the same amount?${bar([[2, 1]], { w: 240 })}${bar([[2, 1]], { w: 120 })}`, ["These two: the strips are different lengths", "Any two halves", "Two same-size halves", "None, halves are always equal"], whole, `Half of a long strip is longer than half of a short strip.`, 52),
      Q(`Is ${f(1, 4)} of a figure always equal to ${f(1, 4)} of another figure?`, ["No, only when the figures are the same size", "Yes, always", "Only when they are squares", "Never"], whole, `Fractions of different wholes can be different amounts.`, 49),
      Q(`What whole could be used to compare with ${f(1, 2)} of a rectangle?`, ["A rectangle of the same size", "A small hexagon", "A large circle", "Any shape"], whole, `To compare, use the same whole: a rectangle of the same size.`, 50),
      Q(`Two fraction circles of different sizes each have ${f(1, 4)} shaded. Do they represent the same amount?`, ["No, the circles are different sizes", "Yes, both show one fourth", "Yes, both are circles", "Only if they are yellow"], whole, `The bigger circle's fourth is bigger.`, 52),
      Q(`Why can you only compare fractions when the wholes are the same size?`, ["Because the same fraction of a bigger whole is a bigger amount", "Because fractions are always the same", "Because the numerators must match", "Because the denominators must match"], whole, `The size of each part depends on the size of the whole.`, 52),
      Q(`A large pizza and a small pizza are each cut into 8 slices. Sam eats ${f(2, 8)} of the large pizza and Mia eats ${f(2, 8)} of the small pizza. Who ate more?`, ["Sam", "Mia", "They ate the same", "You cannot tell"], whole, `Slices of the large pizza are bigger.`, 50)
    ]),

    "g3/8-5": L("8-5", "Compare Fractions with the Same Denominator", "Same Denominator", "3085", "pp. 53–56",
      { a: "#db2777", b: "#f9a8d4", soft: "#fff0f6", ink: "#831843" }, "🎨", "I can compare fractions with the same denominator.", [
      Q(`Suki writes ${f(6, 8)}. Mark writes a fraction with the same denominator that is less than Suki's. What might Mark write?`, [f(5, 8), f(7, 8), f(8, 8), f(6, 4)], sameD, `With eighths, a smaller numerator means less: ${f(5, 8)} < ${f(6, 8)}.`, 54),
      Q(`When fractions have the same denominator, which one is greater?`, ["The one with the greater numerator", "The one with the lesser numerator", "They are always equal", "You cannot tell"], sameD, `Same-size parts: more parts means a greater fraction.`, 54),
      Q(`Compare: ${f(7, 4)} ? ${f(3, 4)}`, [">", "<", "="], sameD, `7 fourths is more than 3 fourths.`, 54),
      Q(`Compare: ${f(1, 4)} ? ${f(3, 4)}${bar([[4, 1], [4, 3]])}`, ["<", ">", "="], sameD, `1 fourth is less than 3 fourths.`, 55),
      Q(`Compare: ${f(4, 8)} ? ${f(3, 8)}${bar([[8, 4], [8, 3]])}`, [">", "<", "="], sameD, `4 eighths is more than 3 eighths.`, 55),
      Q(`Compare: ${f(2, 5)} ? ${f(4, 5)}`, ["<", ">", "="], sameD, `2 fifths is less than 4 fifths.`, 55),
      Q(`Compare: ${f(1, 3)} ? ${f(3, 3)}`, ["<", ">", "="], sameD, `${f(3, 3)} is one whole, more than ${f(1, 3)}.`, 55),
      Q(`Compare: ${f(7, 8)} ? ${f(5, 8)}`, [">", "<", "="], sameD, `7 eighths is more than 5 eighths.`, 55),
      Q(`Which comparison is true?`, [`${f(3, 8)} < ${f(5, 8)}`, `${f(3, 8)} > ${f(5, 8)}`, `${f(5, 8)} < ${f(3, 8)}`, `${f(5, 8)} = ${f(3, 8)}`], sameD, `3 eighths is less than 5 eighths.`, 55),
      Q(`Compare: ${f(2, 3)} ? ${f(1, 3)}${nl([{ d: 3, pt: 2 }, { d: 3, pt: 1 }])}`, [">", "<", "="], sameD, `${f(2, 3)} is farther from 0 than ${f(1, 3)}.`, 56),
      Q(`Compare: ${f(2, 6)} ? ${f(4, 6)}`, ["<", ">", "="], sameD, `2 sixths is less than 4 sixths.`, 56),
      Q(`On a number line, fractions get greater as you move…`, ["to the right", "to the left", "up", "down"], sameD, `Numbers increase from left to right on a number line.`, 54),
      Q(`Kelsey paints ${f(2, 6)} of a wall. Will paints more of the wall than Kelsey. What fraction might Will have painted?`, [f(4, 6), f(1, 6), f(2, 6), f(0, 6)], sameD, `More than 2 sixths: 3, 4, 5 or 6 sixths.`, 56),
      Q(`Compare: ${f(7, 8)} ? ${f(2, 8)}`, [">", "<", "="], sameD, `7 eighths is more than 2 eighths.`, 56),
      Q(`How is comparing ${f(5, 8)} and ${f(3, 8)} like comparing 5 and 3?`, ["The parts are the same size, so you just compare how many: 5 > 3", "You compare the denominators", "You add the numbers", "It is not like comparing whole numbers"], sameD, `Both fractions count eighths, so compare 5 eighths with 3 eighths.`, 54)
    ]),

    "g3/8-6": L("8-6", "Compare Fractions with the Same Numerator", "Same Numerator", "3086", "pp. 57–60",
      { a: "#ea580c", b: "#fdba74", soft: "#fff4ec", ink: "#7c2d12" }, "🔵", "I can compare fractions with the same numerator.", [
      Q(`Jesse shades 4 of 8 equal parts of a circle. Jenna shades 4 of 6 equal parts of a same-size circle. Whose circle has more shaded?${pie([[8, 4], [6, 4]])}`, ["Jenna's", "Jesse's", "They are the same", "You cannot tell"], sameN, `Sixths are bigger than eighths, so ${f(4, 6)} > ${f(4, 8)}.`, 58),
      Q(`When fractions have the same numerator, which one is greater?`, ["The one with the lesser denominator", "The one with the greater denominator", "They are always equal", "You cannot tell"], sameN, `A lesser denominator means bigger parts.`, 58),
      Q(`Why is ${f(1, 6)} of a whole greater than ${f(1, 8)} of the same whole?`, ["The whole is cut into fewer parts, so each part is bigger", "6 is less than 8", "8 is greater than 6", "They are equal"], sameN, `Cutting a whole into 6 parts makes bigger parts than cutting it into 8.`, 58),
      Q(`Compare: ${f(5, 3)} ? ${f(5, 4)}`, [">", "<", "="], sameN, `Thirds are bigger than fourths, so 5 thirds is more.`, 58),
      Q(`Compare: ${f(2, 3)} ? ${f(2, 6)}${bar([[3, 2], [6, 2]])}`, [">", "<", "="], sameN, `Thirds are bigger than sixths.`, 59),
      Q(`Compare: ${f(4, 8)} ? ${f(4, 4)}`, ["<", ">", "="], sameN, `Eighths are smaller than fourths. ${f(4, 4)} is a whole.`, 59),
      Q(`Compare: ${f(2, 4)} ? ${f(2, 6)}`, [">", "<", "="], sameN, `Fourths are bigger than sixths.`, 59),
      Q(`Compare: ${f(1, 4)} ? ${f(1, 6)}`, [">", "<", "="], sameN, `One fourth is bigger than one sixth.`, 59),
      Q(`Compare: ${f(3, 8)} ? ${f(3, 6)}${nl([{ d: 8, pt: 3 }, { d: 6, pt: 3 }])}`, ["<", ">", "="], sameN, `${f(3, 8)} is closer to 0 than ${f(3, 6)}.`, 59),
      Q(`Compare: ${f(1, 6)} ? ${f(1, 8)}`, [">", "<", "="], sameN, `Sixths are bigger than eighths.`, 59),
      Q(`Which comparison is true?`, [`${f(3, 2)} > ${f(3, 3)}`, `${f(4, 6)} < ${f(4, 8)}`, `${f(2, 3)} < ${f(2, 6)}`, `${f(1, 4)} < ${f(1, 8)}`], sameN, `Halves are bigger than thirds, so ${f(3, 2)} > ${f(3, 3)}.`, 60),
      Q(`Which fraction is greater than ${f(2, 6)}?`, [f(2, 3), f(2, 8), f(1, 6), f(2, 6)], sameN, `Thirds are bigger than sixths, so ${f(2, 3)} > ${f(2, 6)}.`, 60),
      Q(`Owen searches ${f(3, 4)} of Field A and ${f(3, 8)} of Field B. The fields are the same size. Which field does he search more of?`, ["Field A", "Field B", "The same amount", "You cannot tell"], sameN, `Fourths are bigger than eighths: ${f(3, 4)} > ${f(3, 8)}.`, 60),
      Q(`Bryce compares ${f(1, 4)} and ${f(2, 3)}. He knows ${f(1, 4)} = ${f(2, 8)}. Which is greater?`, [f(2, 3), f(1, 4), "They are equal", "You cannot tell"], sameN, `${f(2, 8)} and ${f(2, 3)} have the same numerator. Thirds are bigger, so ${f(2, 3)} is greater.`, 60),
      Q(`Compare: ${f(2, 4)} ? ${f(2, 8)}`, [">", "<", "="], sameN, `Fourths are bigger than eighths.`, 59)
    ]),

    "g3/8-7": L("8-7", "Compare Fractions", "Compare Fractions", "3087", "pp. 61–64",
      { a: "#4f46e5", b: "#a5b4fc", soft: "#eef0ff", ink: "#1e1b4b" }, "🖼️", "I can use models and number lines to compare fractions.", [
      Q(`Adaline finished ${f(3, 4)} of her poster. Mateo finished ${f(3, 8)}. Niko finished ${f(6, 8)}. Who finished the same amount as Adaline?`, ["Niko", "Mateo", "Nobody", "Both of them"], cmp, `${f(3, 4)} and ${f(6, 8)} are at the same point on a number line.`, 62),
      Q(`Compare Mateo's ${f(3, 8)} and Niko's ${f(6, 8)}.`, [`${f(3, 8)} < ${f(6, 8)}`, `${f(3, 8)} > ${f(6, 8)}`, `${f(3, 8)} = ${f(6, 8)}`], cmp, `Same denominator: 3 < 6.`, 62),
      Q(`Compare Adaline's ${f(3, 4)} and Mateo's ${f(3, 8)}.`, [`${f(3, 4)} > ${f(3, 8)}`, `${f(3, 4)} < ${f(3, 8)}`, `${f(3, 4)} = ${f(3, 8)}`], cmp, `Same numerator: fourths are bigger than eighths.`, 62),
      Q(`Jonathan eats ${f(3, 4)} of a large waffle. His mother eats ${f(3, 4)} of a small waffle. Did they eat the same amount?`, ["No, Jonathan ate more because his waffle is larger", "Yes, both ate three fourths", "No, his mother ate more", "You cannot tell"], whole, `The wholes are different sizes.`, 62),
      Q(`Compare: ${f(3, 4)} ? ${f(3, 6)}`, [">", "<", "="], cmp, `Same numerator, fourths are bigger.`, 63),
      Q(`Compare: ${f(2, 8)} ? ${f(1, 4)}`, ["=", ">", "<"], cmp, `${f(1, 4)} = ${f(2, 8)}.`, 63),
      Q(`Compare: ${f(1, 3)} ? ${f(2, 3)}`, ["<", ">", "="], cmp, `Same denominator: 1 < 2.`, 63),
      Q(`Compare: ${f(5, 8)} ? ${f(5, 6)}`, ["<", ">", "="], cmp, `Same numerator: eighths are smaller.`, 63),
      Q(`Compare: ${f(2, 1)} ? ${f(1, 2)}`, [">", "<", "="], cmp, `${f(2, 1)} = 2 wholes and ${f(1, 2)} is half of one whole.`, 63),
      Q(`Compare: ${f(5, 4)} ? ${f(2, 4)}${nl([{ d: 4, wholes: 2, pt: 5 }, { d: 4, wholes: 2, pt: 2 }])}`, [">", "<", "="], cmp, `Same denominator: 5 > 2.`, 63),
      Q(`Compare: ${f(1, 2)} ? ${f(4, 8)}`, ["=", ">", "<"], cmp, `${f(4, 8)} is exactly half.`, 63),
      Q(`Which comparison is true?`, [`${f(2, 3)} = ${f(4, 6)}`, `${f(3, 4)} > ${f(4, 3)}`, `${f(2, 6)} > ${f(5, 6)}`, `${f(3, 1)} < ${f(3, 8)}`], cmp, `${f(2, 3)} and ${f(4, 6)} are at the same point.`, 64),
      Q(`Which fraction is greater than or equal to ${f(2, 3)}?`, [f(5, 3), f(2, 4), f(1, 3), f(2, 6)], cmp, `${f(5, 3)} is more than one whole, so it is greater than ${f(2, 3)}.`, 64),
      Q(`Aiden wrote ${f(1, 3)} < ${f(1, 2)}. Is he correct?`, ["Yes, halves are bigger than thirds", "No, 3 is more than 2", `No, they are equal`, "You cannot tell"], cmp, `Same numerator: the lesser denominator (2) gives the bigger fraction.`, 64),
      Q(`Order ${f(2, 4)}, ${f(2, 6)} and ${f(4, 4)} from least to greatest.`, [`${f(2, 6)}, ${f(2, 4)}, ${f(4, 4)}`, `${f(2, 4)}, ${f(2, 6)}, ${f(4, 4)}`, `${f(4, 4)}, ${f(2, 4)}, ${f(2, 6)}`, `${f(2, 6)}, ${f(4, 4)}, ${f(2, 4)}`], cmp, `${f(2, 6)} < ${f(2, 4)} (same numerator) and ${f(2, 4)} < ${f(4, 4)} (same denominator).`, 64)
    ])
  });
})();
