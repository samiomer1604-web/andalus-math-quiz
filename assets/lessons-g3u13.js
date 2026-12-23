/* Grade 3 · Reveal Math · Unit 13: Describe and Analyze 2-Dimensional Shapes (Lessons 13-1 to 13-4)
   Questions follow the Student Edition (Vol. 2, pp. 241–258). First choice is correct (shuffled on screen).
   Pictures come from g3kit.js (window.G3). */
(function () {
  const { poly, svg } = window.G3;
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) =>
    ({ num, grade: 3, topic: 13, title, short, pin, pages, theme, icon, goal, questions });

  /* a regular polygon with n sides in a 0–80 box */
  const reg = (n, labels = []) => poly(Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [40 + 38 * Math.cos(a), 40 + 38 * Math.sin(a)]; }), labels, { scale: 1.3 });
  const LN = "#1d2346";
  const openShape = svg(120, 80, `<polyline points="10,70 50,10 110,60" fill="none" stroke="${LN}" stroke-width="3"/>`, 1.2);
  const circle = svg(90, 90, `<circle cx="45" cy="45" r="40" fill="#e6f7f5" stroke="${LN}" stroke-width="2.5"/>`, 1.2);
  const crossed = svg(130, 70, `<polygon points="10,10 120,60 120,10 10,60" fill="#e6f7f5" stroke="${LN}" stroke-width="2.5"/>`, 1.2);
  const house = poly([[0, 40], [40, 0], [80, 40], [80, 100], [0, 100]], [], { scale: 1.1 });
  const sq = [[0, 0], [60, 0], [60, 60], [0, 60]];

  const pg = M("Polygons", `A <b>polygon</b> is a closed 2-dimensional shape with 3 or more straight sides that do not cross. Name it by its sides: triangle 3, quadrilateral 4, pentagon 5, hexagon 6, octagon 8.`,
    `A closed shape with 5 straight sides`, [`Closed? yes`, `Straight sides that do not cross? yes`, `5 sides`], "pentagon");
  const qd = M("Describe quadrilaterals", `Describe a quadrilateral by its pairs of equal sides and its <b>right angles</b> (square corners).`,
    `A rectangle 3 in. by 2 in.`, [`2 pairs of equal sides`, `4 right angles`], "2 pairs, 4 right angles");
  const cl = M("Classify quadrilaterals", `<b>Rectangle</b>: 4 right angles. <b>Rhombus</b>: 4 equal sides. <b>Square</b>: 4 right angles AND 4 equal sides, so a square is also a rectangle and a rhombus.`,
    `4 equal sides and 4 right angles`, [`4 right angles → rectangle`, `4 equal sides → rhombus`, `both → square`], "square, rectangle, rhombus");
  const dr = M("Draw quadrilaterals", `List the attributes the shape must have (number of sides, equal sides, right angles), then use a ruler to draw a shape with exactly those attributes.`,
    `4 sides, not 4 right angles`, [`4 sides`, `slant the sides so the corners are not square`], "e.g. a parallelogram");

  Object.assign(window.LESSONS, {
    "g3/13-1": L("13-1", "Describe and Classify Polygons", "Polygons", "3131", "pp. 241–244",
      { a: "#16a34a", b: "#86efac", soft: "#ecfdf3", ink: "#14532d" }, "🛑", "I can describe and classify polygons by their sides and angles.", [
      Q(`What is a <b>polygon</b>?`, ["A closed 2-dimensional shape with 3 or more straight sides that do not cross", "Any shape with curved sides", "A 3-dimensional shape", "An open shape with 2 sides"], pg, `A polygon is closed, flat and has 3 or more straight sides that do not cross.`, 242),
      Q(`Is this shape a polygon?${circle}`, ["No, it has a curved side", "Yes, it is closed", "Yes, it has 1 side", "No, it is too big"], pg, `A circle is curved, so it is not a polygon.`, 242),
      Q(`Is this shape a polygon?${openShape}`, ["No, it is not closed", "Yes, it has straight sides", "Yes, it is a triangle", "No, it is curved"], pg, `The shape is open, so it is not a polygon.`, 243),
      Q(`Is this shape a polygon?${crossed}`, ["No, its sides cross", "Yes, it has 4 sides", "Yes, it is a quadrilateral", "No, it is curved"], pg, `The sides of a polygon cannot cross.`, 244),
      Q(`What is the name of this polygon?${reg(5)}`, ["Pentagon", "Hexagon", "Quadrilateral", "Octagon"], pg, `It has 5 sides and 5 angles.`, 243),
      Q(`What is the name of this polygon?${reg(6)}`, ["Hexagon", "Pentagon", "Octagon", "Triangle"], pg, `It has 6 sides and 6 angles.`, 242),
      Q(`What is the name of this polygon?${reg(8)}`, ["Octagon", "Hexagon", "Pentagon", "Quadrilateral"], pg, `It has 8 sides and 8 angles.`, 242),
      Q(`What is the name of this polygon?${poly([[0, 60], [50, 0], [90, 70]], [], { scale: 1.2 })}`, ["Triangle", "Quadrilateral", "Pentagon", "Hexagon"], pg, `It has 3 sides and 3 angles.`, 243),
      Q(`What is the name of this polygon?${poly([[0, 20], [70, 0], [90, 50], [20, 60]], [], { scale: 1.2 })}`, ["Quadrilateral", "Triangle", "Pentagon", "Hexagon"], pg, `It has 4 sides and 4 angles.`, 243),
      Q(`A STOP sign has 8 sides. What polygon is it?`, ["Octagon", "Hexagon", "Pentagon", "Quadrilateral"], pg, `8 sides make an octagon.`, 241),
      Q(`How many sides and angles does a pentagon have?`, ["5 sides and 5 angles", "6 sides and 6 angles", "5 sides and 4 angles", "8 sides and 8 angles"], pg, `A pentagon has 5 sides and 5 angles.`, 242),
      Q(`Penny puts a square and a triangle pattern block together like this. What polygon did she make?${house}`, ["Pentagon", "Hexagon", "Quadrilateral", "Octagon"], pg, `The outline has 5 straight sides.`, 244),
      Q(`Phil drew an L-shape with 6 straight sides that is closed. Is it a polygon?`, ["Yes, it is closed with straight sides that do not cross", "No, polygons cannot have 6 sides", "No, it is not a square", "Only if all sides are equal"], pg, `A closed shape with 6 straight sides that do not cross is a hexagon.`, 244),
      Q(`Are all quadrilaterals polygons?`, ["Yes, they are closed shapes with 4 straight sides", "No, never", "Only squares", "Only rectangles"], pg, `Every quadrilateral is a polygon with 4 sides.`, 244),
      Q(`Are all polygons quadrilaterals?`, ["No, a polygon can have 3, 5, 6 or more sides", "Yes, always", "Only triangles", "Only octagons"], pg, `Only polygons with 4 sides are quadrilaterals.`, 244)
    ]),

    "g3/13-2": L("13-2", "Describe Quadrilaterals", "Describe Quadrilaterals", "3132", "pp. 245–248",
      { a: "#ea580c", b: "#fdba74", soft: "#fff4ec", ink: "#7c2d12" }, "🔷", "I can describe quadrilaterals by their sides and angles.", [
      Q(`What is a <b>right angle</b>?`, ["An angle that forms a square corner", "Any angle in a triangle", "A side that is 1 inch", "A curved corner"], qd, `A right angle forms a square corner.`, 246),
      Q(`A rectangle is 3 inches by 2 inches. How many pairs of equal sides does it have?${poly([[0, 0], [90, 0], [90, 60], [0, 60]], ["3 in.", "2 in.", "3 in.", "2 in."], { scale: 1 })}`, ["2 pairs", "1 pair", "0 pairs", "4 pairs"], qd, `The two 3-inch sides are one pair and the two 2-inch sides are another.`, 246),
      Q(`How many right angles does that rectangle have?`, ["4", "2", "0", "1"], qd, `Every corner of a rectangle is a square corner.`, 246),
      Q(`This shape has sides 1 in., 1 in., 1 in. and 2 in. How many pairs of equal sides does it have?${poly([[25, 0], [75, 0], [100, 50], [0, 50]], ["1 in.", "1 in.", "2 in.", "1 in."])}`, ["1 pair", "2 pairs", "0 pairs", "3 pairs"], qd, `The two slanted 1-inch sides are a pair of equal sides.`, 246),
      Q(`A square has sides of 1 inch. How would you describe its sides?`, ["4 equal sides", "2 pairs of different sides", "1 pair of equal sides", "No equal sides"], qd, `All 4 sides of a square are equal.`, 246),
      Q(`How many pairs of equal sides and right angles does a 5 m by 2 m rectangle have?`, ["2 pairs, 4 right angles", "1 pair, 2 right angles", "2 pairs, 0 right angles", "4 pairs, 4 right angles"], qd, `Opposite sides are equal (5 and 5, 2 and 2), and all 4 corners are square.`, 247),
      Q(`A parallelogram has sides 8 ft, 6 ft, 8 ft, 6 ft and no square corners. Describe it.${poly([[20, 0], [100, 0], [80, 50], [0, 50]], ["8 ft", "6 ft", "8 ft", "6 ft"])}`, ["2 pairs of equal sides, 0 right angles", "2 pairs of equal sides, 4 right angles", "1 pair, 0 right angles", "0 pairs, 2 right angles"], qd, `It has 2 pairs of equal sides but no square corners.`, 247),
      Q(`A shape has sides 3 cm, 2 cm, 2 cm and 3 cm, with the 3 cm sides next to each other (a kite). How many pairs of equal sides?${poly([[0, 30], [50, 0], [90, 30], [50, 60]], ["3 cm", "2 cm", "2 cm", "3 cm"])}`, ["2 pairs", "1 pair", "0 pairs", "4 pairs"], qd, `3 cm and 3 cm are a pair; 2 cm and 2 cm are a pair.`, 247),
      Q(`A shape has sides 4 in., 6 in., 8 in. and 5 in. with 2 square corners. Describe it.`, ["0 pairs of equal sides, 2 right angles", "2 pairs, 2 right angles", "1 pair, 4 right angles", "0 pairs, 0 right angles"], qd, `No two sides are the same length.`, 247),
      Q(`"I am a quadrilateral with 0 pairs of equal sides and 0 right angles." Which shape could I be?`, ["A shape with 4 different, slanted sides", "A square", "A rectangle", "A circle"], qd, `A square and rectangle have equal sides and right angles; a circle is not a quadrilateral.`, 248),
      Q(`Laila sees a quadrilateral with 4 equal sides and 0 right angles. She says it is a square. What is her mistake?`, ["A square must also have 4 right angles", "A square has 3 sides", "Nothing, she is right", "A square has no equal sides"], qd, `4 equal sides but no right angles is a rhombus, not a square.`, 248),
      Q(`A rectangular road sign is 3 feet long and 2 feet tall. Which describes it?`, ["2 pairs of equal sides and 4 right angles", "4 equal sides and 0 right angles", "1 pair of equal sides", "0 right angles"], qd, `It is a rectangle.`, 248),
      Q(`How can you check whether a quadrilateral has any right angles?`, ["Fit the square corner of a paper into each angle", "Measure the longest side", "Count the sides", "Look at its color"], qd, `A square corner (like a paper corner) matches a right angle exactly.`, 248),
      Q(`How many right angles does a 1-inch square have?`, ["4", "0", "2", "1"], qd, `A square has 4 square corners.`, 247),
      Q(`Why might it be important to examine different attributes of shapes?`, ["Shapes with the same number of sides can still be different", "All quadrilaterals are the same", "Only color matters", "It is not important"], qd, `A square, a rectangle and a rhombus all have 4 sides but different attributes.`, 246)
    ]),

    "g3/13-3": L("13-3", "Classify Quadrilaterals", "Classify Quadrilaterals", "3133", "pp. 249–252",
      { a: "#0ea5e9", b: "#67e8f9", soft: "#e9f8ff", ink: "#0c4a6e" }, "🔶", "I can classify quadrilaterals as rectangles, rhombuses and squares.", [
      Q(`A quadrilateral with 4 right angles is a…`, ["rectangle", "rhombus", "triangle", "pentagon"], cl, `4 right angles make a rectangle.`, 250),
      Q(`A quadrilateral with 4 equal sides is a…`, ["rhombus", "rectangle", "triangle", "hexagon"], cl, `4 equal sides make a rhombus.`, 250),
      Q(`A quadrilateral with 4 right angles AND 4 equal sides is a…`, ["square", "triangle", "pentagon", "circle"], cl, `It is a square (which is also a rectangle and a rhombus).`, 250),
      Q(`Can a 1-inch square be classified in more than one way?`, ["Yes: square, rectangle, rhombus and quadrilateral", "No, it is only a square", "Only as a rhombus", "Only as a rectangle"], cl, `It has 4 right angles and 4 equal sides.`, 250),
      Q(`Is it always true that all squares are rectangles?`, ["Yes, every square has 4 right angles", "No, never", "Only big squares", "Only small squares"], cl, `A rectangle needs 4 right angles, and every square has them.`, 249),
      Q(`Is it always true that all rectangles are squares?`, ["No, a rectangle's sides may not all be equal", "Yes, always", "Only if they are blue", "Yes, they both have 4 sides"], cl, `A 5 by 3 rectangle is not a square.`, 249),
      Q(`Classify the shape: 5 cm by 3 cm with 4 right angles.`, ["Rectangle and quadrilateral", "Square and rhombus", "Rhombus only", "Not a quadrilateral"], cl, `4 right angles, but not 4 equal sides.`, 251),
      Q(`Classify the shape: all sides 9 ft with 4 right angles.`, ["Square, rectangle, rhombus and quadrilateral", "Rectangle only", "Rhombus only", "Quadrilateral only"], cl, `It has 4 right angles and 4 equal sides.`, 251),
      Q(`Classify the shape: sides 4 m, 4 m, 4 m, 4 m with no right angles.${poly([[40, 0], [80, 40], [40, 80], [0, 40]].map(([x, y]) => [x * 0.9 + (y > 40 ? 0 : 0), y * 0.7]), ["4 m", "4 m", "4 m", "4 m"])}`, ["Rhombus and quadrilateral", "Square", "Rectangle", "Triangle"], cl, `4 equal sides but no right angles.`, 251),
      Q(`Classify the shape: sides 5 cm, 1 cm, 6 cm and 4 cm with no right angles.`, ["Quadrilateral only", "Rectangle", "Rhombus", "Square"], cl, `It has 4 sides, but no equal sides and no right angles.`, 251),
      Q(`What is the same about a 5 cm by 3 cm rectangle and a 9 ft square?`, ["Both have 4 right angles and 2 pairs of equal sides", "Both have 4 equal sides", "Both are rhombuses", "Nothing"], cl, `Both are rectangles. Only the square has 4 equal sides.`, 251),
      Q(`A 4 m by 4 m shape and an 8 m by 5 m shape both have 4 right angles. How are they classified?`, ["Both are rectangles; the 4 m one is also a square", "Both are squares", "Both are rhombuses only", "Neither is a rectangle"], cl, `4 right angles → rectangle; 4 equal sides too → square.`, 252),
      Q(`What is the name of a quadrilateral with 0 right angles and 4 sides of equal length?`, ["Rhombus", "Square", "Rectangle", "Triangle"], cl, `4 equal sides without right angles is a rhombus.`, 252),
      Q(`Why is a rhombus not always a square?`, ["A rhombus may not have 4 right angles", "A rhombus has 5 sides", "A rhombus has no equal sides", "It always is a square"], cl, `A square needs 4 equal sides AND 4 right angles.`, 252),
      Q(`Hannah welds a metal pattern of quadrilaterals with 4 equal sides and slanted corners. How can she explain it is a rhombus and not a square?`, ["Its 4 sides are equal, but its angles are not right angles", "It has 3 sides", "Its sides are all different", "It has curved sides"], cl, `Equal sides without square corners make a rhombus.`, 252)
    ]),

    "g3/13-4": L("13-4", "Draw Quadrilaterals with Specific Attributes", "Draw Quadrilaterals", "3134", "pp. 255–258",
      { a: "#7c3aed", b: "#c4b5fd", soft: "#f5f0ff", ink: "#3b0764" }, "📐", "I can draw quadrilaterals with given attributes.", [
      Q(`You must draw 2 different quadrilaterals that are NOT rectangles. Which attributes must they have?`, ["4 sides and not 4 right angles", "4 sides and 4 right angles", "3 sides", "4 equal sides and 4 right angles"], dr, `A quadrilateral that is not a rectangle cannot have 4 right angles.`, 256),
      Q(`Which shape is a quadrilateral that is NOT a rectangle?${poly([[20, 0], [100, 0], [80, 40], [0, 40]], ["4 cm", "3 cm", "4 cm", "3 cm"])}`, ["This parallelogram", "A square", "A 2 by 3 rectangle", "A triangle"], dr, `It has 4 sides and no right angles.`, 256),
      Q(`Which description matches a quadrilateral with only 1 pair of opposite sides the same length?`, ["A trapezoid with equal slanted sides", "A square", "A rectangle", "A rhombus"], dr, `A trapezoid like this has only its slanted sides equal.`, 256),
      Q(`What are important attributes to include when describing a shape?`, ["Number of sides, equal sides and right angles", "Its color", "Its position on the page", "Its name only"], dr, `Sides and angles describe a shape.`, 257),
      Q(`Which shape has 4 right angles?`, ["A rectangle", "A rhombus with slanted sides", "A parallelogram", "A trapezoid"], dr, `Rectangles (and squares) have 4 right angles.`, 257),
      Q(`A rhombus with 4 right angles is a…`, ["square", "triangle", "trapezoid", "pentagon"], cl, `4 equal sides and 4 right angles make a square.`, 257),
      Q(`Which quadrilateral has 0 sides of equal length and 0 right angles?`, ["A shape with 4 different slanted sides", "A square", "A rectangle", "A rhombus"], dr, `None of its sides are equal and no corner is square.`, 257),
      Q(`Which shape has no right angles and 2 pairs of opposite sides of equal length?`, ["A parallelogram that is not a rectangle", "A square", "A rectangle", "A triangle"], dr, `A slanted parallelogram has 2 pairs of equal opposite sides and no right angles.`, 257),
      Q(`Which shape has 4 sides of equal length?`, ["A rhombus", "A rectangle that is 5 by 3", "A trapezoid", "A kite with 2 pairs of different sides"], cl, `A rhombus has 4 equal sides (a square does too).`, 257),
      Q(`Which shape is neither a rectangle nor a rhombus?`, ["A trapezoid", "A square", "A 4 by 2 rectangle", "A rhombus"], dr, `A trapezoid has no 4 right angles and no 4 equal sides.`, 257),
      Q(`Hannah's bridge support has 2 pairs of opposite sides of equal length and 4 right angles. What is it?`, ["A rectangle", "A rhombus with slanted sides", "A trapezoid", "A triangle"], dr, `4 right angles and 2 pairs of equal sides make a rectangle.`, 258),
      Q(`Which polygon has 6 sides with opposite sides of equal length?`, ["A hexagon", "A pentagon", "A quadrilateral", "A triangle"], pg, `A 6-sided polygon is a hexagon.`, 258),
      Q(`What tool could you use to draw a right angle if you do not have a ruler?`, ["The corner of a sheet of paper", "A circle", "A coin", "A string"], dr, `A paper corner is a square corner.`, 256),
      Q(`Which drawing matches "exactly 1 pair of opposite sides equal and no right angles"?${poly([[25, 0], [75, 0], [100, 50], [0, 50]])}`, ["This trapezoid", "A square", "A rectangle", "A rhombus"], dr, `Only the two slanted sides are equal, and no corner is square.`, 258),
      Q(`How can you use attributes to draw a quadrilateral?`, ["List the sides and angles it needs, then draw with a ruler", "Draw any 4-sided shape", "Draw a circle first", "Copy any picture"], dr, `Check each attribute as you draw.`, 258)
    ])
  });
})();
