/* Grade 4 · Reveal Math · Unit 14: Geometric Figures (Lessons 14-1 to 14-10)
   Questions follow the Student Edition (Vol. 2, pp. 215–256). First choice is correct (shuffled on screen). */
(function () {
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) =>
    ({ num, grade: 4, topic: 14, title, short, pin, pages, theme, icon, goal, questions });
  const ar = (s) => `<span style="text-decoration:overline">${s}</span>`;

  const lines = M("Points, lines, segments, rays", `A <b>point</b> is a location. A <b>line</b> goes on forever both ways. A <b>line segment</b> has 2 endpoints. A <b>ray</b> has 1 endpoint and goes on forever one way.`, `Arrow at one end only`, [`One endpoint`, `Ray`], "ray");
  const angles = M("Classify angles", `A <b>right</b> angle is ${f(1, 4)} turn (90°). <b>Acute</b> is less than a right angle; <b>obtuse</b> is greater than a right angle but less than a straight angle (180°).`, `An angle of 120°`, [`More than 90°`, `Less than 180°`], "obtuse");
  const protr = M("Using a protractor", `Put the centre on the vertex, line one ray up with 0°, read where the other ray crosses the scale. A circle is 360°.`, `Ray crosses at 45 on the scale that starts at 0`, [`45°`], "45°");
  const pp = M("Parallel and perpendicular", `<b>Parallel</b> lines are always the same distance apart and never meet. <b>Perpendicular</b> lines meet to form right angles.`, `Railway tracks`, [`Never meet`, `Parallel`], "parallel");
  const addAng = M("Adding angle measures", `When an angle is split into parts, the parts add up to the whole angle.`, `Parts 30° and 45°`, [`30 + 45 = 75`], "75°");
  const unk = M("Unknown angles", `Write an equation: part + unknown = whole. A straight line is 180°; a right angle is 90°.`, `x + 70° = 180°`, [`x = 180 − 70`, `x = 110°`], "110°");
  const quads = M("Quadrilaterals", `Trapezoid: exactly 1 pair of parallel sides. Parallelogram: 2 pairs. Rhombus: parallelogram with 4 equal sides. Rectangle: parallelogram with 4 right angles. Square: 4 right angles and 4 equal sides.`, `4 right angles, 4 equal sides`, [`Square`], "square");
  const tris = M("Classify triangles", `By angles: right, acute, obtuse. By sides: equilateral (3 equal), isosceles (at least 2 equal), scalene (none equal).`, `Sides 5, 5, 8 and a 90° angle?`, [`Two equal sides: isosceles`, `Right angle: right`], "right isosceles");
  const sym = M("Line symmetry", `A figure has line symmetry if it can be folded on a line so the two halves match exactly.`, `The letter A`, [`Fold down the middle`, `Halves match`], "symmetrical");

  Object.assign(window.LESSONS, {
    "g4/14-1": L("14-1", "Understand Lines, Line Segments, and Rays", "Lines, Segments & Rays", "4141", "pp. 215–218",
      { a: "#2f80ed", b: "#56ccf2", soft: "#eaf4fe", ink: "#123e75" }, "📍", "I can identify and draw points, lines, line segments and rays.", [
      Q(`What is a point?`, ["A location in space", "A straight path with no end", "A part of a line with two endpoints", "A path with one endpoint"], lines, `A point shows a location and is named with a letter.`, 216),
      Q(`What is a line?`, ["A straight path that continues forever in both directions", "A path with two endpoints", "A path with one endpoint", "A location"], lines, `Line AB has arrows at both ends.`, 216),
      Q(`What is a line segment?`, ["Part of a line with two endpoints", "A line that never ends", "A path with one endpoint", "Two rays that share an endpoint"], lines, `Line segment EF starts at E and ends at F.`, 216),
      Q(`What is a ray?`, ["Part of a line with one endpoint that continues forever in one direction", "A line with two endpoints", "A location in space", "A curved path"], lines, `Ray LK starts at L and goes on through K forever.`, 216),
      Q(`A figure has an endpoint at E and an arrow past F. What is it?`, [`Ray EF`, `Line EF`, `Line segment EF`, `Point F`], lines, `One endpoint and one arrow: a ray, named starting at its endpoint.`, 217),
      Q(`A figure has arrows at both ends through K and L. What is it?`, [`Line KL`, `Ray KL`, `Line segment KL`, `Point K`], lines, `Arrows at both ends: a line.`, 217),
      Q(`A figure has endpoints C and D and no arrows. What is it?`, [`Line segment CD`, `Line CD`, `Ray CD`, `Angle CD`], lines, `Two endpoints: a line segment.`, 217),
      Q(`How is a ray named?`, ["Starting with its endpoint, then another point on it", "With any two points in any order", "With one letter", "With three letters"], lines, `Ray LK: L is the endpoint.`, 216),
      Q(`Marsha says the edge of a desk is an example of a line. What should you say?`, ["It is a line segment: it has two endpoints", "She is right", "It is a ray", "It is a point"], lines, `A desk edge stops at both ends, so it is a line segment, not a line.`, 218),
      Q(`Which real-world object is like a ray?`, ["A beam of light from a torch", "A pencil", "A dot on a map", "The edge of a ruler"], lines, `The light starts at the torch and goes on in one direction.`, 216),
      Q(`Which real-world object is like a point?`, ["A star on a map marking a city", "A long road", "A beam of light", "The edge of a book"], lines, `A point marks a location.`, 216),
      Q(`How many endpoints does a line have?`, ["0", "1", "2", "3"], lines, `A line goes on forever both ways, so it has no endpoints.`, 216),
      Q(`How many endpoints does a ray have?`, ["1", "0", "2", "4"], lines, `A ray has exactly one endpoint.`, 216),
      Q(`Which symbol names line segment EF?`, [ar("EF"), "EF with arrows on both ends", "EF with an arrow on one end", "∠EF"], lines, `A bar over the letters names a line segment.`, 216),
      Q(`Why do we use precise words to describe geometric figures?`, ["So everyone knows exactly which figure is meant", "To make it longer", "Because all figures are the same", "It doesn't matter"], lines, `A line, a segment and a ray are different figures with different properties.`, 216)
    ]),

    "g4/14-2": L("14-2", "Classify Angles", "Classify Angles", "4142", "pp. 219–222",
      { a: "#ff7a45", b: "#ffc53d", soft: "#fff4e6", ink: "#7a2e0e" }, "📐", "I can classify angles as right, acute or obtuse.", [
      Q(`How is an angle formed?`, ["Two rays share the same endpoint", "Two lines never meet", "A line has two endpoints", "Two points are joined"], angles, `The shared endpoint is the vertex.`, 220),
      Q(`What is the amount of rotation in a right angle?`, [`${f(1, 4)} of a whole circle`, `${f(1, 2)} of a circle`, "A whole circle", `${f(3, 4)} of a circle`], angles, `A right angle is a quarter turn (90°).`, 220),
      Q(`An angle measures less than a right angle. What kind is it?`, ["Acute", "Obtuse", "Right", "Straight"], angles, `Acute angles are smaller than 90°.`, 220),
      Q(`An angle measures more than a right angle but less than a straight angle. What kind is it?`, ["Obtuse", "Acute", "Right", "Straight"], angles, `Obtuse angles are between 90° and 180°.`, 220),
      Q(`Which angle is obtuse?`, ["130°", "45°", "90°", "10°"], angles, `130° is greater than 90°.`, 221),
      Q(`Which angle is acute?`, ["35°", "90°", "120°", "175°"], angles, `35° is less than 90°.`, 221),
      Q(`The corner of a sheet of paper forms which angle?`, ["A right angle", "An acute angle", "An obtuse angle", "A straight angle"], angles, `Paper corners are square: right angles.`, 221),
      Q(`A robot turns less than a quarter turn. What type of angle describes the turn?`, ["Acute", "Obtuse", "Right", "Straight"], angles, `Less than ${f(1, 4)} turn is less than a right angle.`, 222),
      Q(`Two rays go in opposite directions from the same endpoint. How does this angle compare with a ${f(1, 2)} turn?`, [`It is equal to a ${f(1, 2)} turn`, `It is less than a ${f(1, 2)} turn`, `It is greater than a ${f(1, 2)} turn`, "It is a right angle"], angles, `A straight angle is a half turn: 180°.`, 222),
      Q(`What is ∠PQR if the rays open wider than a right angle?`, ["Obtuse", "Acute", "Right", "A line"], angles, `Wider than a square corner → obtuse.`, 220),
      Q(`What does the small square drawn at a vertex mean?`, ["The angle is a right angle", "The angle is acute", "The angle is obtuse", "The rays are equal"], angles, `The square symbol marks 90°.`, 220),
      Q(`How many right angles make a full turn?`, ["4", "2", "1", "360"], angles, `4 quarter turns = 1 whole turn.`, 220),
      Q(`Which pair is correct?`, ["Acute < right < obtuse", "Obtuse < right < acute", "Right < acute < obtuse", "Acute = obtuse"], angles, `In size: acute < 90° < obtuse.`, 220),
      Q(`The hands of a clock at 3:00 make which angle?`, ["A right angle", "An acute angle", "An obtuse angle", "A straight angle"], angles, `At 3:00 the hands are a quarter turn apart.`, 220),
      Q(`The hands of a clock at 1:00 make which angle?`, ["An acute angle", "A right angle", "An obtuse angle", "A straight angle"], angles, `1:00 is less than a quarter turn apart.`, 220)
    ]),

    "g4/14-3": L("14-3", "Draw and Measure Angles", "Measure Angles", "4143", "pp. 223–226",
      { a: "#7c5cff", b: "#b197fc", soft: "#f1edff", ink: "#3b1f8f" }, "📏", "I can measure and draw angles using a protractor.", [
      Q(`What is the unit for measuring angles?`, ["Degrees (°)", "Centimeters", "Square units", "Inches"], protr, `Angles are measured in degrees.`, 224),
      Q(`How many degrees are in a full circle?`, ["360°", "180°", "90°", "100°"], protr, `A circle is 360°; a 1° angle is ${f(1, 360)} of a circle.`, 224),
      Q(`What tool do you use to measure an angle?`, ["A protractor", "A ruler", "A compass for directions", "A scale"], protr, `A protractor measures degrees.`, 224),
      Q(`Where do you place the centre of the protractor?`, ["On the vertex (endpoint) of the angle", "On the end of a ray", "Anywhere on the angle", "On the arrow"], protr, `The centre mark goes on the vertex.`, 224),
      Q(`After placing the protractor, what do you line up with 0°?`, ["One ray of the angle", "The vertex", "Both rays", "The arrow"], protr, `One ray on 0°, then read where the other ray crosses.`, 224),
      Q(`A ray lines up with 0° and the other crosses the scale at 60. What is the angle?`, ["60°", "120°", "30°", "600°"], protr, `Read the same scale that starts at 0: 60°.`, 224),
      Q(`Alex drew an obtuse angle. Which could be its measure?`, ["127°", "34°", "90°", "78°"], protr, `Obtuse angles are greater than 90°.`, 226),
      Q(`Erica says an angle that crosses at 152 on the outer scale and 28 on the inner scale is 28°, but the angle is wide. What went wrong?`, ["She read the wrong scale; the angle is 152°", "Nothing", "Protractors can't measure wide angles", "The angle is 180°"], protr, `Use the scale that starts at 0 on the ray you lined up. A wide angle must be more than 90°.`, 226),
      Q(`Which is the best estimate for an angle that looks a little less than a right angle?`, ["80°", "150°", "20°", "180°"], protr, `A bit less than 90°.`, 225),
      Q(`To draw a 58° angle, what do you draw first?`, ["A ray, then put the protractor's centre on its endpoint", "A circle", "Two parallel lines", "A 90° angle"], protr, `Draw a ray, place the centre at the endpoint, mark 58, then join.`, 225),
      Q(`An angle measures 95°. What type is it?`, ["Obtuse", "Acute", "Right", "Straight"], protr, `95° > 90°.`, 225),
      Q(`An angle measures 30°. What type is it?`, ["Acute", "Obtuse", "Right", "Straight"], protr, `30° < 90°.`, 225),
      Q(`An angle measures 104°. What type is it?`, ["Obtuse", "Acute", "Right", "Straight"], protr, `104° > 90°.`, 225),
      Q(`Why does a protractor have two scales?`, ["So you can measure angles that open either to the left or right", "One is in centimeters", "One is for circles only", "To double the angle"], protr, `Always use the scale that starts at 0 on your first ray.`, 224),
      Q(`A straight angle measures…`, ["180°", "90°", "360°", "100°"], protr, `Half a circle: 360 ÷ 2 = 180°.`, 224)
    ]),

    "g4/14-4": L("14-4", "Understand Parallel and Perpendicular Lines", "Parallel & Perpendicular", "4144", "pp. 227–230",
      { a: "#00b894", b: "#55efc4", soft: "#e8fbf4", ink: "#0b4f3c" }, "🛣️", "I can identify parallel and perpendicular lines.", [
      Q(`Main Street and Elm Drive are always the same distance apart and never cross. What are they?`, ["Parallel", "Perpendicular", "Intersecting at a right angle", "Rays"], pp, `Same distance apart, never meet: parallel.`, 228),
      Q(`Main Street and Pine Road cross to form a right angle. What are they?`, ["Perpendicular", "Parallel", "Neither", "Line segments"], pp, `Lines that meet at right angles are perpendicular.`, 228),
      Q(`Two lines cross but not at a right angle. How are they described?`, ["Intersecting, but not perpendicular", "Parallel", "Perpendicular", "They are the same line"], pp, `They meet, so not parallel; no right angle, so not perpendicular.`, 229),
      Q(`Which capital letter has both perpendicular and parallel lines?`, ["E", "L", "Z", "O"], pp, `E has parallel arms that are perpendicular to the upright.`, 229),
      Q(`Which capital letter has perpendicular lines but no parallel lines?`, ["L", "E", "H", "Z"], pp, `L has one right angle and no parallel lines.`, 229),
      Q(`Which capital letter has parallel lines but no perpendicular lines?`, ["Z", "L", "T", "E"], pp, `Z's top and bottom are parallel; the diagonal is not perpendicular.`, 229),
      Q(`What symbol means "is perpendicular to"?`, ["⊥", "∥", "=", "∠"], pp, `⊥ means perpendicular; ∥ means parallel.`, 228),
      Q(`Lindsey says a bookshelf has only parallel line segments. What should you say?`, ["The sides meet the shelves at right angles, so it also has perpendicular segments", "She is right", "It has no line segments", "It has only perpendicular segments"], pp, `Shelves are parallel to each other, but perpendicular to the sides.`, 230),
      Q(`Which real-world object shows parallel lines?`, ["Railway tracks", "The corner of a door", "The letter X", "A clock at 4:00"], pp, `The rails stay the same distance apart.`, 228),
      Q(`Which real-world object shows perpendicular lines?`, ["The corner of a window", "Railway tracks", "A road and a road beside it", "The stripes of a zebra crossing"], pp, `Window corners are right angles.`, 228),
      Q(`Do parallel lines ever intersect?`, ["No", "Yes, once", "Yes, at right angles", "Only if they are long"], pp, `Parallel lines never meet.`, 228),
      Q(`Perpendicular lines always form…`, ["right angles", "acute angles only", "obtuse angles only", "no angles"], pp, `They meet at 90°.`, 228),
      Q(`A rectangle has how many pairs of parallel sides?`, ["2", "1", "0", "4"], pp, `Opposite sides are parallel: 2 pairs.`, 230),
      Q(`Which polygon has both parallel and perpendicular sides?`, ["A rectangle", "A triangle with no right angle", "A circle", "A hexagon drawn without equal sides"], pp, `A rectangle has 2 pairs of parallel sides and 4 right angles.`, 230),
      Q(`What do you look for to decide whether two lines are perpendicular?`, ["A right angle where they meet", "Whether they are the same length", "Whether they never meet", "Whether they are curved"], pp, `Perpendicular means meeting at 90°.`, 228)
    ]),

    "g4/14-5": L("14-5", "Add and Subtract Angle Measures", "Add & Subtract Angles", "4145", "pp. 231–234",
      { a: "#e11d48", b: "#fb7185", soft: "#fff0f3", ink: "#7f1d1d" }, "🍉", "I can add and subtract angle measures.", [
      Q(`A watermelon slice has a 75° angle. Yuma cuts it so the first piece is 40°. What is the angle of the second piece?`, ["35°", "115°", "45°", "75°"], addAng, `40° + ? = 75°, so ? = 35°.`, 232),
      Q(`An angle is split into 35° and 50°. What is the whole angle?`, ["85°", "15°", "75°", "95°"], addAng, `35 + 50 = 85°.`, 233),
      Q(`An angle is split into 60° and 70°. What is the whole angle?`, ["130°", "10°", "120°", "140°"], addAng, `60 + 70 = 130°.`, 233),
      Q(`An angle is partitioned into smaller angles. What is true?`, ["The sum of the smaller angles equals the whole angle", "The smaller angles are always equal", "The whole is smaller than each part", "You subtract the parts"], addAng, `Angle measures are additive.`, 232),
      Q(`Andy wants to cut a 110° orange slice into 45° and 55° pieces. Is that possible?`, ["No, 45° + 55° = 100°, not 110°", "Yes", "No, the pieces must be equal", "Yes, 45 + 55 = 110"], addAng, `45 + 55 = 100, so the pieces would leave out 10°.`, 234),
      Q(`Angles of 64°, x and 55° make a straight angle (180°). What is x?`, ["61°", "119°", "71°", "180°"], unk, `64 + 55 = 119; 180 − 119 = 61°.`, 234),
      Q(`Gabriela splits an obtuse angle into two acute angles. Which could they be?`, ["50° and 60° (whole 110°)", "30° and 40° (whole 70°)", "100° and 20°", "90° and 90°"], addAng, `Two acute parts must add to more than 90° for an obtuse whole.`, 233),
      Q(`Angles ABE = 36°, EBD = 32°, DBF = 28°, FBC = 54°. What is ∠ABC?`, ["150°", "96°", "128°", "180°"], addAng, `36 + 32 + 28 + 54 = 150°.`, 232),
      Q(`A 90° angle is split into two parts. One is 25°. What is the other?`, ["65°", "115°", "75°", "25°"], addAng, `90 − 25 = 65°.`, 233),
      Q(`A 120° angle is split into two equal parts. What is each part?`, ["60°", "240°", "30°", "90°"], addAng, `120 ÷ 2 = 60°.`, 233),
      Q(`Which equation finds the missing part m of an 80° angle with one part 30°?`, ["30° + m = 80°", "m − 30° = 80°", "m = 80° + 30°", "30° × m = 80°"], addAng, `Part + part = whole; m = 50°.`, 232),
      Q(`A right angle is split into 3 parts of 30°, 30° and x. What is x?`, ["30°", "60°", "90°", "120°"], addAng, `90 − 30 − 30 = 30°.`, 233),
      Q(`An angle of 75° is drawn on a protractor. A ray at 40° splits it. What are the two parts?`, ["40° and 35°", "40° and 75°", "35° and 75°", "40° and 115°"], addAng, `From 0 to 40 is 40°; from 40 to 75 is 35°.`, 232),
      Q(`How can you check that two angle parts are correct?`, ["Add them and see if they equal the whole angle", "Multiply them", "Check that they are equal", "Subtract the smaller from 360"], addAng, `Parts must add to the whole.`, 232),
      Q(`Two angles of 45° are put together. What angle do they form?`, ["90°, a right angle", "45°", "180°", "135°"], addAng, `45 + 45 = 90°.`, 233)
    ]),

    "g4/14-6": L("14-6", "Solve Problems Involving Unknown Angle Measures", "Unknown Angles", "4146", "pp. 235–238",
      { a: "#ff9f1c", b: "#ffd60a", soft: "#fff7e0", ink: "#7a4a00" }, "🌸", "I can write and solve equations to find unknown angle measures.", [
      Q(`Two angles form a half turn (180°). One is 68°. What is angle b?`, ["112°", "122°", "248°", "68°"], unk, `b + 68° = 180°, so b = 112°.`, 236),
      Q(`Sunny Street and Desert Avenue form an 83° angle. What is the other angle along the straight street?`, ["97°", "83°", "107°", "263°"], unk, `180 − 83 = 97°.`, 236),
      Q(`What is the combined measure of angles of 55° and 30°?`, ["85°", "25°", "75°", "95°"], unk, `55 + 30 = 85°.`, 237),
      Q(`A right angle and a 55° angle are side by side. What is the combined measure?`, ["145°", "35°", "135°", "155°"], unk, `90 + 55 = 145°.`, 237),
      Q(`Two angles sum to 155°. One is 25°. What is u?`, ["130°", "180°", "120°", "105°"], unk, `u + 25 = 155, so u = 130°.`, 237),
      Q(`Two angles sum to 45°. One is 20°. What is m?`, ["25°", "65°", "35°", "20°"], unk, `45 − 20 = 25°.`, 237),
      Q(`The angles of a rake sum to 72°. One is 36°. What is p?`, ["36°", "108°", "46°", "72°"], unk, `72 − 36 = 36°.`, 237),
      Q(`The angles of a flower sum to 180°. One is 120°. What is m?`, ["60°", "300°", "80°", "120°"], unk, `180 − 120 = 60°.`, 237),
      Q(`A pizza's combined angle is 133°. One part is 47°. What is x?`, ["86°", "180°", "96°", "76°"], unk, `133 − 47 = 86°.`, 238),
      Q(`A robot's total turn is 78°. One part is 46°. What is angle a?`, ["32°", "124°", "42°", "22°"], unk, `78 − 46 = 32°.`, 238),
      Q(`A 65° angle is split in two. The first part is 22°. What is the second?`, ["43°", "87°", "33°", "53°"], unk, `65 − 22 = 43°.`, 238),
      Q(`Which equation finds b when b and 68° make a straight angle?`, ["b + 68° = 180°", "b − 68° = 180°", "b + 68° = 90°", "b × 68° = 180°"], unk, `A straight angle is 180°.`, 236),
      Q(`Which equation finds x when x and 35° make a right angle?`, ["x + 35° = 90°", "x + 35° = 180°", "x − 35° = 90°", "x = 35° + 90°"], unk, `A right angle is 90°; x = 55°.`, 237),
      Q(`Three angles make a straight angle: 50°, 70° and y. What is y?`, ["60°", "120°", "80°", "180°"], unk, `50 + 70 = 120; 180 − 120 = 60°.`, 238),
      Q(`How is finding an unknown angle like other missing-number problems?`, ["You write an equation with part + part = whole and solve it", "You always multiply", "You guess", "It is not like other problems"], unk, `Same strategy as missing addends: subtract the known part from the whole.`, 236)
    ]),

    "g4/14-7": L("14-7", "Classify Polygons", "Classify Quadrilaterals", "4147", "pp. 239–242",
      { a: "#16a34a", b: "#a3e635", soft: "#effbe6", ink: "#14532d" }, "🔷", "I can classify quadrilaterals by their sides and angles.", [
      Q(`A quadrilateral with exactly one pair of parallel sides is a…`, ["trapezoid", "parallelogram", "rectangle", "rhombus"], quads, `Exactly 1 pair of parallel sides: trapezoid.`, 240),
      Q(`A quadrilateral with two pairs of parallel sides is a…`, ["parallelogram", "trapezoid", "kite", "triangle"], quads, `2 pairs of parallel sides: parallelogram.`, 240),
      Q(`A parallelogram with 4 equal sides is a…`, ["rhombus", "rectangle", "trapezoid", "kite"], quads, `4 equal sides: rhombus.`, 240),
      Q(`A parallelogram with 4 right angles and 2 pairs of equal sides is a…`, ["rectangle", "rhombus", "trapezoid", "kite"], quads, `4 right angles: rectangle.`, 240),
      Q(`A parallelogram with 4 right angles and 4 equal sides is a…`, ["square", "rhombus only", "trapezoid", "kite"], quads, `Right angles + equal sides: square.`, 240),
      Q(`Which statement is true about all squares?`, ["All squares have 4 right angles", "All squares have only 1 pair of parallel sides", "All squares have 5 sides", "All squares have no equal sides"], quads, `Squares have 4 sides, 2 pairs of parallel lines, 4 right angles and 4 equal sides.`, 242),
      Q(`Which statement is NOT true about all rectangles?`, ["All rectangles have 4 equal sides", "All rectangles have 4 sides", "All rectangles have 4 right angles", "All rectangles have 2 pairs of parallel sides"], quads, `Only some rectangles (squares) have 4 equal sides.`, 242),
      Q(`Rhonda says all quadrilaterals have parallel and perpendicular lines. What should you say?`, ["Some quadrilaterals have neither parallel nor perpendicular lines", "She is right", "Only triangles do", "All have only parallel lines"], quads, `Some quadrilaterals (like an irregular one) have no parallel or perpendicular sides.`, 242),
      Q(`How are a square and a rhombus the same?`, ["Both have 4 equal sides and 2 pairs of parallel sides", "Both always have 4 right angles", "Both have exactly 1 pair of parallel sides", "They are not alike"], quads, `A square is a special rhombus with right angles.`, 240),
      Q(`How are a square and a rhombus different?`, ["A square must have 4 right angles; a rhombus need not", "A rhombus has more sides", "A square has no parallel sides", "A rhombus has 4 right angles"], quads, `The difference is the angles.`, 240),
      Q(`Are parallelograms also trapezoids (using "exactly one pair of parallel sides")?`, ["No, parallelograms have two pairs", "Yes, always", "Only squares are", "Only rhombuses are"], quads, `With this definition a trapezoid has exactly one pair, so a parallelogram is not one.`, 242),
      Q(`Which shape is always a rectangle?`, ["A square", "A rhombus", "A trapezoid", "A kite"], quads, `A square has 4 right angles, so it is a special rectangle.`, 240),
      Q(`A shape has 4 sides, 2 pairs of parallel sides and no right angles, with all sides equal. What is it?`, ["A rhombus", "A square", "A rectangle", "A trapezoid"], quads, `Equal sides, no right angles: rhombus.`, 240),
      Q(`How can parallel and perpendicular lines help classify quadrilaterals?`, ["Count pairs of parallel sides and look for right angles", "Measure only the area", "Count the vertices only", "They can't help"], quads, `These attributes separate trapezoids, parallelograms, rectangles, rhombuses and squares.`, 240),
      Q(`Why is precise vocabulary important when classifying figures?`, ["Each name has an exact meaning based on attributes", "All quadrilaterals have the same name", "To use longer words", "It isn't important"], quads, `"Rhombus" and "square" mean different things.`, 240)
    ]),

    "g4/14-8": L("14-8", "Classify Triangles", "Classify Triangles", "4148", "pp. 243–246",
      { a: "#0ea5e9", b: "#22d3ee", soft: "#e6f8fd", ink: "#0c4a6e" }, "🔺", "I can classify triangles by their angles and sides.", [
      Q(`A triangle has one right angle. What is it called (by angles)?`, ["A right triangle", "An acute triangle", "An obtuse triangle", "An equilateral triangle"], tris, `One 90° angle → right triangle.`, 244),
      Q(`A triangle has 3 acute angles. What is it called?`, ["An acute triangle", "A right triangle", "An obtuse triangle", "A scalene triangle only"], tris, `All angles less than 90° → acute.`, 244),
      Q(`A triangle has one obtuse angle. What is it called?`, ["An obtuse triangle", "An acute triangle", "A right triangle", "An equilateral triangle"], tris, `One angle more than 90° → obtuse.`, 244),
      Q(`A triangle has 3 equal sides. What is it called?`, ["Equilateral", "Scalene", "Right", "Obtuse"], tris, `3 equal sides → equilateral.`, 244),
      Q(`A triangle has at least 2 equal sides. What is it called?`, ["Isosceles", "Scalene", "Obtuse", "Right"], tris, `At least 2 equal sides → isosceles.`, 244),
      Q(`A triangle has no equal sides. What is it called?`, ["Scalene", "Isosceles", "Equilateral", "Right"], tris, `No equal sides → scalene.`, 244),
      Q(`A triangle has sides 7 in., 7 in. and 7 in. How do you classify it by its sides?`, ["Equilateral", "Scalene", "Right", "Obtuse"], tris, `3 equal sides.`, 245),
      Q(`A triangle has sides 3 in., 3 in. and 2 in. and all acute angles. How can you classify it?`, ["Acute isosceles", "Right scalene", "Obtuse scalene", "Acute scalene"], tris, `2 equal sides and 3 acute angles.`, 245),
      Q(`Two angles of a triangle are 60°. How can you classify it by its angles?`, ["Acute (the third angle is 60° too)", "Right", "Obtuse", "You cannot tell"], tris, `180 − 60 − 60 = 60: all angles acute.`, 245),
      Q(`A triangle has two equal sides and a 90° angle. How can you classify it?`, ["Right isosceles", "Acute equilateral", "Obtuse scalene", "Right scalene"], tris, `Right angle + 2 equal sides.`, 246),
      Q(`A triangle has a 140° angle. How can you classify it?`, ["Obtuse", "Acute", "Right", "Equilateral"], tris, `140° > 90°: obtuse. (Side lengths aren't given, so classify by angle.)`, 246),
      Q(`Marnie says a triangle with 3 equal sides is isosceles; Bill says equilateral. Who is right?`, ["Both: an equilateral triangle also has at least 2 equal sides", "Only Bill", "Only Marnie", "Neither"], tris, `Isosceles means at least 2 equal sides, so equilateral triangles are isosceles too.`, 246),
      Q(`A square is cut along a diagonal into two equal triangles. How do you classify each?`, ["Right isosceles", "Acute equilateral", "Obtuse scalene", "Right scalene"], tris, `Each has the square's right angle and two equal sides.`, 246),
      Q(`A triangle has sides 4 cm, 3 cm and 2 cm and an obtuse angle. How can you classify it?`, ["Obtuse scalene", "Acute isosceles", "Right isosceles", "Obtuse equilateral"], tris, `No equal sides and an obtuse angle.`, 244),
      Q(`What two attributes are used to classify triangles?`, ["Angles and side lengths", "Colour and size", "Area and perimeter", "Number of vertices only"], tris, `Triangles are classified by angles, by sides, or by both.`, 244)
    ]),

    "g4/14-9": L("14-9", "Understand Line Symmetry", "Line Symmetry", "4149", "pp. 249–252",
      { a: "#7c5cff", b: "#ff6fd8", soft: "#f3efff", ink: "#3b1f8f" }, "🦋", "I can identify figures with line symmetry.", [
      Q(`What is a line of symmetry?`, ["A line you can fold a figure on so the two halves match exactly", "Any line through a figure", "The longest side", "A line that never ends"], sym, `Halves must match exactly.`, 250),
      Q(`Which letter is symmetrical?`, ["M", "F", "J", "Z"], sym, `M can be folded down the middle so the halves match.`, 250),
      Q(`Which letter is NOT symmetrical?`, ["F", "H", "B", "M"], sym, `F has no line where both halves match.`, 250),
      Q(`Which letters from B, F, M, J, Z, H have at least one line of symmetry?`, ["B, M and H", "F, J and Z", "B and Z", "All of them"], sym, `B (across), M (down) and H (both ways).`, 250),
      Q(`Does a rectangle have a line of symmetry?`, ["Yes, it has 2", "No", "Yes, it has 4", "Yes, only 1"], sym, `Fold it across the middle or down the middle.`, 251),
      Q(`Does a pentagon with equal side lengths have a line of symmetry?`, ["Yes, 5 lines", "No", "Yes, only 1", "Yes, 10 lines"], sym, `A regular pentagon has a line through each vertex: 5 lines.`, 251),
      Q(`How many lines of symmetry does an equilateral triangle have?`, ["3", "1", "0", "6"], sym, `One from each vertex to the middle of the opposite side.`, 252),
      Q(`A football shape is folded along a line through its long middle. The halves match. Is it a line of symmetry?`, ["Yes", "No", "Only if it is a circle", "You can't fold a football"], sym, `Matching halves → line of symmetry.`, 251),
      Q(`A dashed line goes diagonally across an L-shaped figure and the halves don't match. Is it a line of symmetry?`, ["No", "Yes", "Only sometimes", "Yes, if it is dashed"], sym, `If the halves don't match exactly, it is not a line of symmetry.`, 251),
      Q(`Is an arrow shape (a rectangle with a triangle point) symmetrical?`, ["Yes, along the line through its tip", "No", "Only upside down", "Only if it is red"], sym, `The top and bottom halves match.`, 251),
      Q(`How can you complete half of a symmetrical figure?`, ["Reflect each point the same distance on the other side of the line", "Draw anything on the other side", "Copy it below", "Rotate it"], sym, `Each point has a matching point the same distance from the line.`, 250),
      Q(`How can Alice cut a symmetrical heart?`, ["Fold the paper, cut half a heart along the fold, then open it", "Cut a circle", "Cut two different halves", "Draw freehand without folding"], sym, `Folding makes both halves the same.`, 252),
      Q(`A figure is symmetrical if…`, ["it has at least one line of symmetry", "it has 4 sides", "it has right angles", "it is coloured in"], sym, `One matching fold line is enough.`, 250),
      Q(`How many lines of symmetry does the letter H have?`, ["2", "1", "0", "4"], sym, `Across the middle and down the middle.`, 250),
      Q(`Which shape has a line of symmetry?`, ["A smiley face", "A random scribble", "The letter J", "The letter F"], sym, `A face can be folded down the middle.`, 251)
    ]),

    "g4/14-10": L("14-10", "Draw Lines of Symmetry", "Draw Lines of Symmetry", "4410", "pp. 253–256",
      { a: "#ff5a5f", b: "#ffb347", soft: "#fff1ea", ink: "#7a1d22" }, "✳️", "I can draw lines of symmetry and find how many a figure has.", [
      Q(`Marco thinks all quadrilaterals have the same number of lines of symmetry. What is true?`, ["They don't: a rhombus has 2 and a square has 4", "He is right", "All have 4", "All have 0"], sym, `Quadrilaterals do not have the same number of lines of symmetry.`, 254),
      Q(`How many lines of symmetry does a square have?`, ["4", "2", "1", "8"], sym, `2 through opposite sides and 2 through opposite corners.`, 254),
      Q(`How many lines of symmetry does a rhombus (not a square) have?`, ["2", "4", "1", "0"], sym, `Along both diagonals.`, 254),
      Q(`How many lines of symmetry does a rectangle (not a square) have?`, ["2", "4", "1", "0"], sym, `Across and down the middle.`, 255),
      Q(`A kite has sides 1 ft, 1 ft, 3 ft, 3 ft. How many lines of symmetry?`, ["1", "2", "4", "0"], sym, `Only the line through the two corners where equal sides meet.`, 255),
      Q(`How many lines of symmetry does a double-headed arrow have?`, ["2", "1", "4", "0"], sym, `Along its length and across its middle.`, 255),
      Q(`A pentagon has 5 sides of 2 in. How many lines of symmetry?`, ["5", "1", "2", "10"], sym, `Equal sides → one line through each vertex.`, 255),
      Q(`How many lines of symmetry does an equilateral triangle have?`, ["3", "1", "2", "0"], sym, `One from each vertex.`, 254),
      Q(`A triangle has only 1 line of symmetry. What kind could it be?`, ["Isosceles (not equilateral)", "Scalene", "Equilateral", "Any triangle"], sym, `Exactly two equal sides give one line of symmetry.`, 256),
      Q(`Marcus says all triangles are symmetrical. How do you respond?`, ["Scalene triangles have no line of symmetry", "He is right", "Only right triangles are", "All have 3 lines"], sym, `A triangle with no equal sides cannot be folded into matching halves.`, 256),
      Q(`What makes an octagon with 8 lines of symmetry symmetrical in more than one way?`, ["It has 8 equal sides (and equal angles)", "It has only parallel sides", "It has perpendicular sides only", "It has 4 sides"], sym, `Equal sides and angles allow many matching folds.`, 256),
      Q(`What figure has an infinite number of lines of symmetry?`, ["A circle", "A square", "An octagon", "A rectangle"], sym, `Any line through the centre of a circle is a line of symmetry.`, 256),
      Q(`Roger's rectangular garden is split into 4 equal parts by its 2 lines of symmetry. Each part is 3 ft by 2 ft. What are the garden's length and width?`, ["6 ft by 4 ft", "3 ft by 2 ft", "12 ft by 8 ft", "5 ft by 5 ft"], sym, `Two parts across: 3 + 3 = 6 ft; two parts down: 2 + 2 = 4 ft.`, 256),
      Q(`How can you tell a figure has more than one line of symmetry?`, ["It can be folded in more than one place so the halves match", "It is big", "It has curved sides", "It has one right angle"], sym, `Test each possible fold line.`, 254),
      Q(`A heptagon has 7 equal sides. How many lines of symmetry?`, ["7", "4", "1", "14"], sym, `A regular polygon has as many lines of symmetry as sides.`, 255)
    ])
  });
})();
