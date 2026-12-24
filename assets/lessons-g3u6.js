/* Grade 3 · Reveal Math · Unit 6: Connect Area and Multiplication (Lessons 6-1 to 6-6)
   Questions follow the Student Edition (Vol. 1, pp. 201–226). First choice is correct (shuffled on screen).
   Pictures come from g3kit.js (window.G3). */
(function () {
  const { rect, poly } = window.G3;
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) =>
    ({ num, grade: 3, topic: 6, title, short, pin, pages, theme, icon, goal, questions });
  const X = "×";
  const opts = (r, w, u = "") => { const out = [String(r)]; for (const v of w) if (out.length < 4 && v > 0 && !out.includes(String(v))) out.push(String(v)); return out.map((v) => v + u); };
  /* area of a w × h rectangle: right answer, then the perimeter, w + h and one row off */
  const area = (w, h, u = "") => opts(w * h, [2 * (w + h), w + h, w * h - w, w * h + h], u);
  const grid = (w, h, lab = []) => rect(w, h, lab, { grid: [w, h], unit: 20 });
  /* L-shapes drawn on a 10-unit-per-metre scale */
  const lshape = (pts, labels) => poly(pts.map(([x, y]) => [x + 14, y]), labels, { scale: 1.1 });

  const ar = M("Area", `<b>Area</b> is the amount of surface inside a figure. Cover it with unit squares — no gaps, no overlaps — and count them.`,
    `A rectangle tiled with 3 rows of 5 squares`, [`Count the unit squares`, `5 + 5 + 5 = 15`], "15 square units");
  const un = M("Units of area", `Name the area with the size of the unit square: square centimetres, square metres, square inches, square feet or square yards.`,
    `A rug covered by 24 squares that are 1 foot on each side`, [`Count the squares`, `Each is 1 square foot`], "24 square feet");
  const mu = M("Multiply to find area", `Area of a rectangle = number of rows ${X} squares in each row = <b>length ${X} width</b>.`,
    `A rectangle 5 in. long and 4 in. wide`, [`4 rows of 5`, `4 ${X} 5 = 20`], "20 square inches");
  const cf = M("Composite figures", `Split the figure into rectangles. Find the area of each rectangle, then <b>add</b> the areas.`,
    `A 5 m by 5 m square and a 2 m by 5 m rectangle`, [`5 ${X} 5 = 25`, `2 ${X} 5 = 10`, `25 + 10 = 35`], "35 square metres");
  const dpa = M("Decompose a side length", `Break a long side into friendly parts (like 10 and 8). Find the area of each smaller rectangle and add.`,
    `18 ft ${X} 4 ft`, [`10 ${X} 4 = 40`, `8 ${X} 4 = 32`, `40 + 32 = 72`], "72 square feet");
  const sp = M("Solve area problems", `Draw and label the figure. Multiply side lengths for rectangles; decompose composite figures and add.`,
    `Ray: 4 yd by 4 yd. Bonita: 3 yd by 5 yd`, [`4 ${X} 4 = 16`, `3 ${X} 5 = 15`], "Ray's is greater");

  Object.assign(window.LESSONS, {
    "g3/6-1": L("6-1", "Understand Area", "Understand Area", "3061", "pp. 201–204",
      { a: "#0ea5e9", b: "#7dd3fc", soft: "#ecf8ff", ink: "#0c4a6e" }, "🟦", "I can find the area of a figure by tiling it with unit squares.", [
      Q(`Grayson covers a bulletin board with square sheets. What is its area?${grid(5, 3)}`, area(5, 3, " square units"), ar, `3 rows of 5: 15 unit squares.`, 202),
      Q(`What is tiling?`, ["Covering a figure with unit squares with no gaps or overlaps", "Drawing around a figure", "Measuring one side", "Counting the corners"], ar, `Tiles must fit side by side with no gaps or overlaps.`, 202),
      Q(`What is area?`, ["The amount of surface inside a figure", "The distance around a figure", "The length of one side", "The number of corners"], ar, `Area is measured in square units.`, 202),
      Q(`If there are gaps between the tiles, what happens to the count?`, ["It is too small", "It is too big", "It stays correct", "It doubles"], ar, `Gaps leave parts of the surface uncounted.`, 202),
      Q(`What is the area?${grid(4, 2)}`, area(4, 2, " square units"), ar, `8 unit squares.`, 203),
      Q(`What is the area?${grid(3, 3)}`, area(3, 3, " square units"), ar, `9 unit squares.`, 203),
      Q(`What is the area?${grid(6, 2)}`, area(6, 2, " square units"), ar, `12 unit squares.`, 203),
      Q(`What is the area?${grid(5, 4)}`, area(5, 4, " square units"), ar, `20 unit squares.`, 203),
      Q(`Why is it important to have no gaps or overlaps when tiling?`, ["So every part is counted exactly once", "So the tiles look nice", "So you use more tiles", "It is not important"], ar, `Overlaps count a part twice; gaps miss parts.`, 204),
      Q(`What is the length of each side of a unit square?`, ["1 unit", "2 units", "4 units", "it can be any length"], ar, `A unit square is 1 unit by 1 unit.`, 204),
      Q(`Which figure has an area of 18 square units?`, ["3 rows of 6 squares", "3 rows of 5 squares", "4 rows of 4 squares", "2 rows of 8 squares"], ar, `3 ${X} 6 = 18.`, 204),
      Q(`Sam's doghouse floor is 3 units by 2 units. What is its area?${grid(3, 2, ["3 units", "", "", "2 units"])}`, area(3, 2, " square units"), ar, `6 unit squares.`, 204),
      Q(`Why are unit squares better than circles for finding area?`, ["Squares fit together with no gaps", "Circles are too big", "Circles have corners", "Squares are prettier"], ar, `Circles always leave gaps.`, 204),
      Q(`A figure is tiled with 20 unit squares. What is its area?`, ["20 square units", "20 units", "10 square units", "40 square units"], ar, `Area is named in square units.`, 204),
      Q(`A rectangle has 4 unit squares along its top side. How long is the top side?`, ["4 units", "1 unit", "8 units", "16 units"], ar, `Each unit square is 1 unit long.`, 204)
    ]),
    "g3/6-2": L("6-2", "Count Unit Squares to Determine Area", "Count Unit Squares", "3062", "pp. 205–208",
      { a: "#f97316", b: "#fdba74", soft: "#fff5ec", ink: "#7c2d12" }, "🧶", "I can find the area of a figure by counting unit squares.", [
      Q(`Misha's first rug is 8 ft by 3 ft, tiled with square feet. What is its area?${grid(8, 3, ["8 ft", "", "", "3 ft"])}`, area(8, 3, " square feet"), un, `24 square feet.`, 206),
      Q(`Her second rug is 6 ft by 4 ft. Which rug covers the greater area?`, ["Both are 24 square feet", "The first rug", "The second rug", "It cannot be known"], un, `4 ${X} 6 = 24 and 3 ${X} 8 = 24.`, 206),
      Q(`A red carpet is 4 m by 3 m. A green carpet is 4 m by 5 m. Which covers more area?`, ["The green carpet: 20 square metres", "The red carpet: 12 square metres", "They are the same", "The red carpet: 20 square metres"], un, `12 square metres and 20 square metres.`, 206),
      Q(`Each square is 1 square centimetre. What is the area?${grid(4, 3)}`, area(4, 3, " square cm"), un, `12 square centimetres.`, 207),
      Q(`Each square is 1 square metre. What is the area?${grid(5, 2)}`, area(5, 2, " square m"), un, `10 square metres.`, 207),
      Q(`Each square is 1 square foot. What is the area?${grid(3, 3)}`, area(3, 3, " square ft"), un, `9 square feet.`, 207),
      Q(`Each square is 1 square yard. What is the area?${grid(6, 2)}`, area(6, 2, " square yd"), un, `12 square yards.`, 207),
      Q(`Each square is 1 square inch. What is the area?${grid(7, 2)}`, area(7, 2, " square in."), un, `14 square inches.`, 207),
      Q(`A figure is covered with squares that are 1 cm on each side. Which unit names its area?`, ["square centimetres", "centimetres", "square inches", "metres"], un, `The unit square decides the unit.`, 208),
      Q(`Jaime's table has an area of 20 square feet. Which could be its side lengths?`, ["4 feet and 5 feet", "2 feet and 5 feet", "2 feet and 8 feet", "10 feet and 10 feet"], un, `4 ${X} 5 = 20 (2 ft and 10 ft also works).`, 208),
      Q(`Which pair of side lengths does NOT give 20 square feet?`, ["2 feet and 5 feet", "2 feet and 10 feet", "4 feet and 5 feet", "5 feet and 4 feet"], un, `2 ${X} 5 = 10 square feet.`, 208),
      Q(`A garden is made of 1-foot planter boxes in 3 rows of 4. What is the area?`, area(4, 3, " square feet"), un, `12 square feet.`, 208),
      Q(`Which unit square is best for measuring a classroom floor?`, ["square metre", "square centimetre", "square inch", "centimetre"], un, `Big surfaces use big unit squares.`, 206),
      Q(`A rectangle is tiled with 6 rows of 4 square inches. What is its area?`, area(4, 6, " square inches"), un, `24 square inches.`, 208),
      Q(`What must you write after the number when you give an area?`, ["the square unit", "nothing", "the length", "the number of rows"], un, `For example: 24 square feet.`, 207)
    ]),
    "g3/6-3": L("6-3", "Use Multiplication to Determine Area", "Multiply for Area", "3063", "pp. 209–212",
      { a: "#22c55e", b: "#86efac", soft: "#effdf4", ink: "#14532d" }, "📐", "I can use multiplication to find the area of a rectangle.", [
      Q(`Marcus's rectangle has 4 rows with 5 square-inch tiles in each row. What is its area?${grid(5, 4, ["5 in.", "", "", "4 in."])}`, area(5, 4, " square inches"), mu, `4 ${X} 5 = 20.`, 210),
      Q(`Why might you multiply instead of tiling?`, ["It is faster and gives the same answer", "Tiling is always wrong", "Multiplying gives a bigger area", "You cannot tile rectangles"], mu, `Rows ${X} tiles in a row = the number of tiles.`, 210),
      Q(`A square has sides of 3 cm. What is its area?`, area(3, 3, " square cm"), mu, `3 ${X} 3 = 9.`, 210),
      Q(`A rectangle is 8 cm long and 3 cm wide. What is its area?${rect(8, 3, ["8 cm", "", "", "3 cm"], { unit: 18 })}`, area(8, 3, " square cm"), mu, `8 ${X} 3 = 24.`, 211),
      Q(`A rectangle is 6 ft long and 5 ft wide. What is its area?`, area(6, 5, " square ft"), mu, `6 ${X} 5 = 30.`, 211),
      Q(`A square has sides of 4 yd. What is its area?`, area(4, 4, " square yd"), mu, `4 ${X} 4 = 16.`, 211),
      Q(`A rectangle is 6 m long and 2 m wide. What is its area?`, area(6, 2, " square m"), mu, `6 ${X} 2 = 12.`, 211),
      Q(`Why does tiling give the same answer as multiplying?`, ["The tiles form an array of rows and columns", "Tiles are bigger", "Multiplying counts the sides", "They give different answers"], mu, `An array of tiles is a multiplication.`, 211),
      Q(`A window is 8 ft by 4 ft. What is its area?`, area(8, 4, " square feet"), mu, `8 ${X} 4 = 32.`, 212),
      Q(`A baking sheet is 9 in. by 7 in. What is its area?`, area(9, 7, " square inches"), mu, `9 ${X} 7 = 63.`, 212),
      Q(`Enrique paints a wall 9 ft by 8 ft. What area does he paint?`, area(9, 8, " square feet"), mu, `9 ${X} 8 = 72.`, 212),
      Q(`Tonya's notebook cover is 10 in. long and 8 in. wide. What is its area?`, area(10, 8, " square inches"), mu, `10 ${X} 8 = 80.`, 212),
      Q(`A closet floor has an area of 18 square feet. Which could be its length and width?`, ["6 ft and 3 ft", "9 ft and 9 ft", "6 ft and 12 ft", "8 ft and 10 ft"], mu, `6 ${X} 3 = 18 (also 9 and 2, or 18 and 1).`, 212),
      Q(`A rectangle is 7 m by 6 m. Which equation gives its area?`, [`7 ${X} 6 = 42`, `7 + 6 = 13`, `7 + 6 + 7 + 6 = 26`, `7 ${X} 7 = 49`], mu, `length ${X} width.`, 210),
      Q(`A rectangle is 5 units by 9 units. What is its area?`, area(5, 9, " square units"), mu, `5 ${X} 9 = 45.`, 211)
    ]),
    "g3/6-4": L("6-4", "Determine the Area of a Composite Figure", "Composite Figures", "3064", "pp. 213–216",
      { a: "#8b5cf6", b: "#c4b5fd", soft: "#f5f1ff", ink: "#3b0764" }, "🛝", "I can find the area of a composite figure by decomposing it into rectangles and adding their areas.", [
      Q(`Deka's playground: a 5 m by 5 m square and a 2 m by 5 m rectangle. What is the total area?${lshape([[0, 0], [50, 0], [50, 30], [100, 30], [100, 50], [0, 50]], ["5 m", "", "", "2 m", "10 m", "5 m"])}`, opts(35, [25, 24, 70], " square m"), cf, `25 + 10 = 35 square metres.`, 214),
      Q(`What is a composite figure?`, ["A figure made of two or more figures", "A square", "A figure with curved sides", "A figure with 3 sides"], cf, `It can be split into rectangles or squares.`, 214),
      Q(`Another way to split the playground gives 5 ${X} 3 = 15 and 2 ${X} 10 = 20. What is the area?`, opts(35, [30, 50, 15], " square m"), cf, `15 + 20 = 35. Any split gives the same area.`, 214),
      Q(`An L-shape is a 5 ft by 5 ft square on top of a 10 ft by 3 ft rectangle. What is the area?${lshape([[0, 0], [50, 0], [50, 50], [100, 50], [100, 80], [0, 80]], ["5 ft", "", "", "3 ft", "10 ft", "8 ft"])}`, opts(55, [50, 36, 80], " square feet"), cf, `25 + 30 = 55.`, 215),
      Q(`A figure splits into a 6 ft by 5 ft rectangle and a 4 ft by 4 ft square. What is the area?`, opts(46, [30, 16, 19], " square feet"), cf, `30 + 16 = 46.`, 215),
      Q(`A figure splits into a 10 in. by 2 in. rectangle and a 5 in. by 4 in. rectangle. What is the area?`, opts(40, [20, 21, 50], " square inches"), cf, `20 + 20 = 40.`, 215),
      Q(`A figure splits into rectangles of 6 m by 2 m and 10 m by 5 m. What is the area?`, opts(62, [50, 12, 23], " square m"), cf, `12 + 50 = 62.`, 216),
      Q(`A composite figure has an area of 44 square inches. Its square part is 12 square inches. What is the area of the rectangle part?`, opts(32, [56, 12, 44], " square inches"), cf, `44 − 12 = 32.`, 216),
      Q(`Paul says an L-shape has an area of 68 square cm. It splits into a 6 cm by 8 cm and a 4 cm by 5 cm rectangle. Is he right?`, ["Yes: 48 + 20 = 68", "No, it is 48", "No, it is 20", "No, it is 23"], cf, `6 ${X} 8 = 48 and 4 ${X} 5 = 20.`, 216),
      Q(`What do you do after finding the area of each rectangle?`, ["Add the areas", "Multiply the areas", "Subtract the areas", "Pick the larger area"], cf, `The whole is the sum of its parts.`, 214),
      Q(`Does the total area change if you split a composite figure a different way?`, ["No", "Yes", "Only for L-shapes", "Only if you use squares"], cf, `The surface inside is the same.`, 214),
      Q(`A city playground splits into a 5 m by 5 m square and a 3 m by 5 m rectangle. What is the area?`, opts(40, [25, 15, 30], " square m"), cf, `25 + 15 = 40.`, 216),
      Q(`An L-shape splits into a 4 by 3 rectangle and a 2 by 2 square. What is the area?`, opts(16, [12, 11, 24], " square units"), cf, `12 + 4 = 16.`, 214),
      Q(`A T-shape is a 6 in. by 2 in. top bar and a 2 in. by 4 in. stem. What is the area?`, opts(20, [12, 8, 14], " square inches"), cf, `12 + 8 = 20.`, 215),
      Q(`Which is the first step to find the area of a composite figure?`, ["Draw lines to split it into rectangles", "Add all the side lengths", "Multiply the two longest sides", "Count the corners"], cf, `Then find each area and add.`, 215)
    ]),
    "g3/6-5": L("6-5", "Use the Distributive Property to Determine Area", "Distributive Area", "3065", "pp. 219–222",
      { a: "#ec4899", b: "#f9a8d4", soft: "#fff0f7", ink: "#831843" }, "🍽️", "I can decompose a side length to find the area of a rectangle.", [
      Q(`A cafeteria table is 18 ft long and 4 ft wide. Split 18 into 10 and 8. What is the area?${rect(18, 4, ["18 ft", "", "", "4 ft"], { unit: 14 })}`, area(18, 4, " square feet"), dpa, `10 ${X} 4 + 8 ${X} 4 = 40 + 32 = 72.`, 220),
      Q(`Why split 18 into 10 and 8?`, ["Multiplying by 10 is easy", "8 is the width", "It must be split in half", "10 + 8 = 80"], dpa, `10s facts and 8s facts are known facts.`, 220),
      Q(`An 18 ft by 5 ft rectangle is split into 10 ft and 8 ft. What is its area?`, area(18, 5, " square feet"), dpa, `50 + 40 = 90.`, 220),
      Q(`Is it always true that tiling and splitting a side length give the same area?`, ["Yes", "No", "Only for squares", "Only for small rectangles"], dpa, `Both count the same unit squares.`, 219),
      Q(`4 ${X} 8 = 4 ${X} 5 + 4 ${X} 3 = 20 + 12 = ? square cm`, area(8, 4, " square cm"), dpa, `32 square centimetres.`, 221),
      Q(`6 ${X} 15 = 6 ${X} 10 + 6 ${X} 5 = ? square m`, area(15, 6, " square m"), dpa, `60 + 30 = 90.`, 221),
      Q(`8 ${X} 13 = 8 ${X} 10 + 8 ${X} 3 = ? square in.`, area(13, 8, " square in."), dpa, `80 + 24 = 104.`, 221),
      Q(`8 ${X} 14 = 8 ${X} 10 + 8 ${X} 4 = ? square ft`, area(14, 8, " square ft"), dpa, `80 + 32 = 112.`, 221),
      Q(`Joseph writes 3 ${X} 17 = 2 ${X} 10 + 1 ${X} 7. Will his area be correct?`, ["No: it should be 3 × 10 + 3 × 7 = 51", "Yes", "No: it should be 3 × 17 + 1", "No: it should be 2 × 17"], dpa, `Keep the 3 and split the 17.`, 221),
      Q(`8 ${X} 17 = 8 ${X} 10 + 8 ${X} 7. What is the area in square feet?`, area(17, 8, " square ft"), dpa, `80 + 56 = 136.`, 222),
      Q(`5 ${X} 16 = 5 ${X} 10 + 5 ${X} 6. What is the area in square metres?`, area(16, 5, " square m"), dpa, `50 + 30 = 80.`, 222),
      Q(`A trampoline mat is 12 ft by 7 ft. Split 12 into 10 and 2. What is the area?`, area(12, 7, " square feet"), dpa, `70 + 14 = 84.`, 222),
      Q(`Jordan writes 9 ${X} 3 + 9 ${X} 11 = 126. What are the side lengths?`, ["9 in. and 14 in.", "9 in. and 11 in.", "3 in. and 11 in.", "12 in. and 9 in."], dpa, `3 + 11 = 14, and 9 ${X} 14 = 126.`, 222),
      Q(`A 6 cm by 14 cm rectangle: 6 ${X} 10 + 6 ${X} 4 = ?`, area(14, 6, " square cm"), dpa, `60 + 24 = 84.`, 220),
      Q(`Which shows a correct way to split 7 ${X} 12?`, [`7 ${X} 10 + 7 ${X} 2`, `7 ${X} 10 + 2`, `5 ${X} 10 + 2 ${X} 2`, `7 + 10 + 2`], dpa, `70 + 14 = 84.`, 220)
    ]),
    "g3/6-6": L("6-6", "Solve Area Problems", "Area Problems", "3066", "pp. 223–226",
      { a: "#14b8a6", b: "#5eead4", soft: "#ecfdfb", ink: "#134e4a" }, "🌱", "I can solve area problems.", [
      Q(`Guillaume's garden splits into rectangles of 1 ${X} 3, 2 ${X} 3 and 2 ${X} 5 metres. What is its area?`, opts(19, [16, 10, 13], " square m"), sp, `3 + 6 + 10 = 19.`, 224),
      Q(`Ray's garden is 4 yd by 4 yd. Bonita's is 3 yd by 5 yd. Whose garden has the greater area?`, ["Ray's: 16 square yards", "Bonita's: 15 square yards", "They are the same", "Bonita's: 16 square yards"], sp, `16 > 15.`, 224),
      Q(`How much greater is Ray's garden than Bonita's?`, opts(1, [16, 15, 2], " square yard"), sp, `16 − 15 = 1.`, 224),
      Q(`Marissa's banner is 15 ft long and 4 ft wide. What is its area?${rect(15, 4, ["15 ft", "", "", "4 ft"], { unit: 14 })}`, area(15, 4, " square feet"), sp, `10 ${X} 4 + 5 ${X} 4 = 40 + 20 = 60.`, 225),
      Q(`A poster is 7 ft by 3 ft. What is its area?`, area(7, 3, " square feet"), sp, `7 ${X} 3 = 21.`, 225),
      Q(`The poster's length changes from 7 ft to 10 ft. How much does the area grow?`, opts(9, [30, 3, 21], " square feet"), sp, `10 ${X} 3 = 30, and 30 − 21 = 9.`, 225),
      Q(`Huang's rectangles are 6 in. by 4 in., 9 in. by 3 in. and 12 in. by 2 in. Which has the greatest area?`, ["9 in. by 3 in. (27 square in.)", "6 in. by 4 in.", "12 in. by 2 in.", "They are all equal"], sp, `24, 27 and 24 square inches.`, 225),
      Q(`Which two of Huang's rectangles have the same area?`, ["6 by 4 and 12 by 2", "6 by 4 and 9 by 3", "9 by 3 and 12 by 2", "none"], sp, `Both are 24 square inches.`, 225),
      Q(`Talia paints a T: a 6 ft by 2 ft top and a 2 ft by 4 ft stem. What area is painted?`, opts(20, [12, 8, 14], " square feet"), sp, `12 + 8 = 20.`, 226),
      Q(`JoAnn finds a painting's area as 4 ${X} 2 + 8 ${X} 2. Joshua finds 6 ${X} 4. Are both correct?`, ["Yes, both get 24 square units", "Only JoAnn", "Only Joshua", "Neither"], sp, `8 + 16 = 24 and 6 ${X} 4 = 24.`, 226),
      Q(`A room is 8 ft by 5 ft with a 2 ft by 3 ft closet. What is the total area?`, opts(46, [40, 6, 18], " square feet"), sp, `40 + 6 = 46.`, 224),
      Q(`A garden has an area of 30 square metres. It is 5 m wide. How long is it?`, opts(6, [25, 35, 150], " m"), sp, `5 ${X} 6 = 30.`, 226),
      Q(`A playground is 9 m by 6 m. What is its area?`, area(9, 6, " square m"), sp, `9 ${X} 6 = 54.`, 225),
      Q(`Which is the area of a square with 7 cm sides?`, area(7, 7, " square cm"), sp, `7 ${X} 7 = 49.`, 225),
      Q(`What should you do first in an area word problem?`, ["Draw and label the figure", "Add all the numbers", "Guess the answer", "Count the words"], sp, `A labelled sketch shows what to multiply and add.`, 224)
    ])
  });
})();
