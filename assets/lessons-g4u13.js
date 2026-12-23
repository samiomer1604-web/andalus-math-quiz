/* Grade 4 · Reveal Math · Unit 13: Units of Measurement and Data (Lessons 13-1 to 13-11)
   Questions follow the Student Edition (Vol. 2, pp. 161–206). First choice is correct (shuffled on screen).
   Compact form: Q(question, choices, mini-lesson, explanation, page); M(title, idea, example, steps, answer). */
(function () {
  var mx = (w, n, d) => `${w}${f(n, d)}`;
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) =>
    ({ num, grade: 4, topic: 13, title, short, pin, pages, theme, icon, goal, questions });

  // shared mini-lessons
  const metric = M("Metric units", `1 km = 1,000 m · 1 m = 100 cm · 1 cm = 10 mm · 1 kg = 1,000 g · 1 L = 1,000 mL. Larger → smaller unit: <b>multiply</b>.`, `3 m = ? cm`, [`1 m = 100 cm`, `3 × 100 = 300`], "300 cm");
  const weight = M("Customary weight", `1 lb = 16 oz · 1 ton = 2,000 lb. Larger → smaller unit: multiply.`, `3 lb = ? oz`, [`3 × 16 = 48`], "48 oz");
  const cap = M("Customary capacity", `1 c = 8 fl oz · 1 pt = 2 c · 1 qt = 2 pt · 1 gal = 4 qt.`, `3 qt = ? pt`, [`3 × 2 = 6`], "6 pt");
  const time = M("Units of time", `1 hour = 60 minutes · 1 minute = 60 seconds.`, `2 hours = ? minutes`, [`2 × 60 = 120`], "120 min");
  const perim = M("Perimeter formula", `P = (2 × l) + (2 × w), or P = 2 × (l + w).`, `l = 7, w = 3`, [`2 × (7 + 3)`, `2 × 10 = 20`], "20");
  const area = M("Area formula", `A = l × w. To find a missing side, divide the area by the known side.`, `l = 6, w = 4`, [`6 × 4 = 24`], "24 square units");
  const plot = M("Line plots", `Each X is one data value. Count Xs to find how many; use the values on the line to add or subtract.`, `Xs at 1, 1, 2`, [`Total 1 + 1 + 2 = 4`], "4");
  const elapsed = M("Elapsed time", `Jump on an open number line: whole hours first, then minutes.`, `2:15 to 4:40`, [`+2 h → 4:15`, `+25 min → 4:40`, `2 h 25 min`], "2 h 25 min");

  Object.assign(window.LESSONS, {
    "g4/13-1": L("13-1", "Relate Metric Units", "Metric Units", "4131", "pp. 161–164",
      { a: "#16a34a", b: "#a3e635", soft: "#effbe6", ink: "#14532d" }, "📏", "I can convert larger metric units to smaller metric units.", [
      Q(`The Broad Street mural is 5 meters long. The Central Avenue mural is 485 centimeters. Which is longer?`, ["Broad Street (500 cm)", "Central Avenue (485 cm)", "They are the same", "You cannot tell"], metric, `5 m = 5 × 100 = 500 cm, and 500 > 485.`, 162),
      Q(`Mr. Decker needs 7 liters of paint. How many milliliters is that?`, ["7,000 mL", "700 mL", "70 mL", "70,000 mL"], metric, `7 × 1,000 = 7,000 mL.`, 162),
      Q(`12 meters = ? centimeters`, ["1,200", "120", "12,000", "112"], metric, `12 × 100 = 1,200 cm.`, 163),
      Q(`8 kilograms = ? grams`, ["8,000", "800", "80", "80,000"], metric, `8 × 1,000 = 8,000 g.`, 163),
      Q(`14 centimeters = ? millimeters`, ["140", "1,400", "14", "24"], metric, `14 × 10 = 140 mm.`, 163),
      Q(`25 liters = ? milliliters`, ["25,000", "2,500", "250", "250,000"], metric, `25 × 1,000 = 25,000 mL.`, 163),
      Q(`6 meters = ? millimeters`, ["6,000", "600", "60", "60,000"], metric, `1 m = 1,000 mm, so 6 × 1,000 = 6,000 mm.`, 163),
      Q(`10 liters = 10,000 ___`, ["milliliters", "liters", "kilograms", "meters"], metric, `1 L = 1,000 mL, so 10 L = 10,000 mL.`, 163),
      Q(`200 meters = 20,000 ___`, ["centimeters", "millimeters", "kilometers", "meters"], metric, `200 × 100 = 20,000, and 1 m = 100 cm.`, 163),
      Q(`A kettle holds 2 L. How many milliliters of water fill it?`, ["2,000 mL", "200 mL", "20 mL", "20,000 mL"], metric, `2 × 1,000 = 2,000 mL.`, 163),
      Q(`An inchworm crawls 3 meters. Which shows the same distance in smaller units?`, ["300 cm or 3,000 mm", "30 cm or 300 mm", "3,000 cm or 300 mm", "0.3 cm"], metric, `3 m = 300 cm = 3,000 mm.`, 163),
      Q(`A box of paper weighs 9 kilograms. Does it weigh more than 9,000 grams?`, ["No, 9 kg is exactly 9,000 g", "Yes", "No, it is 900 g", "Yes, it is 90,000 g"], metric, `9 × 1,000 = 9,000 g, the same weight.`, 163),
      Q(`In 6 kilometers there are 6,000 meters. Why does the number increase?`, ["Meters are smaller units, so more of them are needed", "Kilometers are smaller", "Because you add 1,000", "It doesn't increase"], metric, `Converting to a smaller unit always needs more units.`, 164),
      Q(`Noah measures 2 liters of fluid. What is that in milliliters?`, ["2,000 mL", "200 mL", "2 mL", "20 mL"], metric, `2 × 1,000 = 2,000 mL.`, 164),
      Q(`Asher runs 1,000 m and his mother runs 5 km. How far do they run in all?`, ["6,000 m (6 km)", "1,005 m", "5,001 m", "15 km"], metric, `5 km = 5,000 m; 5,000 + 1,000 = 6,000 m.`, 164)
    ]),

    "g4/13-2": L("13-2", "Relate Customary Units of Weight", "Customary Weight", "4132", "pp. 165–168",
      { a: "#ff7a45", b: "#ffc53d", soft: "#fff4e6", ink: "#7a2e0e" }, "⚖️", "I can convert customary units of weight.", [
      Q(`Teri has 3 pounds of flour and uses 4 ounces per roll. How many rolls can she make?`, ["12 rolls", "7 rolls", "48 rolls", "16 rolls"], weight, `3 lb = 48 oz; 48 ÷ 4 = 12 rolls.`, 166),
      Q(`5 pounds = ? ounces`, ["80", "21", "50", "160"], weight, `5 × 16 = 80 oz.`, 167),
      Q(`8 tons = ? pounds`, ["16,000", "8,000", "1,600", "160,000"], weight, `8 × 2,000 = 16,000 lb.`, 167),
      Q(`4 pounds = ? ounces`, ["64", "20", "40", "48"], weight, `4 × 16 = 64 oz.`, 167),
      Q(`5 tons = ? pounds`, ["10,000", "5,000", "1,000", "100,000"], weight, `5 × 2,000 = 10,000 lb.`, 167),
      Q(`? ounces = 6 pounds`, ["96", "60", "22", "106"], weight, `6 × 16 = 96 oz.`, 167),
      Q(`? pounds = 7 tons`, ["14,000", "7,000", "1,400", "2,007"], weight, `7 × 2,000 = 14,000 lb.`, 167),
      Q(`10 pounds = 160 ___`, ["ounces", "tons", "pounds", "grams"], weight, `10 × 16 = 160, and 1 lb = 16 oz.`, 167),
      Q(`Mike bought 7 pounds of tomatoes. How many ounces is that?`, ["112 oz", "23 oz", "70 oz", "14 oz"], weight, `7 × 16 = 112 oz.`, 167),
      Q(`A minivan weighs 3 tons. A truck weighs 8,000 pounds. Which weighs more?`, ["The truck (3 tons = 6,000 lb)", "The minivan", "They weigh the same", "You cannot tell"], weight, `3 × 2,000 = 6,000 lb < 8,000 lb.`, 167),
      Q(`Jack bought ${mx(1, 1, 2)} pounds of bananas. How many ounces?`, ["24 oz", "16 oz", "32 oz", "18 oz"], weight, `1 lb = 16 oz and ${f(1, 2)} lb = 8 oz; 16 + 8 = 24 oz.`, 168),
      Q(`A truck weighs ${mx(2, 3, 4)} tons. What is that in pounds?`, ["5,500 lb", "4,750 lb", "2,750 lb", "6,000 lb"], weight, `2 tons = 4,000 lb; ${f(3, 4)} ton = 1,500 lb; total 5,500 lb.`, 168),
      Q(`Mark delivers 1 ton of fertilizer and spreads 50 pounds a day. How many days does it last?`, ["40 days", "20 days", "50 days", "200 days"], weight, `1 ton = 2,000 lb; 2,000 ÷ 50 = 40 days.`, 168),
      Q(`Reeb's sells a 10-pound watermelon for $5; Sally's sells a 165-ounce watermelon for $5. Which is the better buy?`, ["Sally's (165 oz > 160 oz)", "Reeb's (10 lb is more)", "They are the same", "You cannot tell"], weight, `10 lb = 160 oz, so the 165-oz melon is bigger for the same price.`, 168),
      Q(`Why is the number of ounces greater than the number of pounds for the same weight?`, ["An ounce is smaller, so more ounces are needed", "Ounces are bigger", "Because 16 > 1 always", "They are not"], weight, `1 lb = 16 oz: smaller units → bigger number.`, 167)
    ]),

    "g4/13-3": L("13-3", "Relate Customary Units of Capacity", "Customary Capacity", "4133", "pp. 169–172",
      { a: "#0ea5e9", b: "#22d3ee", soft: "#e6f8fd", ink: "#0c4a6e" }, "🥛", "I can convert customary units of capacity.", [
      Q(`Leah made 5 quarts of sauce. How many 1-pint containers can she fill?`, ["10", "5", "20", "2"], cap, `1 qt = 2 pt, so 5 × 2 = 10 pints.`, 170),
      Q(`How many 1-cup containers can Leah fill with 5 quarts?`, ["20", "10", "5", "40"], cap, `1 qt = 4 c, so 5 × 4 = 20 cups.`, 170),
      Q(`6 cups = ? fluid ounces`, ["48", "14", "60", "12"], cap, `6 × 8 = 48 fl oz.`, 171),
      Q(`8 quarts = ? pints`, ["16", "4", "32", "10"], cap, `8 × 2 = 16 pints.`, 171),
      Q(`? quarts = 4 gallons`, ["16", "8", "1", "40"], cap, `4 × 4 = 16 quarts.`, 171),
      Q(`? cups = 7 pints`, ["14", "28", "9", "70"], cap, `7 × 2 = 14 cups.`, 171),
      Q(`Jerry's coffee pot holds 4 cups. How many fluid ounces?`, ["32 fl oz", "12 fl oz", "48 fl oz", "16 fl oz"], cap, `4 × 8 = 32 fl oz.`, 171),
      Q(`The teams drink 10 gallons of water. How many quarts?`, ["40 qt", "20 qt", "14 qt", "100 qt"], cap, `10 × 4 = 40 quarts.`, 171),
      Q(`Kelly's recipe uses 16 quarts of water. How many gallons?`, ["4 gal", "64 gal", "8 gal", "12 gal"], cap, `4 quarts make 1 gallon: 16 ÷ 4 = 4 gallons.`, 171),
      Q(`Ben used 40 pints of water to fill an aquarium. How many quarts?`, ["20 qt", "80 qt", "10 qt", "160 qt"], cap, `2 pints make 1 quart: 40 ÷ 2 = 20 quarts.`, 171),
      Q(`A pitcher holds 18 pints; a punch bowl holds 3 gallons. Which holds more?`, ["The punch bowl (24 pints)", "The pitcher", "They hold the same", "You cannot tell"], cap, `3 gal = 12 qt = 24 pt > 18 pt.`, 172),
      Q(`Jack used ${mx(2, 1, 2)} quarts of oil. How many pints?`, ["5 pints", "4 pints", "6 pints", "10 pints"], cap, `2 qt = 4 pt and ${f(1, 2)} qt = 1 pt: 5 pints.`, 172),
      Q(`Celia made 12 quarts of lemonade and fills 2-cup bottles. How many bottles?`, ["24", "12", "48", "6"], cap, `12 qt = 48 cups; 48 ÷ 2 = 24 bottles.`, 172),
      Q(`Geraldo's indoor faucet fills 7 cups in 30 seconds; the outdoor faucet fills 2 quarts in 30 seconds. Which is faster?`, ["Outdoor (2 qt = 8 cups)", "Indoor (7 cups)", "They are the same", "You cannot tell"], cap, `2 quarts = 8 cups > 7 cups.`, 172),
      Q(`How is converting capacity like converting length?`, ["Both multiply to change a larger unit to a smaller unit", "Both divide by 10", "Both use 16", "They are not alike"], cap, `Larger → smaller: multiply by the number of small units in one large unit.`, 172)
    ]),

    "g4/13-4": L("13-4", "Convert Units of Time", "Units of Time", "4134", "pp. 173–176",
      { a: "#7c5cff", b: "#b197fc", soft: "#f1edff", ink: "#3b1f8f" }, "⏱️", "I can convert larger units of time to smaller units.", [
      Q(`Dora's family drove ${mx(3, 1, 2)} hours. How many minutes?`, ["210 min", "180 min", "330 min", "200 min"], time, `(3 × 60) + (${f(1, 2)} × 60) = 180 + 30 = 210 minutes.`, 174),
      Q(`It took 7 minutes to set up lunch. How many seconds?`, ["420 s", "67 s", "700 s", "360 s"], time, `7 × 60 = 420 seconds.`, 174),
      Q(`5 hours = ? minutes`, ["300", "65", "500", "350"], time, `5 × 60 = 300.`, 175),
      Q(`10 minutes = ? seconds`, ["600", "100", "160", "1,000"], time, `10 × 60 = 600.`, 175),
      Q(`7 hours = ? minutes`, ["420", "67", "700", "360"], time, `7 × 60 = 420.`, 175),
      Q(`6 minutes = ? seconds`, ["360", "66", "600", "300"], time, `6 × 60 = 360.`, 175),
      Q(`? hours = 360 minutes`, ["6", "36", "60", "3"], time, `360 ÷ 60 = 6 hours.`, 175),
      Q(`? hours = 900 minutes`, ["15", "90", "9", "54"], time, `900 ÷ 60 = 15 hours.`, 175),
      Q(`Salma volunteered 4 hours. How many minutes?`, ["240 min", "64 min", "400 min", "120 min"], time, `4 × 60 = 240 minutes.`, 175),
      Q(`Lola sang for 4 minutes. Selina sang for 220 seconds. Who sang longer?`, ["Lola (240 seconds)", "Selina", "The same", "You cannot tell"], time, `4 × 60 = 240 s > 220 s.`, 175),
      Q(`Chad runs his part in 3 minutes; Nathan runs his in 150 seconds. Who took longer, and by how much?`, ["Chad, by 30 seconds", "Nathan, by 30 seconds", "Chad, by 147 seconds", "They took the same time"], time, `3 min = 180 s; 180 − 150 = 30 s.`, 175),
      Q(`Kyle converted ${mx(4, 1, 4)} hours to 244 minutes. Is he right?`, ["No, it is 255 minutes", "Yes", "No, it is 425 minutes", "No, it is 240 minutes"], time, `4 × 60 = 240 and ${f(1, 4)} × 60 = 15: 255 minutes.`, 176),
      Q(`Leann spent 3 hours online, the same each day for 5 days. How many minutes a day?`, ["36 min", "180 min", "60 min", "15 min"], time, `3 h = 180 min; 180 ÷ 5 = 36 minutes.`, 176),
      Q(`Diane boiled an egg for ${mx(9, 1, 2)} minutes. How many seconds?`, ["570 s", "540 s", "950 s", "600 s"], time, `9 × 60 = 540, plus 30 = 570 seconds.`, 176),
      Q(`How many minutes are in one week?`, ["10,080", "1,440", "168", "420"], time, `1 day = 24 × 60 = 1,440 min; 7 × 1,440 = 10,080 minutes.`, 176)
    ]),

    "g4/13-5": L("13-5", "Solve Problems That Involve Units of Measure", "Metric Problems", "4135", "pp. 177–180",
      { a: "#e11d48", b: "#fb7185", soft: "#fff0f3", ink: "#7f1d1d" }, "📚", "I can solve problems involving metric units of measure.", [
      Q(`A shelf holds at most 5,000 g. A frame and plants have a mass of 3 kg 245 g. What is the greatest mass of two vases that can be added?`, ["1,755 g", "2,755 g", "3,245 g", "8,245 g"], M("Convert, then solve in steps", `Write all masses in grams before adding or subtracting.`, `3 kg 200 g = ? g`, [`3,000 + 200`, `3,200 g`], "3,200 g"), `3 kg 245 g = 3,245 g; 5,000 − 3,245 = 1,755 g.`, 178),
      Q(`Jonah mixes 500 mL of honey with 4 L of tea and shares it equally into 5 containers. How much in each?`, ["900 mL", "100 mL", "800 mL", "4,500 mL"], metric, `4 L = 4,000 mL; 4,500 ÷ 5 = 900 mL.`, 178),
      Q(`Lacey walks ${mx(1, 1, 2)} km and Hsu walks 2 km. How many meters in all?`, ["3,500 m", "350 m", "1,700 m", "2,150 m"], metric, `1,500 m + 2,000 m = 3,500 m.`, 179),
      Q(`Jeanette made 6 L of soup and serves 5,500 mL. How many milliliters remain?`, ["500 mL", "5,494 mL", "1,500 mL", "50 mL"], metric, `6 L = 6,000 mL; 6,000 − 5,500 = 500 mL.`, 179),
      Q(`A restaurant buys 8 sacks of potatoes, 5 kg each. How many grams?`, ["40,000 g", "4,000 g", "13,000 g", "400 g"], metric, `8 × 5 = 40 kg = 40,000 g.`, 179),
      Q(`Niamh has 320 cm of red ribbon and 6,300 mm of blue. How many more millimeters of blue?`, ["3,100 mm", "5,980 mm", "6,620 mm", "3,200 mm"], metric, `320 cm = 3,200 mm; 6,300 − 3,200 = 3,100 mm.`, 179),
      Q(`A recipe uses 100 mL of olive oil. How many times can Saffron make it with 1 liter?`, ["10 times", "100 times", "1 time", "1,000 times"], metric, `1 L = 1,000 mL; 1,000 ÷ 100 = 10.`, 179),
      Q(`Sylvia mixes 30 mL of red dye and 40 mL of yellow. How much orange dye?`, ["70 mL", "10 mL", "1,200 mL", "7 L"], metric, `30 + 40 = 70 mL.`, 179),
      Q(`A melon weighs 3,950 g. Terrance's bag holds 4 kg. Can he carry it?`, ["Yes, 4 kg = 4,000 g > 3,950 g", "No, it is too heavy", "Only exactly", "You cannot tell"], metric, `4,000 g is more than 3,950 g.`, 180),
      Q(`A boy is 2 m tall. His sister is half his height. How many centimeters tall is she?`, ["100 cm", "1 cm", "200 cm", "50 cm"], metric, `2 m = 200 cm; half is 100 cm.`, 180),
      Q(`A jug holds 1 L and has 820 mL of water. How much more is needed to fill it?`, ["180 mL", "820 mL", "1,820 mL", "280 mL"], metric, `1,000 − 820 = 180 mL.`, 180),
      Q(`Berries cost $10 for 1 kg at the store, or $0.50 for 100 g at the market. Which is the better buy?`, ["The market ($5 for 1 kg)", "The store", "They cost the same", "You cannot tell"], metric, `1 kg = 1,000 g = 10 × 100 g, so 10 × $0.50 = $5 at the market.`, 180),
      Q(`When should you convert units before solving a problem?`, ["When the measurements use different units", "Never", "Only when dividing", "Only for money"], metric, `Quantities must be in the same unit before you add, subtract or compare them.`, 180),
      Q(`Which bar-model equation finds the vase mass in Chuck's problem?`, ["3,245 + x = 5,000", "3,245 − x = 5,000", "5,000 + 3,245 = x", "x − 5,000 = 3,245"], metric, `Frame and plants + vases = 5,000 g, so x = 5,000 − 3,245.`, 178),
      Q(`5 kg 300 g = ? g`, ["5,300 g", "5,030 g", "530 g", "8,000 g"], metric, `5,000 + 300 = 5,300 g.`, 178)
    ]),

    "g4/13-6": L("13-6", "Solve More Problems That Involve Units of Measure", "Customary & Time Problems", "4136", "pp. 183–186",
      { a: "#ff9f1c", b: "#ffd60a", soft: "#fff7e0", ink: "#7a4a00" }, "🎬", "I can solve problems involving customary units and time.", [
      Q(`Lola watched a movie from 3:45 p.m. to 5:55 p.m. How long did she watch?`, ["2 hours 10 minutes", "2 hours 55 minutes", "1 hour 10 minutes", "3 hours 10 minutes"], elapsed, `3:45 → 4:45 → 5:45 is 2 hours; then 10 minutes to 5:55.`, 184),
      Q(`Julian reads 2 hours a week. So far: 32, 18 and 26 minutes. How many more minutes?`, ["44 min", "76 min", "196 min", "54 min"], time, `2 h = 120 min; 32 + 18 + 26 = 76; 120 − 76 = 44.`, 184),
      Q(`Derinda's dog weighs 4 lb and Elizabeth's weighs ${mx(5, 1, 4)} lb. What is their combined weight in ounces?`, ["148 oz", "92 oz", "84 oz", "64 oz"], weight, `4 lb = 64 oz; ${mx(5, 1, 4)} lb = 84 oz; 64 + 84 = 148 oz.`, 185),
      Q(`Fasil makes 3 gallons of soup and fills 1-quart containers. How many containers?`, ["12", "3", "6", "24"], cap, `3 × 4 = 12 quarts.`, 185),
      Q(`Jasmine has ${mx(3, 2, 3)} yards of lace and uses 20 inches for each of 5 pillows. How much is left? (1 yd = 36 in.)`, ["32 inches", "100 inches", "12 inches", "1 yard"], M("Yards to inches", `1 yd = 36 in. ${f(1, 3)} yd = 12 in.`, `${mx(1, 1, 3)} yd = ? in.`, [`36 + 12`, `48 in.`], "48 in."), `${mx(3, 2, 3)} yd = 108 + 24 = 132 in.; 5 × 20 = 100; 132 − 100 = 32 inches.`, 185),
      Q(`Helen gardened from 2:20 p.m. to 6:15 p.m. How many minutes?`, ["235 min", "395 min", "355 min", "215 min"], elapsed, `2:20 → 5:20 is 3 h (180 min); 5:20 → 6:15 is 55 min; 235 minutes.`, 185),
      Q(`A vine grows ${f(1, 2)} foot each week. How many inches in 6 weeks?`, ["36 inches", "3 inches", "6 inches", "72 inches"], M("Feet to inches", `1 ft = 12 in., so ${f(1, 2)} ft = 6 in.`, `${f(1, 2)} ft × 4`, [`6 × 4 = 24 in.`], "24 in."), `6 in. × 6 = 36 inches.`, 185),
      Q(`Hannah has 3 quarts of blueberries and 7 pints of raspberries. How many pints of berries?`, ["13 pints", "10 pints", "17 pints", "6 pints"], cap, `3 qt = 6 pt; 6 + 7 = 13 pints.`, 185),
      Q(`How much more does a ${mx(6, 1, 2)}-ton elephant weigh than an 8,000-pound hippo?`, ["5,000 lb", "1,500 lb", "13,000 lb", "21,000 lb"], weight, `${mx(6, 1, 2)} tons = 13,000 lb; 13,000 − 8,000 = 5,000 lb.`, 186),
      Q(`One game ends at 10:15 a.m. and the next starts at 1:20 p.m. How many minutes between them?`, ["185 min", "305 min", "65 min", "205 min"], elapsed, `10:15 → 1:15 is 3 h (180 min); + 5 min = 185 minutes.`, 186),
      Q(`Jess swam 400 yards in 14 minutes. Christina swam 960 feet in the same time. Who swam faster? (1 yd = 3 ft)`, ["Jess (1,200 feet)", "Christina", "The same", "You cannot tell"], M("Yards to feet", `1 yd = 3 ft.`, `100 yd = ? ft`, [`300 ft`], "300"), `400 × 3 = 1,200 ft > 960 ft.`, 186),
      Q(`A movie lasts 2 hours 8 minutes and ends at 2:24 p.m. When did it start?`, ["12:16 p.m.", "12:32 p.m.", "4:32 p.m.", "12:24 p.m."], elapsed, `2:24 − 2 h = 12:24; − 8 min = 12:16 p.m.`, 186),
      Q(`A concert is from 12:15 p.m. to 2:45 p.m. How long is it?`, ["2 hours 30 minutes", "2 hours", "3 hours 30 minutes", "2 hours 15 minutes"], elapsed, `12:15 → 2:15 is 2 h; + 30 min to 2:45.`, 186),
      Q(`How does an open number line help find elapsed time?`, ["You jump hours, then minutes, and add the jumps", "You subtract the minutes only", "You count every minute", "It doesn't help"], elapsed, `Jumps make it easy to cross the hour.`, 184),
      Q(`Which is the same as 3 gallons?`, ["12 quarts", "6 quarts", "24 quarts", "3 quarts"], cap, `3 × 4 = 12 quarts.`, 185)
    ]),

    "g4/13-7": L("13-7", "Solve Problems Using a Perimeter Formula", "Perimeter Formula", "4137", "pp. 187–190",
      { a: "#00b894", b: "#55efc4", soft: "#e8fbf4", ink: "#0b4f3c" }, "🥕", "I can use a formula to solve perimeter problems.", [
      Q(`Keira's garden is 12 yd by 6 yd. How many yards of fencing?`, ["36 yd", "72 yd", "18 yd", "24 yd"], perim, `P = (2 × 12) + (2 × 6) = 24 + 12 = 36 yd.`, 188),
      Q(`Keira uses 48 yd of fencing for a garden 12 yd long. What is the width?`, ["12 yd", "24 yd", "36 yd", "4 yd"], perim, `48 = 2 × (12 + w), so 12 + w = 24 and w = 12 yd.`, 188),
      Q(`A rectangle is 6 ft by 5 ft. What is its perimeter?`, ["22 ft", "30 ft", "11 ft", "16 ft"], perim, `2 × (6 + 5) = 22 ft.`, 189),
      Q(`A rectangle is 14 yd by 7 yd. What is its perimeter?`, ["42 yd", "98 yd", "21 yd", "35 yd"], perim, `2 × (14 + 7) = 42 yd.`, 189),
      Q(`l = 10 miles, w = 4 miles. P = ?`, ["28 miles", "40 miles", "14 miles", "24 miles"], perim, `2 × (10 + 4) = 28 miles.`, 189),
      Q(`l = 5 km, w = 2 km. P = ?`, ["14 km", "10 km", "7 km", "12 km"], perim, `(2 × 5) + (2 × 2) = 14 km.`, 189),
      Q(`l = 8 m, w = 5 m. P = ?`, ["26 m", "40 m", "13 m", "21 m"], perim, `2 × 13 = 26 m.`, 189),
      Q(`A square has sides of 5 units. What is its perimeter?`, ["20 units", "25 units", "10 units", "15 units"], perim, `4 × 5 = 20 units.`, 189),
      Q(`A rectangle has length 8 inches and perimeter 24 inches. What is the width?`, ["4 inches", "16 inches", "8 inches", "3 inches"], perim, `24 = 2 × (8 + w) → 8 + w = 12 → w = 4 in.`, 189),
      Q(`A rectangle has length 10 yd and perimeter 36 yd. What is the width?`, ["8 yd", "26 yd", "18 yd", "16 yd"], perim, `36 ÷ 2 = 18; 18 − 10 = 8 yd.`, 189),
      Q(`A playground is 72 ft by 36 ft. What is its perimeter?`, ["216 ft", "108 ft", "2,592 ft", "144 ft"], perim, `2 × (72 + 36) = 2 × 108 = 216 ft.`, 189),
      Q(`Paper has length 8 in. and perimeter 32 in. What is its width?`, ["8 in.", "24 in.", "16 in.", "4 in."], perim, `32 ÷ 2 = 16; 16 − 8 = 8 in.`, 190),
      Q(`A tablecloth is 60 in. wide and its length is ${mx(1, 1, 2)} times the width. What is the perimeter?`, ["300 in.", "150 in.", "240 in.", "5,400 in."], perim, `Length = 90 in.; 2 × (90 + 60) = 300 in.`, 190),
      Q(`A building has one side of 1,000 m and a perimeter of 2,800 m. What is the other side?`, ["400 m", "1,800 m", "800 m", "1,400 m"], perim, `2,800 ÷ 2 = 1,400; 1,400 − 1,000 = 400 m.`, 190),
      Q(`How is the formula P = 2 × (l + w) like adding the sides?`, ["A rectangle has 2 lengths and 2 widths, so it adds them all", "It multiplies the sides", "It only adds two sides", "It is not like adding"], perim, `l + w + l + w = 2 × (l + w).`, 188)
    ]),

    "g4/13-8": L("13-8", "Solve Problems Using an Area Formula", "Area Formula", "4138", "pp. 191–194",
      { a: "#2f80ed", b: "#56ccf2", soft: "#eaf4fe", ink: "#123e75" }, "🟩", "I can use a formula to solve area problems.", [
      Q(`A play area is 15 ft by 9 ft. How many square feet of grass are needed?`, ["135 sq ft", "48 sq ft", "24 sq ft", "150 sq ft"], area, `A = 15 × 9 = 135 square feet.`, 192),
      Q(`A rectangle has an area of 36 sq ft and a width of 4 ft. What is the length?`, ["9 ft", "32 ft", "144 ft", "14 ft"], area, `36 ÷ 4 = 9 ft.`, 192),
      Q(`A rectangle is 7 ft by 5 ft. What is its area?`, ["35 sq ft", "24 sq ft", "12 sq ft", "70 sq ft"], area, `7 × 5 = 35.`, 193),
      Q(`A rectangle is 15 yd by 7 yd. What is its area?`, ["105 sq yd", "44 sq yd", "22 sq yd", "150 sq yd"], area, `15 × 7 = 105.`, 193),
      Q(`l = 12 m, w = 6 m. A = ?`, ["72 sq m", "36 sq m", "18 sq m", "84 sq m"], area, `12 × 6 = 72.`, 193),
      Q(`l = 25 km, w = 4 km. A = ?`, ["100 sq km", "58 sq km", "29 sq km", "125 sq km"], area, `25 × 4 = 100.`, 193),
      Q(`l = 22 miles, w = 5 miles. A = ?`, ["110 sq mi", "54 sq mi", "27 sq mi", "105 sq mi"], area, `22 × 5 = 110.`, 193),
      Q(`A rectangle has area 44 square miles and width 4 miles. What is the length?`, ["11 miles", "40 miles", "176 miles", "48 miles"], area, `44 ÷ 4 = 11 miles.`, 193),
      Q(`A square has area 49 square inches and a side of 7 in. What is the width?`, ["7 in.", "42 in.", "49 in.", "14 in."], area, `49 ÷ 7 = 7 inches (it is a square).`, 193),
      Q(`A garden is 9 ft wide with an area of 144 sq ft. How long is it?`, ["16 ft", "135 ft", "153 ft", "12 ft"], area, `144 ÷ 9 = 16 ft.`, 193),
      Q(`A square piece of cardboard has sides of 18 in. What is its area?`, ["324 sq in.", "72 sq in.", "36 sq in.", "216 sq in."], area, `18 × 18 = 324 square inches.`, 193),
      Q(`A blanket is 60 in. long and its width is half the length. What is the area?`, ["1,800 sq in.", "180 sq in.", "3,600 sq in.", "90 sq in."], area, `Width = 30 in.; 60 × 30 = 1,800 square inches.`, 194),
      Q(`A square has sides of 6 units. Marcus says its area is 24 square units. What is his error?`, ["He found the perimeter; the area is 36 square units", "He is right", "The area is 12", "The area is 66"], area, `6 + 6 + 6 + 6 = 24 is the perimeter; 6 × 6 = 36 is the area.`, 194),
      Q(`A parking lot has area 2,500 sq ft and length 100 ft. What is the width?`, ["25 ft", "250 ft", "2,400 ft", "50 ft"], area, `2,500 ÷ 100 = 25 ft.`, 194),
      Q(`A park has an area of 60 square miles. Which could be its length and width?`, ["10 mi by 6 mi", "30 mi by 30 mi", "50 mi by 10 mi", "20 mi by 40 mi"], area, `10 × 6 = 60. (Also 12 × 5, 15 × 4, 20 × 3…)`, 194)
    ]),

    "g4/13-9": L("13-9", "Solve Problems Involving Perimeter and Area", "Perimeter & Area", "4139", "pp. 195–198",
      { a: "#ff5a5f", b: "#ffb347", soft: "#fff1ea", ink: "#7a1d22" }, "🐕", "I can use area and perimeter formulas to solve problems.", [
      Q(`A sandbox has area 24 sq ft and length 6 ft. What is its perimeter?`, ["20 ft", "24 ft", "10 ft", "30 ft"], M("Area, then perimeter", `Use A = l × w to find the missing side, then P = 2 × (l + w).`, `A = 20, l = 5`, [`w = 4`, `P = 2 × 9 = 18`], "18"), `24 = 6 × w → w = 4; P = 2 × (6 + 4) = 20 ft.`, 196),
      Q(`With 36 feet of fencing, which rectangle gives the dog the most area?`, ["9 ft by 9 ft", "10 ft by 8 ft", "12 ft by 6 ft", "16 ft by 2 ft"], M("Most area", `For a fixed perimeter, the closer to a square, the bigger the area.`, `P = 16`, [`4 × 4 = 16`, `6 × 2 = 12`], "4 by 4"), `9 × 9 = 81 sq ft is the largest (10 × 8 = 80, 12 × 6 = 72, 16 × 2 = 32).`, 196),
      Q(`A billboard has area 48 sq yd and width 4 yd. What is its length?`, ["12 yd", "44 yd", "192 yd", "8 yd"], area, `48 ÷ 4 = 12 yd.`, 197),
      Q(`The billboard is 12 yd by 4 yd. What is its perimeter?`, ["32 yd", "48 yd", "16 yd", "28 yd"], perim, `2 × (12 + 4) = 32 yd.`, 197),
      Q(`A lap pool has area 300 sq ft and length 30 ft. What is its width?`, ["10 ft", "270 ft", "9,000 ft", "20 ft"], area, `300 ÷ 30 = 10 ft.`, 197),
      Q(`The lap pool is 30 ft by 10 ft. What is its perimeter?`, ["80 ft", "300 ft", "40 ft", "60 ft"], perim, `2 × (30 + 10) = 80 ft.`, 197),
      Q(`A koi pond has area 12 sq ft and width 2 ft. What are its length and perimeter?`, ["l = 6 ft, P = 16 ft", "l = 10 ft, P = 24 ft", "l = 6 ft, P = 12 ft", "l = 24 ft, P = 52 ft"], area, `12 ÷ 2 = 6; 2 × (6 + 2) = 16 ft.`, 197),
      Q(`A rug has area 15 sq ft and width 3 ft. What are its length and perimeter?`, ["l = 5 ft, P = 16 ft", "l = 12 ft, P = 30 ft", "l = 5 ft, P = 15 ft", "l = 45 ft, P = 96 ft"], area, `15 ÷ 3 = 5; 2 × (5 + 3) = 16 ft.`, 197),
      Q(`A greenhouse has perimeter 40 ft and length 10 ft. What is its area?`, ["100 sq ft", "400 sq ft", "300 sq ft", "30 sq ft"], M("Perimeter, then area", `Find the missing side from the perimeter, then multiply.`, `P = 20, l = 6`, [`w = 4`, `A = 24`], "24"), `40 ÷ 2 = 20; w = 10; A = 10 × 10 = 100 sq ft.`, 197),
      Q(`A square frame has an area of 400 sq in. What is each side length?`, ["20 in.", "100 in.", "40 in.", "200 in."], area, `20 × 20 = 400, so each side is 20 inches.`, 197),
      Q(`A park has an area of 12 square miles. Which is a possible perimeter?`, ["14 miles (4 by 3)", "12 miles", "7 miles", "48 miles"], area, `4 × 3 = 12 gives P = 14; 6 × 2 gives 16; 12 × 1 gives 26.`, 198),
      Q(`A gardener has 60 inches of edging for a rectangular flowerbed. What is the greatest possible area?`, ["225 sq in. (15 by 15)", "200 sq in. (20 by 10)", "60 sq in.", "900 sq in."], M("Most area", `A square gives the greatest area for a perimeter.`, `P = 24`, [`6 × 6 = 36`], "36"), `60 ÷ 4 = 15; 15 × 15 = 225 square inches.`, 198),
      Q(`A building has area 360,000 sq ft and length 900 ft. What is its width?`, ["400 ft", "40 ft", "4,000 ft", "359,100 ft"], area, `360,000 ÷ 900 = 400 ft.`, 198),
      Q(`What is the difference between perimeter and area?`, ["Perimeter is the distance around; area is the space inside (square units)", "They are the same", "Area is the distance around", "Perimeter uses square units"], perim, `Perimeter adds side lengths; area multiplies length × width.`, 198),
      Q(`A rectangle is 6 ft by 4 ft. What are its perimeter and area?`, ["P = 20 ft, A = 24 sq ft", "P = 24 ft, A = 20 sq ft", "P = 10 ft, A = 24 sq ft", "P = 20 ft, A = 10 sq ft"], perim, `P = 2 × 10 = 20 ft; A = 6 × 4 = 24 sq ft.`, 196)
    ]),

    "g4/13-10": L("13-10", "Display and Interpret Data on a Line Plot", "Line Plots", "4310", "pp. 199–202",
      { a: "#7c5cff", b: "#ff6fd8", soft: "#f3efff", ink: "#3b1f8f" }, "✋", "I can display data in a line plot and interpret it.", [
      Q(`Kade's hand lengths range from 5${f(1, 8)} in. to 6 in. What is the difference between the longest and shortest?`, [`${f(7, 8)} inch`, `1 inch`, `${f(1, 8)} inch`, `${mx(1, 1, 8)} inches`], plot, `6 − 5${f(1, 8)} = ${f(7, 8)} inch.`, 200),
      Q(`On Kade's line plot, 5${f(4, 8)} in. has the most Xs (5). What does that tell you?`, [`5${f(4, 8)} inches was the most common hand length`, `5${f(4, 8)} was the longest hand`, "5 students were measured", "No one had that length"], plot, `The tallest stack of Xs shows the most common value.`, 200),
      Q(`What should you use as the end points of a line plot?`, ["The least and greatest data values", "0 and 100", "Any two numbers", "The two most common values"], plot, `Start at the least value and end at the greatest so all data fits.`, 200),
      Q(`Pencil lengths: 4${f(3, 4)} (4 pencils), 5 (2), 4${f(1, 4)} (3), 4${f(2, 4)} (1). How many Xs go above 4${f(1, 4)}?`, ["3", "4", "1", "2"], plot, `One X for each pencil of that length: 3.`, 200),
      Q(`On the long jump line plot, the Xs go from 3 ft to 4${f(1, 2)} ft. What was the greatest distance?`, [`4${f(1, 2)} feet`, "5 feet", "3 feet", "4 feet"], plot, `The greatest value with an X is 4${f(1, 2)} ft.`, 201),
      Q(`Jackson practised ${mx(1, 1, 2)}, 0, ${f(1, 2)}, 1, 1, 0 and ${mx(1, 1, 2)} hours. How many hours in all?`, [`${mx(5, 1, 2)} hours`, "5 hours", "7 hours", `${mx(4, 1, 2)} hours`], plot, `1½ + 0 + ½ + 1 + 1 + 0 + 1½ = 5½ hours.`, 201),
      Q(`How many Xs would be above 0 on Jackson's saxophone line plot?`, ["2", "0", "1", "7"], plot, `Tuesday and Saturday were 0 hours: 2 Xs.`, 201),
      Q(`Kireka's family hiked 3${f(1, 4)}, 2, 3${f(2, 4)}, 2${f(1, 4)}, 4, 2${f(3, 4)}, 3${f(1, 4)} miles. Which distance was hiked most often?`, [`3${f(1, 4)} miles`, "4 miles", "2 miles", `2${f(3, 4)} miles`], plot, `3${f(1, 4)} appears twice; every other value once.`, 202),
      Q(`What is the difference between the longest and shortest distance Kireka's family hiked?`, ["2 miles", `1${f(3, 4)} miles`, "4 miles", `${f(3, 4)} mile`], plot, `4 − 2 = 2 miles.`, 202),
      Q(`Kireka's family wanted to hike more than 20 miles. Did they?`, ["Yes, 21 miles", "No, 19 miles", "No, exactly 20 miles", "Yes, 24 miles"], plot, `3¼ + 2 + 3½ + 2¼ + 4 + 2¾ + 3¼ = 21 miles.`, 202),
      Q(`How does a line plot help you analyse data?`, ["It shows how often each value occurs and the spread of the data", "It shows only the total", "It hides the data", "It only shows whole numbers"], plot, `You can see the most common value, the range and totals.`, 200),
      Q(`On a line plot of measurements to the nearest ${f(1, 8)} inch, how far apart are the tick marks?`, [`${f(1, 8)} inch`, "1 inch", `${f(1, 2)} inch`, `${f(1, 4)} inch`], plot, `Intervals match the precision of the data: eighths.`, 200),
      Q(`No one had a hand length of 5 in. How does the line plot show this?`, ["There are no Xs above 5", "There is one X above 5", "5 is left off the line", "5 has the most Xs"], plot, `A value with no Xs means no data at that value.`, 200),
      Q(`How many Xs are on a line plot of 7 days of hiking data?`, ["7", "1", "21", "4"], plot, `One X for each data value: 7 days → 7 Xs.`, 202),
      Q(`Jackson practised ${mx(1, 1, 2)} hours on Monday and ${f(1, 2)} hour on Wednesday. How much longer on Monday?`, ["1 hour", "2 hours", `${f(1, 2)} hour`, `${mx(1, 1, 2)} hours`], plot, `${mx(1, 1, 2)} − ${f(1, 2)} = 1 hour.`, 201)
    ]),

    "g4/13-11": L("13-11", "Solve Problems Involving Data on a Line Plot", "Line Plot Problems", "4311", "pp. 203–206",
      { a: "#16a34a", b: "#a3e635", soft: "#effbe6", ink: "#14532d" }, "🌧️", "I can solve problems using data on a line plot.", [
      Q(`The greatest rainfall in New York was ${f(3, 4)} in. and in Chicago ${f(2, 4)} in. What is the difference?`, [`${f(1, 4)} inch`, `${f(5, 4)} inches`, `${f(1, 2)} inch`, "1 inch"], plot, `${f(3, 4)} − ${f(2, 4)} = ${f(1, 4)} inch.`, 204),
      Q(`New York's rainfall: 0, 0, ${f(1, 4)}, ${f(1, 4)}, ${f(1, 4)}, ${f(1, 4)}, ${f(2, 4)}. What was the total?`, [`${mx(1, 2, 4)} inches`, `${f(4, 4)} inch`, `${f(3, 4)} inch`, "2 inches"], plot, `${f(1, 4)} × 4 + ${f(2, 4)} = ${f(6, 4)} = ${mx(1, 2, 4)} inches.`, 204),
      Q(`Why are there 7 Xs on each rainfall line plot?`, ["There is one X for each day of the week", "7 cities were measured", "It rained 7 inches", "It is a rule for line plots"], plot, `February 1–7 is 7 days.`, 204),
      Q(`Movie lengths on a line plot go from ${mx(1, 1, 2)} h to 3 h. What is the difference between the longest and shortest?`, [`${mx(1, 1, 2)} hours`, "3 hours", `${f(1, 2)} hour`, `${mx(4, 1, 2)} hours`], plot, `3 − ${mx(1, 1, 2)} = ${mx(1, 1, 2)} hours.`, 205),
      Q(`What is the combined length of the shortest (${mx(1, 1, 2)} h) and longest (3 h) movies?`, [`${mx(4, 1, 2)} hours`, `${mx(1, 1, 2)} hours`, "4 hours", "5 hours"], plot, `${mx(1, 1, 2)} + 3 = ${mx(4, 1, 2)} hours.`, 205),
      Q(`The two longest movies are 3 h and ${mx(2, 1, 2)} h. Can you watch both in 5 hours?`, [`No, they last ${mx(5, 1, 2)} hours`, "Yes, they last 5 hours", "Yes, they last 4 hours", `No, they last 6 hours`], plot, `3 + ${mx(2, 1, 2)} = ${mx(5, 1, 2)} hours, more than 5.`, 205),
      Q(`Book thicknesses range from ${f(1, 8)} in. to ${f(7, 8)} in. What is the difference?`, [`${f(6, 8)} inch`, "1 inch", `${f(8, 8)} inch`, `${f(1, 8)} inch`], plot, `${f(7, 8)} − ${f(1, 8)} = ${f(6, 8)} inch.`, 206),
      Q(`There are three ${f(5, 8)}-inch books. What is their combined thickness?`, [`${mx(1, 7, 8)} inches`, `${f(15, 24)} inch`, `${f(8, 8)} inch`, `${mx(1, 5, 8)} inches`], plot, `3 × ${f(5, 8)} = ${f(15, 8)} = ${mx(1, 7, 8)} inches.`, 206),
      Q(`Caleb wants two routes that make ${mx(5, 1, 4)} miles. Which pair works?`, [`${mx(3, 3, 4)} mi and ${mx(1, 2, 4)} mi`, `${mx(3, 3, 4)} mi and ${mx(1, 1, 4)} mi`, `${mx(2, 2, 4)} mi and ${mx(2, 2, 4)} mi`, `3 mi and ${mx(1, 1, 4)} mi`], plot, `${mx(3, 3, 4)} + ${mx(1, 2, 4)} = 4 + ${f(5, 4)} = ${mx(5, 1, 4)} miles.`, 204),
      Q(`To find a total from a line plot, you…`, ["add the value of every X", "count only the values", "add the end points", "multiply the number of Xs by 2"], plot, `Each X stands for one data value; add them all.`, 204),
      Q(`To compare two activities on line plots, you can…`, ["find each total and subtract", "count only the tallest stacks", "compare the end points only", "add the two smallest values"], plot, `Totals show which took more time; subtract to find how much more.`, 205),
      Q(`A line plot has Xs at ${f(1, 2)}, ${f(1, 2)}, 1 and ${mx(1, 1, 2)}. What is the total?`, [`${mx(3, 1, 2)}`, "4", "3", `${mx(2, 1, 2)}`], plot, `${f(1, 2)} + ${f(1, 2)} + 1 + ${mx(1, 1, 2)} = ${mx(3, 1, 2)}.`, 205),
      Q(`Which subtraction finds the difference between the greatest and least values on a line plot?`, ["greatest − least", "least − greatest", "greatest + least", "most common − least"], plot, `The difference (range) is greatest − least.`, 204),
      Q(`Ella's line plot shows ingredient amounts of ${f(1, 2)}, ${f(1, 2)}, 1, ${mx(1, 1, 2)} and ${mx(2, 1, 2)} cups. What is the difference between the greatest and least amounts?`, ["2 cups", `${mx(2, 1, 2)} cups`, `${mx(1, 1, 2)} cups`, "3 cups"], plot, `${mx(2, 1, 2)} − ${f(1, 2)} = 2 cups.`, 206),
      Q(`How can you use data on a line plot to solve problems with fractions?`, ["Read the values, then add or subtract the fractions", "Only count the Xs", "Ignore the fractions", "Multiply every value by 2"], plot, `The values on the number line are fractions you can add and subtract.`, 206)
    ])
  });
})();
