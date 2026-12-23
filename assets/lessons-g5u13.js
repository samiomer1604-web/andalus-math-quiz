/* Grade 5 · Reveal Math · Unit 13: Geometry (Lessons 13-1 to 13-6)
   Questions follow the lesson PowerPoints (Student Edition Vol. 2, pp. 197–222). First choice is correct (shuffled on screen). */
(function () {
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) => ({ num, grade: 5, topic: 13, title, short, pin, pages, theme, icon, goal, questions });
  const cp = M("Reading ordered pairs", `Start at the origin (0, 0). The first number (x) tells how far right; the second (y) tells how far up. Order matters!`, `4 right, 5 up`, [`x = 4, y = 5`, `(4, 5)`], "(4, 5)");
  const plotM = M("Plotting points", `From the origin move right by the x-coordinate, then up by the y-coordinate. A point with x = 0 is on the y-axis; with y = 0 it is on the x-axis.`, `(2, 5)`, [`2 right`, `5 up`], "(2, 5)");
  const graphM = M("Graphs of real situations", `Each point pairs two quantities, e.g. (time, height). Rising points = increase, flat = no change, falling = decrease.`, `(2, 4) on a time–height graph`, [`At 2 seconds`, `height 4 ft`], "4 ft at 2 s");
  const triM = M("Classifying triangles", `By sides: equilateral (3 equal), isosceles (at least 2 equal), scalene (none equal). By angles: acute (all < 90°), right (one 90°), obtuse (one > 90°).`, `45°, 45°, 90°`, [`One right angle`, `Right isosceles`], "right");
  const quadM = M("Quadrilateral properties", `Parallelogram: 2 pairs of parallel sides. Rectangle: parallelogram with 4 right angles. Rhombus: parallelogram with 4 equal sides. Square: both. Trapezoid: exactly 1 pair of parallel sides.`, `4 equal sides, no right angles`, [`2 parallel pairs`, `Rhombus`], "rhombus");
  const hierM = M("Quadrilateral hierarchy", `Every square is a rectangle and a rhombus; every rectangle and rhombus is a parallelogram; trapezoids have exactly 1 parallel pair, so they are not parallelograms.`, `A square is a rectangle`, [`4 right angles`, `Always`], "always");
  Object.assign(window.LESSONS, {
    "g5/13-1": L("13-1", "Understand the Coordinate Plane", "The Coordinate Plane", "5131", "pp. 197–200",
      { a: "#2f80ed", b: "#56ccf2", soft: "#eaf4fe", ink: "#123e75" }, "🗺️", "I can read an ordered pair and use it to describe a point on a grid.", [
      Q(`${G3.coord(6,[[4,4,"W"],[2,6,"X"],[3,1,"Y"],[5,0,"Z"]])}What ordered pair names point W?`, [`(4, 4)`, `(4, 0)`, `(0, 4)`, `(5, 4)`], cp, `4 right, 4 up.`, 199),
      Q(`${G3.coord(6,[[4,4,"W"],[2,6,"X"],[3,1,"Y"],[5,0,"Z"]])}What ordered pair names point X?`, [`(2, 6)`, `(6, 2)`, `(2, 2)`, `(6, 6)`], cp, `2 right, 6 up.`, 199),
      Q(`${G3.coord(6,[[4,4,"W"],[2,6,"X"],[3,1,"Y"],[5,0,"Z"]])}What ordered pair names point Y?`, [`(3, 1)`, `(1, 3)`, `(3, 3)`, `(1, 1)`], cp, `3 right, 1 up.`, 199),
      Q(`${G3.coord(6,[[4,4,"W"],[2,6,"X"],[3,1,"Y"],[5,0,"Z"]])}Point Z is at (5, 0). Where does it lie?`, [`On the x-axis`, `On the y-axis`, `At the origin`, `Above the x-axis`], cp, `y = 0 means on the x-axis.`, 199),
      Q(`What are the coordinates of the origin?`, [`(0, 0)`, `(1, 1)`, `(0, 1)`, `(1, 0)`], cp, `The origin is where the axes meet.`, 199),
      Q(`Which ordered pair is 6 right and 2 up from the origin?`, [`(6, 2)`, `(2, 6)`, `(6, 6)`, `(8, 0)`], cp, `x first, then y.`, 198),
      Q(`In the ordered pair (5, 3), which number is the x-coordinate?`, [`5`, `3`, `8`, `Both`], cp, `The first coordinate is x.`, 198),
      Q(`What is the y-coordinate of (8, 9)?`, [`9`, `8`, `17`, `1`], cp, `The second coordinate is y.`, 199),
      Q(`Which ordered pair is 3 right and 9 up?`, [`(3, 9)`, `(9, 3)`, `(3, 3)`, `(12, 0)`], cp, `Right 3 → x = 3; up 9 → y = 9.`, 199),
      Q(`${G3.coord(6,[[3,3,"A"],[5,2,"B"],[2,1,"C"],[4,5,"D"]])}Charlie's scavenger hunt: where is stop B?`, [`(5, 2)`, `(2, 5)`, `(5, 5)`, `(3, 3)`], cp, `5 right, 2 up.`, 199),
      Q(`${G3.coord(6,[[3,3,"A"],[5,2,"B"],[2,1,"C"],[4,5,"D"]])}Which stop is farthest above the x-axis?`, [`D (4, 5)`, `A (3, 3)`, `B (5, 2)`, `C (2, 1)`], cp, `D has the greatest y-coordinate.`, 199),
      Q(`Start at A (3, 3) and move 2 units left. Where are you?`, [`(1, 3)`, `(5, 3)`, `(3, 1)`, `(3, 5)`], cp, `Left changes x: 3 − 2 = 1.`, 200),
      Q(`What point is 2 units directly above A (3, 3)?`, [`(3, 5)`, `(5, 3)`, `(3, 1)`, `(5, 5)`], cp, `Up changes y: 3 + 2 = 5.`, 200),
      Q(`Which axis contains every point whose x-coordinate is 0?`, [`The y-axis`, `The x-axis`, `Neither`, `Both`], cp, `x = 0 means no steps right.`, 200),
      Q(`Charlie says D is at (5, 4), but D is 4 right and 5 up. Why do his friends miss the stop?`, [`He swapped the order: D is (4, 5)`, `He is right`, `D is at (9, 0)`, `D is at (5, 5)`], cp, `x (right) comes first.`, 200)
    ]),

    "g5/13-2": L("13-2", "Plot Ordered Pairs on the Coordinate Plane", "Plot Ordered Pairs", "5132", "pp. 201–204",
      { a: "#ff7a45", b: "#ffc53d", soft: "#fff4e6", ink: "#7a2e0e" }, "📍", "I can plot and label points using their ordered pairs.", [
      Q(`Sam lives at (2, 1). The school is at (5, 5). How far right and how far up must he travel?`, [`3 right, 4 up`, `5 right, 5 up`, `4 right, 3 up`, `2 right, 1 up`], plotM, `5 − 2 = 3 right; 5 − 1 = 4 up.`, 202),
      Q(`The park is at (2, 5). Sam lives at (2, 1). Which is directly above Sam's house?`, [`The park`, `Jeremy's house at (5, 1)`, `The school at (5, 5)`, `The origin`], plotM, `Same x-coordinate, greater y.`, 202),
      Q(`Start at (10, 5) and move 4 up. Where are you?`, [`(10, 9)`, `(14, 5)`, `(10, 1)`, `(6, 5)`], plotM, `Up adds to y.`, 202),
      Q(`Start at (3, 9) and move 3 right. Where are you?`, [`(6, 9)`, `(3, 12)`, `(0, 9)`, `(6, 12)`], plotM, `Right adds to x.`, 202),
      Q(`Start at (4, 8) and move 2 right. Where are you?`, [`(6, 8)`, `(4, 10)`, `(2, 8)`, `(6, 10)`], plotM, `4 + 2 = 6.`, 202),
      Q(`To plot the playground at (4, 6), what do you do from the origin?`, [`4 right, 6 up`, `6 right, 4 up`, `4 up, 6 right`, `10 right`], plotM, `Right by x, up by y.`, 203),
      Q(`Where is R (0, 0)?`, [`At the origin`, `On the x-axis at 1`, `On the y-axis at 1`, `Nowhere`], plotM, `(0, 0) is the origin.`, 203),
      Q(`To plot S (4, 0), what do you do?`, [`4 right, 0 up`, `4 up`, `0 right, 4 up`, `4 right, 4 up`], plotM, `y = 0: stay on the x-axis.`, 203),
      Q(`Start at (9, 1) and move 3 right. Where are you?`, [`(12, 1)`, `(9, 4)`, `(6, 1)`, `(12, 4)`], plotM, `9 + 3 = 12.`, 203),
      Q(`Start at (1, 3) and move 2 up. Where are you?`, [`(1, 5)`, `(3, 3)`, `(1, 1)`, `(3, 5)`], plotM, `3 + 2 = 5.`, 203),
      Q(`Plot T at (0, 6). Which axis contains T?`, [`The y-axis`, `The x-axis`, `Neither`, `Both`], plotM, `x = 0.`, 203),
      Q(`Plot (1, 3) and (1, 6). How long is the vertical side between them?`, [`3 units`, `6 units`, `2 units`, `9 units`], plotM, `6 − 3 = 3.`, 204),
      Q(`Plot (1, 6) and (5, 6). How long is the horizontal side?`, [`4 units`, `6 units`, `5 units`, `1 unit`], plotM, `5 − 1 = 4.`, 204),
      Q(`Three corners of a rectangle are (1, 3), (1, 6) and (5, 6). Where is the fourth corner?`, [`(5, 3)`, `(3, 5)`, `(5, 1)`, `(6, 3)`], plotM, `Line up with x = 5 and y = 3.`, 204),
      Q(`A student plots S (4, 0) by moving 4 units up from the origin. Where does the point belong?`, [`4 units right on the x-axis`, `4 units up on the y-axis`, `At (4, 4)`, `At the origin`], plotM, `The first coordinate moves right.`, 204)
    ]),

    "g5/13-3": L("13-3", "Represent Problems on a Coordinate Plane", "Graph Real Situations", "5133", "pp. 205–208",
      { a: "#00b894", b: "#55efc4", soft: "#e6fbf5", ink: "#0b5b47" }, "🛗", "I can plot paired data and explain what points mean in a real situation.", [
      Q(`An elevator starts at floor 0 and rises 5 floors each minute. When will it reach floor 30?`, [`After 6 minutes`, `After 5 minutes`, `After 30 minutes`, `After 25 minutes`], graphM, `30 ÷ 5 = 6.`, 206),
      Q(`Which ordered pair shows the elevator at floor 15 (minutes, floor)?`, [`(3, 15)`, `(15, 3)`, `(5, 15)`, `(3, 5)`], graphM, `15 ÷ 5 = 3 minutes.`, 206),
      Q(`Which ordered pair shows 2 days and 8 miles (days, miles)?`, [`(2, 8)`, `(8, 2)`, `(2, 2)`, `(10, 0)`], graphM, `Days first, miles second.`, 206),
      Q(`Start at (9, 8) and move 2 up. Where are you?`, [`(9, 10)`, `(11, 8)`, `(9, 6)`, `(7, 8)`], graphM, `8 + 2 = 10.`, 206),
      Q(`${G3.coord(7,[[0,7],[1,5],[2,4],[3,3],[4,2],[5,1]])}A slide: (time in s, height in ft). What is the starting height?`, [`7 ft`, `0 ft`, `5 ft`, `1 ft`], graphM, `At 0 seconds the point is (0, 7).`, 207),
      Q(`${G3.coord(7,[[0,7],[1,5],[2,4],[3,3],[4,2],[5,1]])}Which point shows the height at 2 seconds?`, [`(2, 4)`, `(4, 2)`, `(2, 5)`, `(1, 5)`], graphM, `Go to x = 2 and read y = 4.`, 207),
      Q(`${G3.coord(7,[[0,7],[1,5],[2,4],[3,3],[4,2],[5,1]])}How long does it take to reach 1 foot?`, [`5 seconds`, `1 second`, `6 seconds`, `4 seconds`], graphM, `(5, 1).`, 207),
      Q(`${G3.coord(7,[[0,7],[1,5],[2,4],[3,3],[4,2],[5,1]])}How much does the height drop in the first second?`, [`2 ft`, `1 ft`, `5 ft`, `7 ft`], graphM, `7 − 5 = 2.`, 207),
      Q(`${G3.coord(7,[[0,7],[1,5],[2,4],[3,3],[4,2],[5,1]])}How much does the height drop from 1 to 5 seconds?`, [`4 ft`, `5 ft`, `6 ft`, `1 ft`], graphM, `5 − 1 = 4.`, 207),
      Q(`Which ordered pair shows 9 days and 1 mile?`, [`(9, 1)`, `(1, 9)`, `(9, 9)`, `(10, 0)`], graphM, `(days, miles).`, 207),
      Q(`Poppy's plant started at 14 inches. Which point (week, height) represents the start?`, [`(0, 14)`, `(14, 0)`, `(1, 14)`, `(14, 14)`], graphM, `Week 0, height 14.`, 208),
      Q(`In Week 6 the plant was 32 inches tall. How much had it grown since 14 inches?`, [`18 inches`, `46 inches`, `26 inches`, `16 inches`], graphM, `32 − 14 = 18.`, 208),
      Q(`The plant grew from 22 to 28 inches between Weeks 4 and 5. What was the increase?`, [`6 inches`, `50 inches`, `4 inches`, `1 inch`], graphM, `28 − 22 = 6.`, 208),
      Q(`Two points in a row on a growth graph have the same height. What does that show?`, [`No growth between those weeks`, `Fast growth`, `The plant shrank`, `A mistake`], graphM, `A flat part means no change.`, 207),
      Q(`On a graph of (time in s, height in ft), what does the point (2, 4) tell you?`, [`At 2 seconds the height is 4 ft`, `At 4 seconds the height is 2 ft`, `2 + 4 = 6 ft`, `The height is 2 ft`], graphM, `x = time, y = height.`, 208)
    ]),

    "g5/13-4": L("13-4", "Classify Triangles by Properties", "Classify Triangles", "5134", "pp. 209–212",
      { a: "#7c5cff", b: "#b39dff", soft: "#f1ecff", ink: "#3b2a8a" }, "🔺", "I can classify triangles by side lengths and angle measures.", [
      Q(`A triangle has three equal sides and three 60° angles. Which names describe it?`, [`Equilateral and acute`, `Equilateral and right`, `Scalene and acute`, `Isosceles and obtuse only`], triM, `3 equal sides; all angles less than 90°.`, 210),
      Q(`Can a right triangle be equilateral?`, [`No: an equilateral triangle's angles are all 60°`, `Yes, always`, `Sometimes`, `Only if it is big`], triM, `A right angle is 90°, not 60°.`, 210),
      Q(`Classify a triangle with angles 22°, 38°, 120°.`, [`Obtuse`, `Acute`, `Right`, `Equilateral`], triM, `120° > 90°.`, 210),
      Q(`Classify a triangle with sides 11, 12 and 13 cm.`, [`Scalene`, `Isosceles`, `Equilateral`, `Right`], triM, `No sides are equal.`, 210),
      Q(`Classify a triangle with angles 65°, 65°, 50°.`, [`Acute`, `Obtuse`, `Right`, `Straight`], triM, `All angles are less than 90°.`, 210),
      Q(`Classify a triangle with angles 25°, 65°, 90°.`, [`Right`, `Acute`, `Obtuse`, `Equilateral`], triM, `One 90° angle.`, 210),
      Q(`Classify a triangle with sides 6, 6 and 9 cm.`, [`Isosceles`, `Scalene`, `Equilateral`, `Obtuse only`], triM, `Two equal sides.`, 210),
      Q(`Classify a triangle with angles 45°, 45°, 90°.`, [`Right`, `Acute`, `Obtuse`, `Equilateral`], triM, `One right angle.`, 211),
      Q(`Classify a triangle with angles 30°, 40°, 110°.`, [`Obtuse`, `Acute`, `Right`, `Isosceles`], triM, `110° > 90°.`, 211),
      Q(`Classify a triangle with sides 7, 9 and 10 cm.`, [`Scalene`, `Isosceles`, `Equilateral`, `Right`], triM, `All sides different.`, 211),
      Q(`Classify a triangle with sides 8, 8 and 8 cm.`, [`Equilateral`, `Scalene`, `Right`, `Obtuse`], triM, `All three sides equal.`, 211),
      Q(`What do two matching tick marks on a triangle's sides tell you?`, [`Those two sides are equal in length`, `They are parallel`, `They are right angles`, `They are the longest sides`], triM, `Tick marks show equal lengths.`, 211),
      Q(`How many pairs of equal sides does a scalene triangle have?`, [`None`, `One`, `Two`, `Three`], triM, `Scalene: no equal sides.`, 212),
      Q(`Tina says an equilateral triangle cannot be isosceles. Is she correct?`, [`No: it has at least 2 equal sides, so it is also isosceles`, `Yes`, `Only if it is right`, `Only if it is obtuse`], triM, `Isosceles means at least two equal sides.`, 212),
      Q(`How can a triangle belong to more than one category?`, [`It can be named by its sides and by its angles`, `It can't`, `Only right triangles can`, `By changing its size`], triM, `E.g. a right isosceles triangle.`, 209)
    ]),

    "g5/13-5": L("13-5", "Properties of Quadrilaterals", "Quadrilateral Properties", "5135", "pp. 213–216",
      { a: "#ff5a5f", b: "#ff9a9e", soft: "#ffeef0", ink: "#7a1d24" }, "🔷", "I can use side and angle markings to identify quadrilaterals.", [
      Q(`Start with segment AB. Add three sides so both pairs of opposite sides are parallel. What do you make?`, [`A parallelogram`, `A trapezoid`, `A triangle`, `A kite`], quadM, `2 pairs of parallel sides.`, 214),
      Q(`What properties must every square have?`, [`4 equal sides and 4 right angles`, `4 equal sides only`, `4 right angles only`, `1 pair of parallel sides`], quadM, `Square = rectangle + rhombus.`, 214),
      Q(`Would four equal sides alone guarantee a square?`, [`No: a rhombus has 4 equal sides without right angles`, `Yes`, `Only if it is large`, `Only if it is red`], quadM, `Right angles are needed too.`, 214),
      Q(`How many pairs of parallel sides does a rhombus have?`, [`2`, `1`, `0`, `4`], quadM, `A rhombus is a parallelogram.`, 214),
      Q(`Is a triangle a quadrilateral?`, [`No`, `Yes`, `Sometimes`, `Only right triangles`], quadM, `A quadrilateral has 4 sides.`, 214),
      Q(`Can a square have an obtuse angle?`, [`No`, `Yes`, `Sometimes`, `Only when turned`], quadM, `All its angles are 90°.`, 214),
      Q(`Which quadrilateral has two parallel pairs and four equal sides but no right angles?`, [`Rhombus`, `Square`, `Rectangle`, `Trapezoid`], quadM, `Equal sides without right angles.`, 214),
      Q(`How many pairs of parallel sides does a trapezoid have in these lessons?`, [`Exactly one pair`, `Two pairs`, `None`, `At least two`], quadM, `Exactly one pair.`, 214),
      Q(`Can a parallelogram have four right angles?`, [`Yes: then it is a rectangle`, `No`, `Only if it is a trapezoid`, `Never`], quadM, `Rectangles are parallelograms.`, 214),
      Q(`How many right angles does a square have?`, [`4`, `2`, `1`, `0`], quadM, `Every angle is 90°.`, 215),
      Q(`Must a rhombus have right angles?`, [`No`, `Yes`, `Exactly two`, `Exactly one`], quadM, `Only squares among rhombuses do.`, 215),
      Q(`Must all rectangles have four equal sides?`, [`No`, `Yes`, `Only long ones`, `Only small ones`], quadM, `Only squares do.`, 215),
      Q(`Sam draws a window with four right angles. Its width and height differ. What shape is it?`, [`Rectangle`, `Square`, `Rhombus`, `Trapezoid`], quadM, `Right angles but sides not all equal.`, 215),
      Q(`What property does a square have that some rhombuses lack?`, [`Four right angles`, `Four equal sides`, `Two parallel pairs`, `Four sides`], quadM, `All rhombuses have equal sides; not all have right angles.`, 216),
      Q(`A square is turned to stand on one corner. A student says it is no longer a square. Is that right?`, [`No: turning doesn't change its sides or angles`, `Yes`, `It becomes a trapezoid`, `It becomes a rectangle only`], quadM, `Properties stay the same when a shape is turned.`, 216)
    ]),

    "g5/13-6": L("13-6", "Classify Quadrilaterals by Properties", "Quadrilateral Hierarchy", "5136", "pp. 219–222",
      { a: "#ff9f1c", b: "#ffd166", soft: "#fff6e0", ink: "#7a4a00" }, "🧩", "I can organize quadrilaterals into groups and explain which groups overlap.", [
      Q(`Why are squares placed in the overlap of rhombuses and rectangles?`, [`They have 4 equal sides and 4 right angles`, `They are not quadrilaterals`, `They have 1 parallel pair`, `They have no right angles`], hierM, `They meet both definitions.`, 220),
      Q(`Is a trapezoid a parallelogram?`, [`Never: it has exactly one pair of parallel sides`, `Always`, `Sometimes`, `Only if it is a square`], hierM, `Parallelograms need 2 pairs.`, 220),
      Q(`Is a square a rhombus?`, [`Always`, `Never`, `Sometimes`, `Only if it is turned`], hierM, `A square has 4 equal sides.`, 220),
      Q(`Can a rhombus also be a rectangle?`, [`Yes, when it has 4 right angles: a square`, `No, never`, `Only if it is a trapezoid`, `Yes, always`], hierM, `That rhombus is a square.`, 220),
      Q(`A square is a rectangle.`, [`Always`, `Sometimes`, `Never`, `Only if large`], hierM, `4 right angles.`, 221),
      Q(`A rhombus is a square.`, [`Sometimes`, `Always`, `Never`, `Only if small`], hierM, `Only when it has right angles.`, 221),
      Q(`A rectangle is a trapezoid.`, [`Never`, `Always`, `Sometimes`, `Only if long`], hierM, `A rectangle has 2 parallel pairs, not exactly 1.`, 221),
      Q(`A parallelogram is a rectangle.`, [`Sometimes`, `Always`, `Never`, `Only if it is a trapezoid`], hierM, `Only when it has 4 right angles.`, 221),
      Q(`A trapezoid is a quadrilateral.`, [`Always`, `Sometimes`, `Never`, `Only if it has right angles`], hierM, `It has 4 sides.`, 221),
      Q(`A square is a parallelogram.`, [`Always`, `Sometimes`, `Never`, `Only if turned`], hierM, `2 pairs of parallel sides.`, 221),
      Q(`A rectangle is a rhombus.`, [`Sometimes`, `Always`, `Never`, `Only if it is a trapezoid`], hierM, `Only when all sides are equal (a square).`, 221),
      Q(`Hanna cuts four-sided sheets with two pairs of parallel sides. Which group includes all of them?`, [`Parallelograms`, `Squares`, `Trapezoids`, `Rhombuses`], hierM, `Two parallel pairs.`, 221),
      Q(`Which quadrilaterals always have four right angles?`, [`Rectangles and squares`, `Rhombuses and squares`, `Trapezoids`, `All parallelograms`], hierM, `Rectangles, including squares.`, 222),
      Q(`Which two groups always have four equal sides?`, [`Squares and rhombuses`, `Rectangles and squares`, `Trapezoids and rhombuses`, `Parallelograms and rectangles`], hierM, `Rhombuses, including squares.`, 222),
      Q(`A student says a rectangle cannot be a rhombus. Can one shape belong to both groups?`, [`Yes: a square is both`, `No, never`, `Only trapezoids can`, `Only triangles can`], hierM, `Squares are rectangles and rhombuses.`, 222)
    ])
  });
})();
