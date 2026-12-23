/* Grade 3 · Reveal Math · Unit 11: Perimeter (Lessons 11-1 to 11-5)
   Questions follow the Student Edition (Vol. 2, pp. 157–178). First choice is correct (shuffled on screen).
   Pictures come from g3kit.js (window.G3). */
(function () {
  const { rect, poly } = window.G3;
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) =>
    ({ num, grade: 3, topic: 11, title, short, pin, pages, theme, icon, goal, questions });
  const X = "×", D = "÷";

  const per = M("Perimeter", `The <b>perimeter</b> is the distance around a figure: add all the side lengths. Opposite sides of a rectangle are equal; all sides of a square are equal.`,
    `A rectangle 10 in. by 6 in.`, [`10 + 6 + 10 + 6`, `= 32`], "32 inches");
  const reg = M("Equal sides", `When all the sides are the same length, multiply the side length by the number of sides.`,
    `A square with 2-yard sides`, [`4 sides`, `4 ${X} 2 = 8`], "8 yards");
  const unk = M("Unknown side length", `Add the side lengths you know, then subtract that sum from the perimeter.`,
    `Perimeter 46 yd; sides 15, 7, 7 and h`, [`15 + 7 + 7 = 29`, `46 − 29 = 17`], "h = 17 yd");
  const pa = M("Perimeter and area", `Perimeter = distance around (add the sides). Area = square units inside (length ${X} width). Same area can have different perimeters, and the other way round.`,
    `A 3 ft by 4 ft poster`, [`Perimeter: 3 + 4 + 3 + 4 = 14 ft`, `Area: 3 ${X} 4 = 12 square feet`], "14 ft, 12 sq ft");
  const meas = M("Measurement problems", `Write an equation. Equal pieces of a length → divide. Several equal lengths together → multiply.`,
    `8 wristbands, 6 inches each`, [`8 ${X} 6 = s`, `s = 48`], "48 inches");

  Object.assign(window.LESSONS, {
    "g3/11-1": L("11-1", "Understand Perimeter", "Understand Perimeter", "3111", "pp. 157–160",
      { a: "#16a34a", b: "#86efac", soft: "#ecfdf3", ink: "#14532d" }, "🟩", "I can explain what perimeter is and find it.", [
      Q(`Alyssa makes a rectangle of square-inch tiles, 10 tiles long and 6 tiles wide. What is the distance around it?${rect(10, 6, ["10 in.", "6 in."], { grid: 1, unit: 14 })}`, ["32 inches", "60 inches", "16 inches", "26 inches"], per, `10 + 6 + 10 + 6 = 32 inches.`, 158),
      Q(`What is the <b>perimeter</b> of a figure?`, ["The distance around the figure", "The number of squares inside", "The length of one side", "The number of corners"], per, `The distance around a figure is called the perimeter.`, 158),
      Q(`How is the perimeter of a rectangle different from its area?`, ["Perimeter measures around the edge; area measures the space inside", "They are the same", "Area is always bigger", "Perimeter uses square units"], pa, `Perimeter is a length around; area counts square units inside.`, 158),
      Q(`Each square is 1 unit. What is the perimeter of the rectangle?${rect(4, 3, [], { grid: 1 })}`, ["14 units", "12 units", "7 units", "16 units"], per, `4 + 3 + 4 + 3 = 14 units.`, 159),
      Q(`Each square is 1 unit. What is the perimeter of the rectangle?${rect(5, 4, [], { grid: 1 })}`, ["18 units", "20 units", "9 units", "16 units"], per, `5 + 4 + 5 + 4 = 18 units.`, 159),
      Q(`Each square is 1 unit. What is the perimeter of the figure?${poly([[0, 0], [20, 0], [20, 20], [40, 20], [40, 40], [0, 40]], [], { scale: 2.2 })}<div style="font-size:15px;font-weight:700">(the tall part is 1 unit wide and 2 units high; the bottom is 2 units long)</div>`, ["8 units", "6 units", "3 units", "10 units"], per, `Go around: 1 + 1 + 1 + 1 + 2 + 2 = 8 units.`, 159),
      Q(`Jose draws a rectangle 7 units long and 5 units wide. What is its perimeter?`, ["24 units", "35 units", "12 units", "22 units"], per, `7 + 5 + 7 + 5 = 24 units.`, 160),
      Q(`Kevin draws a square with sides of 4 units. What is its perimeter?`, ["16 units", "8 units", "12 units", "20 units"], reg, `4 + 4 + 4 + 4 = 16 units.`, 160),
      Q(`Finn needs to put a fence around a construction site. Should he find the area or the perimeter?`, ["Perimeter, because a fence goes around the edge", "Area, because a fence covers the ground", "Both are the same", "Neither"], pa, `A fence goes around the site, so he needs the perimeter.`, 160),
      Q(`Jayda builds a frame for her picture. Which measurement tells how much wood goes around the picture?`, ["Perimeter", "Area", "Volume", "Weight"], pa, `The frame goes around the edge: perimeter.`, 160),
      Q(`Which equation shows the perimeter of a rectangle 6 cm long and 3 cm wide?`, [`6 + 3 + 6 + 3 = 18`, `6 ${X} 3 = 18`, `6 + 3 = 9`, `6 ${X} 4 = 24`], per, `Add all four sides: 18 cm. (6 ${X} 3 = 18 would be the area in square cm.)`, 159),
      Q(`The perimeter is the ___ of the side lengths of a figure.`, ["sum", "product", "difference", "quotient"], per, `Perimeter is the sum of the side lengths.`, 158),
      Q(`Which unit could describe a perimeter?`, ["Centimeters", "Square centimeters", "Square inches", "Liters"], per, `Perimeter is a length, so it uses units like cm, in. or ft.`, 158),
      Q(`A square tile is 1 inch on each side. What is its perimeter?`, ["4 inches", "1 inch", "2 inches", "1 square inch"], reg, `1 + 1 + 1 + 1 = 4 inches.`, 158),
      Q(`Each square on a grid is 1 cm. A rectangle is 6 cm long and 2 cm wide. What is its perimeter?`, ["16 cm", "12 cm", "8 cm", "14 cm"], per, `6 + 2 + 6 + 2 = 16 cm.`, 158)
    ]),

    "g3/11-2": L("11-2", "Determine Perimeter of Figures", "Perimeter of Figures", "3112", "pp. 161–164",
      { a: "#ea580c", b: "#fdba74", soft: "#fff4ec", ink: "#7c2d12" }, "🥬", "I can use different strategies to find the perimeter of figures.", [
      Q(`Sam's garden is a rectangle 3 yd by 5 yd. How much fencing does he need?${rect(3, 5, ["3 yd", "5 yd"], { unit: 18 })}`, ["16 yards", "15 yards", "8 yards", "13 yards"], per, `3 + 5 + 3 + 5 = 16 yards.`, 162),
      Q(`Sam's other garden is a square with 2-yard sides. How much fencing does he need?`, ["8 yards", "4 yards", "6 yards", "2 yards"], reg, `4 ${X} 2 = 8 yards.`, 162),
      Q(`Why can you use multiplication to find the perimeter of a square?`, ["All 4 sides are the same length", "A square has 2 long sides", "Multiplication finds area only", "Because squares are small"], reg, `4 equal sides: side length ${X} 4.`, 162),
      Q(`All sides of a hexagon are 7 m. What is its perimeter?`, ["42 m", "35 m", "13 m", "49 m"], reg, `A hexagon has 6 sides: 6 ${X} 7 = 42 m.`, 162),
      Q(`What is the perimeter of the rectangle?${rect(6, 3, ["17 ft", "", "", "10 ft"], { unit: 20 })}`, ["54 feet", "27 feet", "170 feet", "44 feet"], per, `17 + 10 + 17 + 10 = 54 feet.`, 163),
      Q(`All 5 sides of a pentagon are 8 in. What is its perimeter?`, ["40 inches", "13 inches", "32 inches", "48 inches"], reg, `5 ${X} 8 = 40 inches.`, 163),
      Q(`What is the perimeter of the figure?${poly([[25, 0], [75, 0], [95, 50], [5, 50]], ["7 cm", "6 cm", "9 cm", "6 cm"])}`, ["28 cm", "22 cm", "21 cm", "30 cm"], per, `7 + 6 + 9 + 6 = 28 cm.`, 163),
      Q(`All 7 sides of a heptagon are 3 ft. What is its perimeter?`, ["21 feet", "10 feet", "24 feet", "18 feet"], reg, `7 ${X} 3 = 21 feet.`, 163),
      Q(`What is the perimeter of the triangle?${poly([[50, 0], [100, 50], [0, 50]], ["20 m", "35 m", "20 m"])}`, ["75 m", "55 m", "40 m", "70 m"], per, `20 + 20 + 35 = 75 m.`, 163),
      Q(`A rhombus has 4 sides of 10 ft. What is its perimeter?`, ["40 feet", "14 feet", "20 feet", "100 feet"], reg, `4 ${X} 10 = 40 feet.`, 163),
      Q(`What is the perimeter of a rectangle 3 cm wide and 5 cm long?`, ["16 cm", "15 cm", "8 cm", "18 cm"], per, `3 + 5 + 3 + 5 = 16 cm, or 2 ${X} 3 + 2 ${X} 5 = 16 cm.`, 163),
      Q(`Hannah's triangular flower bed has sides 32 in., 24 in. and 40 in. How much border does she need?`, ["96 inches", "72 inches", "56 inches", "86 inches"], per, `32 + 24 + 40 = 96 inches.`, 164),
      Q(`Sam's room plan has sides 6 m, 2 m, 3 m, 3 m, 3 m and 5 m. What is the perimeter of the room?${poly([[0, 0], [60, 0], [60, 20], [30, 20], [30, 50], [0, 50]], ["6 m", "2 m", "3 m", "3 m", "3 m", "5 m"], { scale: 1.6 })}`, ["22 m", "18 m", "20 m", "25 m"], per, `6 + 2 + 3 + 3 + 3 + 5 = 22 m.`, 164),
      Q(`Jamal's rectangular bedroom has a perimeter of 40 feet. Which could be its length and width?`, ["12 ft and 8 ft", "10 ft and 4 ft", "20 ft and 20 ft", "15 ft and 10 ft"], per, `12 + 8 + 12 + 8 = 40 feet.`, 164),
      Q(`What is the perimeter of the figure?${poly([[0, 10], [100, 0], [100, 30], [0, 20]], ["22 in.", "10 in.", "22 in.", "4 in."])}`, ["58 inches", "36 inches", "48 inches", "54 inches"], per, `22 + 10 + 22 + 4 = 58 inches.`, 163)
    ]),

    "g3/11-3": L("11-3", "Determine an Unknown Side Length", "Unknown Side Length", "3113", "pp. 165–168",
      { a: "#0ea5e9", b: "#67e8f9", soft: "#e9f8ff", ink: "#0c4a6e" }, "🏊", "I can use the perimeter to find an unknown side length.", [
      Q(`A pool deck has a perimeter of 68 ft. The known sides are 5, 17, 6, 10 and 5 ft. What is the unknown side s?`, ["25 ft", "43 ft", "68 ft", "20 ft"], unk, `5 + 17 + 6 + 10 + 5 = 43, and 68 − 43 = 25 ft.`, 166),
      Q(`How do you find an unknown side length when you know the perimeter?`, ["Subtract the sum of the known sides from the perimeter", "Add all the sides to the perimeter", "Divide the perimeter by 2 always", "Multiply the known sides"], unk, `Perimeter − (sum of known sides) = unknown side.`, 166),
      Q(`A rectangular pool has a perimeter of 64 feet. It is 20 feet long. How wide is it?${rect(6, 3, ["20 ft", "?"], { unit: 20 })}`, ["12 feet", "44 feet", "24 feet", "22 feet"], unk, `20 + 20 = 40, and 64 − 40 = 24 for the two widths, so each width is 12 feet.`, 166),
      Q(`The perimeter is 46 yards. The sides are 15 yd, 7 yd, 7 yd and h. What is h?${poly([[20, 0], [80, 0], [100, 40], [0, 40]], ["15 yd", "7 yd", "h", "7 yd"])}`, ["17 yards", "29 yards", "31 yards", "15 yards"], unk, `15 + 7 + 7 = 29, and 46 − 29 = 17 yards.`, 167),
      Q(`The perimeter is 27 inches. The sides are 7, 6, 5, 6 inches and m. What is m?`, ["3 inches", "24 inches", "4 inches", "2 inches"], unk, `7 + 6 + 5 + 6 = 24, and 27 − 24 = 3 inches.`, 167),
      Q(`The perimeter is 108 feet. The known sides add to 88 feet. What is the unknown side t?`, ["20 feet", "196 feet", "88 feet", "18 feet"], unk, `108 − 88 = 20 feet.`, 167),
      Q(`A triangular flag has a perimeter of 28 feet. One side is 8 feet and the other two sides are equal (z). What is z?`, ["10 feet", "20 feet", "14 feet", "8 feet"], unk, `28 − 8 = 20, and the two equal sides are 20 ${D} 2 = 10 feet each.`, 168),
      Q(`Leo's rectangular painting has two sides of 8 inches and a perimeter of 20 inches. How long are the other two sides?`, ["2 inches", "4 inches", "12 inches", "6 inches"], unk, `8 + 8 = 16, 20 − 16 = 4, so each other side is 2 inches.`, 168),
      Q(`Margo's square rug has a perimeter of 32 feet. How long is each side?`, ["8 feet", "16 feet", "4 feet", "28 feet"], unk, `All 4 sides are equal: 32 ${D} 4 = 8 feet.`, 168),
      Q(`Margo says she does not have enough information to find the side lengths of her square rug (perimeter 32 ft). Is she right?`, ["No, a square's 4 sides are equal, so each is 32 ÷ 4", "Yes, she needs to measure one side", "Yes, she needs the area", "No, each side is 32 feet"], unk, `For a square, divide the perimeter by 4.`, 168),
      Q(`A rectangle has sides of 2 inches and 4 inches. A square has the same perimeter. How long is each side of the square?`, ["3 inches", "6 inches", "12 inches", "4 inches"], unk, `Rectangle: 2 + 4 + 2 + 4 = 12 inches. Square: 12 ${D} 4 = 3 inches.`, 168),
      Q(`A square has a perimeter of 20 cm. What is the length of one side?`, ["5 cm", "4 cm", "10 cm", "16 cm"], unk, `20 ${D} 4 = 5 cm.`, 168),
      Q(`A rectangle has a perimeter of 30 m. Its length is 10 m. What is its width?`, ["5 m", "10 m", "20 m", "15 m"], unk, `10 + 10 = 20, 30 − 20 = 10, so each width is 5 m.`, 168),
      Q(`Which equation finds the unknown side? Perimeter 46: 46 = 15 + 7 + 7 + h`, [`46 − 29 = h`, `46 + 29 = h`, `46 ${D} 4 = h`, `15 ${X} 7 = h`], unk, `The known sides add to 29, so h = 46 − 29.`, 167),
      Q(`A pentagon has a perimeter of 40 cm. Four sides are each 9 cm. How long is the fifth side?`, ["4 cm", "36 cm", "8 cm", "9 cm"], unk, `4 ${X} 9 = 36, and 40 − 36 = 4 cm.`, 167)
    ]),

    "g3/11-4": L("11-4", "Solve Problems Involving Area and Perimeter", "Area and Perimeter", "3114", "pp. 169–172",
      { a: "#db2777", b: "#f9a8d4", soft: "#fff0f6", ink: "#831843" }, "🖼️", "I can compare the area and perimeter of figures.", [
      Q(`Poster A is 3 ft by 4 ft. What are its perimeter and area?${rect(3, 4, ["3 ft", "4 ft"], { unit: 20 })}`, ["14 ft and 12 square feet", "12 ft and 14 square feet", "7 ft and 12 square feet", "14 ft and 7 square feet"], pa, `Perimeter 3 + 4 + 3 + 4 = 14 ft; area 3 ${X} 4 = 12 square feet.`, 170),
      Q(`Poster B is 2 ft by 6 ft and Poster C is 4 ft by 4 ft. What is the same about them?`, ["The same perimeter (16 ft), but different areas", "The same area, but different perimeters", "The same perimeter and area", "Nothing is the same"], pa, `B: 2 + 6 + 2 + 6 = 16 ft, area 12. C: 16 ft, area 16.`, 170),
      Q(`Posters A (3 ft by 4 ft) and B (2 ft by 6 ft) both have an area of 12 square feet. Do they have the same perimeter?`, ["No: A is 14 ft and B is 16 ft", "Yes, both are 12 ft", "Yes, both are 16 ft", "No: A is 16 ft and B is 14 ft"], pa, `Figures with the same area can have different perimeters.`, 170),
      Q(`Is it always true that two rectangles with the same perimeter have the same area?`, ["No, they can have different areas", "Yes, always", "Only if they are squares", "Only if they are big"], pa, `A 2 × 6 and a 4 × 4 rectangle both have perimeter 16, but areas 12 and 16.`, 169),
      Q(`Booth A is 7 ft by 7 ft and Booth C is 6 ft by 8 ft. Which has the greater area?`, ["Booth A: 49 square feet", "Booth C: 48 square feet", "They are the same", "You cannot tell"], pa, `7 ${X} 7 = 49 and 6 ${X} 8 = 48. Both have a perimeter of 28 ft.`, 170),
      Q(`What are the perimeter and area of a 9 m by 4 m rectangle?`, ["26 m and 36 square m", "36 m and 26 square m", "13 m and 36 square m", "26 m and 13 square m"], pa, `9 + 4 + 9 + 4 = 26 m; 9 ${X} 4 = 36 square meters.`, 171),
      Q(`What are the perimeter and area of a 10 in. by 1 in. rectangle?`, ["22 in. and 10 square in.", "11 in. and 10 square in.", "10 in. and 22 square in.", "20 in. and 10 square in."], pa, `10 + 1 + 10 + 1 = 22 in.; 10 ${X} 1 = 10 square inches.`, 171),
      Q(`A square has sides of 5 ft. What are its perimeter and area?`, ["20 ft and 25 square ft", "25 ft and 20 square ft", "10 ft and 25 square ft", "20 ft and 10 square ft"], pa, `4 ${X} 5 = 20 ft; 5 ${X} 5 = 25 square feet.`, 171),
      Q(`A square has sides of 6 yd. What are its perimeter and area?`, ["24 yd and 36 square yd", "36 yd and 24 square yd", "12 yd and 36 square yd", "24 yd and 12 square yd"], pa, `4 ${X} 6 = 24 yd; 6 ${X} 6 = 36 square yards.`, 171),
      Q(`A rectangle has an area of 20 square centimeters. Which could be its length and width?`, ["5 cm and 4 cm", "10 cm and 10 cm", "16 cm and 4 cm", "8 cm and 3 cm"], pa, `5 ${X} 4 = 20. (10 ${X} 2 and 20 ${X} 1 also work.)`, 171),
      Q(`A rectangular patch of grass has a perimeter of 24 feet. One side is 10 feet. How long are the other sides?`, ["10 ft and 2 ft and 2 ft", "14 ft each", "12 ft each", "4 ft each"], unk, `10 + 10 = 20, 24 − 20 = 4, so the other two sides are 2 ft each.`, 171),
      Q(`Penny's square has 4-unit sides: perimeter 16 units and area 16 square units. She says perimeter and area are always the same number. Which example shows she is wrong?`, ["A 5 by 2 rectangle: perimeter 14, area 10", "A 4 by 4 square: perimeter 16, area 16", "A 6 by 3 rectangle: perimeter 18, area 18"], pa, `5 + 2 + 5 + 2 = 14, but 5 ${X} 2 = 10. They are different.`, 172),
      Q(`Which rectangle has a perimeter of 22 m?`, ["6 m by 5 m", "11 m by 2 m", "10 m by 2 m", "6 m by 6 m"], pa, `6 + 5 + 6 + 5 = 22 m. (11 by 2 is 26 m.)`, 172),
      Q(`Two rooms are each covered with 36 square feet of tile but have different lengths. How is that possible?`, ["Different rectangles can have the same area, like 6 × 6 and 9 × 4", "It is not possible", "One room must be bigger", "The tiles are different sizes"], pa, `6 ${X} 6 = 36 and 9 ${X} 4 = 36.`, 172),
      Q(`Which two rectangles have the same perimeter but different areas?`, ["3 by 5 and 4 by 4", "2 by 6 and 3 by 4", "2 by 2 and 1 by 4", "5 by 5 and 5 by 5"], pa, `3 by 5: perimeter 16, area 15. 4 by 4: perimeter 16, area 16.`, 172)
    ]),

    "g3/11-5": L("11-5", "Solve Problems Involving Measurement", "Measurement Problems", "3115", "pp. 175–178",
      { a: "#4f46e5", b: "#a5b4fc", soft: "#eef0ff", ink: "#1e1b4b" }, "🧶", "I can solve word problems involving length measurements.", [
      Q(`Tre needs 6 inches of string for each wristband. How much string for 8 wristbands?`, ["48 inches", "14 inches", "42 inches", "54 inches"], meas, `8 ${X} 6 = 48 inches.`, 176),
      Q(`Tre decomposed 6 to find 8 ${X} 6. Which is correct?`, [`8 ${X} 3 + 8 ${X} 3 = 24 + 24`, `8 ${X} 3 + 3`, `8 + 6`, `8 ${X} 2 + 6`], meas, `6 = 3 + 3, so 8 ${X} 6 = 24 + 24 = 48.`, 176),
      Q(`A 72-meter field is split into 8 equal lengths. How long is each part?`, ["9 meters", "8 meters", "64 meters", "80 meters"], meas, `72 ${D} 8 = 9 meters.`, 176),
      Q(`49 feet of rope is cut into pieces 7 feet long. Which equation describes it?`, [`49 ${D} 7 = p`, `49 ${X} 7 = p`, `49 + 7 = p`, `49 − 7 = p`], meas, `Equal pieces → divide: 49 ${D} 7 = 7 pieces.`, 177),
      Q(`9 strips of paper are each 6 inches long. What is their total length?`, ["54 inches", "15 inches", "45 inches", "63 inches"], meas, `9 ${X} 6 = 54 inches.`, 177),
      Q(`Someone walks 4 miles each day for 8 days. How far is that?`, ["32 miles", "12 miles", "2 miles", "36 miles"], meas, `8 ${X} 4 = 32 miles.`, 177),
      Q(`10 yards of fabric is cut into 5 equal pieces. How long is each piece?`, ["2 yards", "5 yards", "50 yards", "15 yards"], meas, `10 ${D} 5 = 2 yards.`, 177),
      Q(`Layla uses 6 pieces of yarn, each 7 inches long. How much yarn is that?`, ["42 inches", "13 inches", "48 inches", "36 inches"], meas, `6 ${X} 7 = 42 inches.`, 177),
      Q(`Layla uses pieces 9 inches long for a total of 45 inches. How many pieces?`, ["5", "36", "54", "4"], meas, `45 ${D} 9 = 5 pieces.`, 177),
      Q(`3 boxes, each 6 feet long, are lined up along a wall. What is their total length?`, ["18 feet", "9 feet", "2 feet", "24 feet"], meas, `3 ${X} 6 = 18 feet.`, 177),
      Q(`A 64-inch board is cut into 8 equal sections. How long is each section?`, ["8 inches", "56 inches", "72 inches", "6 inches"], meas, `64 ${D} 8 = 8 inches.`, 177),
      Q(`Mandy makes 4 bracelets with 9 inches of string each. Which equation finds the total?`, [`4 ${X} 9 = s`, `9 ${D} 4 = s`, `9 − 4 = s`, `4 + 9 = s`], meas, `4 ${X} 9 = 36 inches.`, 178),
      Q(`Sheila tapes 4 same-size postcards together. The total length is 24 inches. How long is each postcard?`, ["6 inches", "20 inches", "28 inches", "96 inches"], meas, `24 ${D} 4 = 6 inches.`, 178),
      Q(`A 28-foot-wide classroom is divided into 4 sections of equal width. How wide is each section?`, ["7 feet", "24 feet", "32 feet", "112 feet"], meas, `28 ${D} 4 = 7 feet.`, 178),
      Q(`The track is 400 meters. Sahir ran half of it. Esme ran half of what Sahir ran. How far did Esme run?`, ["100 meters", "200 meters", "50 meters", "300 meters"], meas, `400 ${D} 2 = 200 m for Sahir, and 200 ${D} 2 = 100 m for Esme.`, 178)
    ])
  });
})();
