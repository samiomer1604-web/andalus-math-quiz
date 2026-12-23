/* Grade 5 · Reveal Math · Unit 12: Measurement and Data (Lessons 12-1 to 12-5)
   Questions follow the lesson PowerPoints (Student Edition Vol. 2, pp. 167–186). First choice is correct (shuffled on screen). */
(function () {
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) => ({ num, grade: 5, topic: 12, title, short, pin, pages, theme, icon, goal, questions });
  const cust = M("Customary conversions", `Big unit → small unit: multiply. Small unit → big unit: divide. 12 in = 1 ft, 3 ft = 1 yd, 1,760 yd = 1 mi, 16 oz = 1 lb, 2,000 lb = 1 T, 2 c = 1 pt, 2 pt = 1 qt, 4 qt = 1 gal.`, `7 cups in pints`, [`2 cups = 1 pint`, `7 ÷ 2 = 3 ${f(1, 2)}`], "3½ pt");
  const metr = M("Metric conversions", `Metric units are related by powers of 10: 10 mm = 1 cm, 100 cm = 1 m, 1,000 m = 1 km, 1,000 g = 1 kg, 1,000 mg = 1 g, 1,000 mL = 1 L.`, `1,250 g in kg`, [`÷ 1,000`, `1.25 kg`], "1.25 kg");
  const multi = M("Multi-step measurement", `Convert to one common unit first. Then calculate step by step and label the answer with its unit.`, `16 bottles × 475 mL`, [`7,600 mL = 7.6 L`, `7.6 L > 7.5 L → use the 9 L jug`], "9 L jug");
  const plot = M("Reading a line plot", `Each ✕ is one measurement. The number of ✕s above a value tells how many times it occurs. Label ticks using the smallest fractional unit.`, `3 ✕s above ${f(1, 2)}`, [`3 measurements of ${f(1, 2)}`], "3");
  const plotS = M("Totals from a line plot", `To find a total, multiply each value by its number of ✕s and add the stacks. To compare, subtract the least value from the greatest.`, `5 ✕s at ${f(3, 4)}`, [`5 × ${f(3, 4)} = ${f(15, 4)}`, `3 ${f(3, 4)}`], "3¾");
  Object.assign(window.LESSONS, {
    "g5/12-1": L("12-1", "Convert Customary Units", "Customary Units", "5121", "pp. 167–170",
      { a: "#2f80ed", b: "#56ccf2", soft: "#eaf4fe", ink: "#123e75" }, "📏", "I can convert customary units of length, weight, capacity and time.", [
      Q(`Mikayla needs 7 cups of yogurt. How many pints is that?`, [`3 ${f(1, 2)} pints`, `14 pints`, `7 pints`, `3 pints`], cust, `2 cups = 1 pint: 7 ÷ 2.`, 168),
      Q(`The yogurt freezes for ${f(3, 4)} hour. How many minutes is that?`, [`45 minutes`, `34 minutes`, `75 minutes`, `40 minutes`], cust, `${f(3, 4)} × 60 = 45.`, 168),
      Q(`A school walk is 4 miles. Each mile is 1,760 yards. How long is it in yards?`, [`7,040 yards`, `440 yards`, `1,764 yards`, `70,400 yards`], cust, `4 × 1,760 = 7,040.`, 168),
      Q(`Why is the number larger in yards than in miles?`, [`A yard is smaller, so more of them fit`, `Yards are bigger than miles`, `Because you divide`, `It isn't larger`], cust, `Smaller unit → more units.`, 168),
      Q(`16 ft = ? in.`, [`192 in.`, `28 in.`, `48 in.`, `4 in.`], cust, `16 × 12 = 192.`, 168),
      Q(`160 cups = ? gal`, [`10 gal`, `40 gal`, `80 gal`, `640 gal`], cust, `16 cups = 1 gal: 160 ÷ 16.`, 168),
      Q(`256 oz = ? lb`, [`16 lb`, `32 lb`, `4,096 lb`, `12 lb`], cust, `256 ÷ 16 = 16.`, 168),
      Q(`To change cups to fluid ounces, what do you do?`, [`Multiply by 8`, `Divide by 8`, `Multiply by 2`, `Divide by 16`], cust, `1 cup = 8 fl oz.`, 169),
      Q(`2 tons = ? lb`, [`4,000 lb`, `32 lb`, `200 lb`, `2,000 lb`], cust, `2 × 2,000.`, 169),
      Q(`16 pints = ? gallons`, [`2 gal`, `8 gal`, `4 gal`, `32 gal`], cust, `8 pints = 1 gallon.`, 169),
      Q(`12 gal = ? cups`, [`192 cups`, `48 cups`, `96 cups`, `24 cups`], cust, `12 × 16 = 192.`, 169),
      Q(`Finn's board is 144 inches long. How many yards is that?`, [`4 yd`, `12 yd`, `48 yd`, `3 yd`], cust, `36 in = 1 yd: 144 ÷ 36.`, 169),
      Q(`A basketball court is 84 feet long. How does it compare with 30 yards?`, [`2 yards shorter`, `2 yards longer`, `The same`, `6 yards shorter`], cust, `84 ft = 28 yd.`, 170),
      Q(`Amy's dog weighs 272 ounces. How many pounds is that?`, [`17 lb`, `16 lb`, `4,352 lb`, `27 lb`], cust, `272 ÷ 16 = 17.`, 170),
      Q(`100 inches = 8 ft with 4 left over. What does the 4 mean?`, [`4 inches`, `4 feet`, `4 yards`, `${f(4, 12)} of a yard`], cust, `100 in = 8 ft 4 in.`, 170)
    ]),

    "g5/12-2": L("12-2", "Convert Metric Units", "Metric Units", "5122", "pp. 171–174",
      { a: "#ff7a45", b: "#ffc53d", soft: "#fff4e6", ink: "#7a2e0e" }, "⚖️", "I can convert metric units using powers of 10.", [
      Q(`A book must weigh at most 1.25 kg and be at most 2.5 cm thick. It is 1,250 g and 25 mm. Does it meet both limits?`, [`Yes: 1.25 kg and 2.5 cm`, `No: it is too heavy`, `No: it is too thick`, `No: both are too large`], metr, `1,250 g = 1.25 kg; 25 mm = 2.5 cm.`, 172),
      Q(`Wade divides 4,000 mL by 1,000. Ally multiplies 4,000 by ${f(1, '1,000')}. Do both convert to litres?`, [`Yes: both give 4 L`, `Only Wade`, `Only Ally`, `Neither`], metr, `Dividing by 1,000 is the same as taking one thousandth.`, 172),
      Q(`3 m = ? cm`, [`300 cm`, `30 cm`, `3,000 cm`, `0.03 cm`], metr, `1 m = 100 cm.`, 172),
      Q(`3,000 mm = ? m`, [`3 m`, `30 m`, `300 m`, `0.3 m`], metr, `1,000 mm = 1 m.`, 172),
      Q(`13 km = ? m`, [`13,000 m`, `1,300 m`, `130 m`, `0.013 m`], metr, `1 km = 1,000 m.`, 172),
      Q(`70 mm = ? cm`, [`7 cm`, `700 cm`, `0.7 cm`, `70 cm`], metr, `10 mm = 1 cm.`, 172),
      Q(`14,000 mg = ? g`, [`14 g`, `140 g`, `1,400 g`, `0.14 g`], metr, `1,000 mg = 1 g.`, 172),
      Q(`To change metres to centimetres, what do you do?`, [`Multiply by 100`, `Divide by 100`, `Multiply by 1,000`, `Divide by 10`], metr, `1 m = 100 cm.`, 173),
      Q(`100 mL = ? L`, [`0.1 L`, `10 L`, `100,000 L`, `1 L`], metr, `100 ÷ 1,000 = 0.1.`, 173),
      Q(`70 mg = ? g`, [`0.07 g`, `0.7 g`, `70,000 g`, `7 g`], metr, `70 ÷ 1,000 = 0.07.`, 173),
      Q(`Andrew is 142 cm tall. How tall is he in metres?`, [`1.42 m`, `14.2 m`, `0.142 m`, `142 m`], metr, `142 ÷ 100.`, 173),
      Q(`A pool holds 375 kL. How many litres is that?`, [`375,000 L`, `37,500 L`, `3,750 L`, `0.375 L`], metr, `1 kL = 1,000 L.`, 173),
      Q(`Ryan's sheet is 0.75 m long. How many centimetres?`, [`75 cm`, `7.5 cm`, `750 cm`, `0.0075 cm`], metr, `0.75 × 100.`, 174),
      Q(`Ada's backpack is 9,080 g. What is its mass in kilograms?`, [`9.08 kg`, `90.8 kg`, `908 kg`, `0.908 kg`], metr, `9,080 ÷ 1,000.`, 174),
      Q(`Emily converts 50 L to 5,000 mL. What should it be?`, [`50,000 mL: 1 L = 1,000 mL`, `5,000 mL is right`, `500 mL`, `0.05 mL`], metr, `She multiplied by 100 instead of 1,000.`, 174)
    ]),

    "g5/12-3": L("12-3", "Solve Multi-Step Problems Involving Measurement Units", "Multi-Step Measurement", "5123", "pp. 175–178",
      { a: "#00b894", b: "#55efc4", soft: "#e6fbf5", ink: "#0b5b47" }, "🧴", "I can convert measurements and solve problems in several steps.", [
      Q(`Annie fills 16 bottles with 475 mL each. Is a 7.5 L jug enough?`, [`No: she needs 7.6 L, so use the 9 L jug`, `Yes, 7.5 L is enough`, `She needs 76 L`, `She needs 0.76 L`], multi, `16 × 475 = 7,600 mL = 7.6 L.`, 176),
      Q(`John orders a 2-yard sandwich. Guests eat ${f(2, 3)} of it. How many inches are left?`, [`24 inches`, `48 inches`, `72 inches`, `12 inches`], multi, `2 yd = 72 in; ${f(1, 3)} of 72 = 24.`, 176),
      Q(`6 m + 100 cm = ? cm`, [`700 cm`, `106 cm`, `610 cm`, `7 cm`], multi, `600 + 100.`, 176),
      Q(`15 km + 1,000 m = ? m`, [`16,000 m`, `1,015 m`, `15,100 m`, `2,500 m`], multi, `15,000 + 1,000.`, 176),
      Q(`10 yd + 3 ft = ? ft`, [`33 ft`, `13 ft`, `30 ft`, `40 ft`], multi, `30 + 3.`, 176),
      Q(`10 gal + 16 cups = ? cups`, [`176 cups`, `26 cups`, `160 cups`, `56 cups`], multi, `160 + 16.`, 176),
      Q(`A 3-yard roll loses ${f(1, 3)} of its length. How many feet are left?`, [`6 ft`, `3 ft`, `2 ft`, `9 ft`], multi, `9 ft − 3 ft = 6 ft.`, 177),
      Q(`4 kg minus 120 g = ? kg`, [`3.88 kg`, `3.12 kg`, `2.8 kg`, `3.988 kg`], multi, `4,000 − 120 = 3,880 g.`, 177),
      Q(`3 ${f(1, 2)} laps of a 400 m track = ? km`, [`1.4 km`, `14 km`, `1,400 km`, `0.14 km`], multi, `3.5 × 400 = 1,400 m.`, 177),
      Q(`6 lb + 16 oz = ? oz`, [`112 oz`, `22 oz`, `96 oz`, `7 oz`], multi, `96 + 16.`, 177),
      Q(`A truck carries 10 cubic yards of concrete at 4,050 lb each. How many tons?`, [`20.25 tons`, `40.5 tons`, `202.5 tons`, `2.025 tons`], multi, `40,500 ÷ 2,000.`, 177),
      Q(`Nell drinks ${f(3, 4)} of her goal of 8 cups. How many fluid ounces does she still need?`, [`16 fl oz`, `48 fl oz`, `2 fl oz`, `6 fl oz`], multi, `2 cups left × 8 = 16 fl oz.`, 177),
      Q(`Can a box rated for 6 kg hold five books of 1,500 g each?`, [`No, they weigh 7.5 kg`, `Yes, they weigh 7.5 kg`, `Yes, they weigh 0.75 kg`, `No, they weigh 75 kg`], multi, `5 × 1,500 g = 7,500 g = 7.5 kg.`, 178),
      Q(`Gina's 3-ft plant grows to 1 ${f(1, 4)} times its height. How many inches does it grow?`, [`9 inches`, `45 inches`, `36 inches`, `3 inches`], multi, `36 in × 1 ${f(1, 4)} = 45 in; 45 − 36 = 9.`, 178),
      Q(`Robin has 3 L of lemonade and sells six 250 mL glasses. How much is left?`, [`1.5 L`, `1.75 L`, `2.5 L`, `0.5 L`], multi, `6 × 250 = 1,500 mL; 3 L − 1.5 L.`, 178)
    ]),

    "g5/12-4": L("12-4", "Represent Measurement Data on a Line Plot", "Make a Line Plot", "5124", "pp. 179–182",
      { a: "#7c5cff", b: "#b39dff", soft: "#f1ecff", ink: "#3b2a8a" }, "🐭", "I can make a line plot and read what each stack of Xs means.", [
      Q(`${G3.lp(["4 1/4","4 1/2","4 3/4","5","5 1/4","5 1/2","5 3/4","6","6 1/4"],[1,1,0,0,2,3,3,0,2],{step:40,title:"Mouse lengths (inches)"})}How many mice were measured?`, [`12`, `9`, `10`, `8`], plot, `Count every ✕: 1+1+2+3+3+2 = 12.`, 181),
      Q(`${G3.lp(["4 1/4","4 1/2","4 3/4","5","5 1/4","5 1/2","5 3/4","6","6 1/4"],[1,1,0,0,2,3,3,0,2],{step:40,title:"Mouse lengths (inches)"})}What is the shortest length?`, [`4 ${f(1, 4)} in.`, `4 ${f(1, 2)} in.`, `5 in.`, `6 ${f(1, 4)} in.`], plot, `The first ✕ is at 4¼.`, 181),
      Q(`${G3.lp(["4 1/4","4 1/2","4 3/4","5","5 1/4","5 1/2","5 3/4","6","6 1/4"],[1,1,0,0,2,3,3,0,2],{step:40,title:"Mouse lengths (inches)"})}Which lengths are most common?`, [`5 ${f(1, 2)} and 5 ${f(3, 4)} in.`, `5 ${f(1, 4)} in.`, `6 ${f(1, 4)} in.`, `4 ${f(1, 4)} and 4 ${f(1, 2)} in.`], plot, `Both have 3 ✕s.`, 181),
      Q(`${G3.lp(["4 1/4","4 1/2","4 3/4","5","5 1/4","5 1/2","5 3/4","6","6 1/4"],[1,1,0,0,2,3,3,0,2],{step:40,title:"Mouse lengths (inches)"})}How many mice are longer than 5 inches?`, [`10`, `2`, `8`, `12`], plot, `2 + 3 + 3 + 2 = 10.`, 181),
      Q(`${G3.lp(["4 1/4","4 1/2","4 3/4","5","5 1/4","5 1/2","5 3/4","6","6 1/4"],[1,1,0,0,2,3,3,0,2],{step:40,title:"Mouse lengths (inches)"})}What is the difference between the longest and shortest mouse?`, [`2 in.`, `1 ${f(1, 2)} in.`, `2 ${f(1, 4)} in.`, `1 in.`], plot, `6 ${f(1, 4)} − 4 ${f(1, 4)} = 2.`, 181),
      Q(`${G3.lp(["4 1/4","4 1/2","4 3/4","5","5 1/4","5 1/2","5 3/4","6","6 1/4"],[1,1,0,0,2,3,3,0,2],{step:40,title:"Mouse lengths (inches)"})}How many mice measure at least 5 ${f(1, 2)} inches?`, [`8`, `6`, `10`, `3`], plot, `3 + 3 + 0 + 2 = 8.`, 181),
      Q(`${G3.lp(["4 1/4","4 1/2","4 3/4","5","5 1/4","5 1/2","5 3/4","6","6 1/4"],[1,1,0,0,2,3,3,0,2],{step:40,title:"Mouse lengths (inches)"})}How many mice are exactly 5 inches long?`, [`0`, `1`, `2`, `3`], plot, `There are no ✕s above 5.`, 181),
      Q(`Data: 2, 2 ${f(1, 2)}, 3. What interval should label the tick marks?`, [`${f(1, 2)} inch`, `1 inch`, `${f(1, 4)} inch`, `${f(1, 8)} inch`], plot, `Use the smallest fractional unit: halves.`, 180),
      Q(`Data: 3 ${f(1, 8)}, 3 ${f(1, 4)}, 3 ${f(3, 8)}. What interval should label the tick marks?`, [`${f(1, 8)} inch`, `${f(1, 4)} inch`, `${f(1, 2)} inch`, `1 inch`], plot, `Eighths are the smallest unit.`, 180),
      Q(`Data: 1, 1 ${f(1, 4)}, 1 ${f(1, 2)}. What interval should label the tick marks?`, [`${f(1, 4)} inch`, `${f(1, 2)} inch`, `${f(1, 8)} inch`, `1 inch`], plot, `Fourths are the smallest unit.`, 180),
      Q(`Data: 1, 1, 1 ${f(1, 2)}, 2. How many ✕s go above 1?`, [`2`, `1`, `3`, `4`], plot, `1 appears twice.`, 181),
      Q(`Data: 3, 3, 4, 4. How many ✕s go above 3 ${f(1, 2)}?`, [`0`, `1`, `2`, `4`], plot, `No value is 3 ${f(1, 2)}.`, 181),
      Q(`Data: ${f(5, 8)}, ${f(5, 8)}, ${f(5, 8)}, ${f(7, 8)}. How many ✕s go above ${f(5, 8)}?`, [`3`, `1`, `4`, `2`], plot, `${f(5, 8)} appears 3 times.`, 181),
      Q(`A student draws only one ✕ at 6 ${f(1, 8)} in. even though three pencils have that length. How should the plot change?`, [`Draw 3 ✕s above 6 ${f(1, 8)}`, `Nothing`, `Remove the ✕`, `Move it to 6`], plot, `One ✕ for each measurement.`, 182),
      Q(`A pencil is 1 ${f(1, 2)} in. shorter than a 6 ${f(7, 8)} in. pencil. How long is it?`, [`5 ${f(3, 8)} in.`, `5 ${f(7, 8)} in.`, `8 ${f(3, 8)} in.`, `5 ${f(1, 8)} in.`], plot, `6 ${f(7, 8)} − 1 ${f(4, 8)} = 5 ${f(3, 8)}.`, 182)
    ]),

    "g5/12-5": L("12-5", "Solve Problems Involving Measurement Data on Line Plots", "Line Plot Problems", "5125", "pp. 183–186",
      { a: "#ff5a5f", b: "#ff9a9e", soft: "#ffeef0", ink: "#7a1d24" }, "🏀", "I can use repeated measurements on a line plot to find totals and differences.", [
      Q(`A cook divides 4 ${f(1, 2)} cups of cornmeal among ten bowls. The first nine bowls hold 4 ${f(1, 8)} cups in all. How much is in the tenth bowl?`, [`${f(3, 8)} cup`, `${f(1, 2)} cup`, `${f(1, 8)} cup`, `4 ${f(1, 2)} cups`], plotS, `4 ${f(4, 8)} − 4 ${f(1, 8)} = ${f(3, 8)}.`, 184),
      Q(`5 ✕s are at ${f(7, 8)} in. What is their total?`, [`4 ${f(3, 8)}`, `${f(7, 8)}`, `5 ${f(7, 8)}`, `4 ${f(1, 2)}`], plotS, `5 × ${f(7, 8)} = 4 ${f(3, 8)}.`, 184),
      Q(`3 ✕s are at ${f(3, 4)} in. What is their total?`, [`2 ${f(1, 4)}`, `${f(3, 4)}`, `3 ${f(3, 4)}`, `2 ${f(1, 2)}`], plotS, `3 × ${f(3, 4)} = 2 ${f(1, 4)}.`, 184),
      Q(`4 ✕s are at ${f(5, 8)} in. What is their total?`, [`2 ${f(1, 2)}`, `${f(5, 8)}`, `4 ${f(5, 8)}`, `3`], plotS, `4 × ${f(5, 8)} = 2 ${f(1, 2)}.`, 184),
      Q(`6 ✕s are at ${f(7, 8)} in. What is their total?`, [`5 ${f(1, 4)}`, `${f(7, 8)}`, `6 ${f(7, 8)}`, `5 ${f(1, 2)}`], plotS, `6 × ${f(7, 8)} = 5 ${f(1, 4)}.`, 185),
      Q(`6 ✕s are at ${f(3, 8)} in. What is their total?`, [`2 ${f(1, 4)}`, `${f(3, 8)}`, `6 ${f(3, 8)}`, `2 ${f(1, 2)}`], plotS, `6 × ${f(3, 8)} = 2 ${f(1, 4)}.`, 185),
      Q(`${G3.lp(["1/4","3/8","1/2","5/8","3/4","7/8","1"],[3,2,3,1,4,2,1],{step:44,title:"Water drunk by players (gallons)"})}How many players drank water?`, [`16`, `7`, `15`, `12`], plotS, `Count every ✕: 3+2+3+1+4+2+1.`, 185),
      Q(`${G3.lp(["1/4","3/8","1/2","5/8","3/4","7/8","1"],[3,2,3,1,4,2,1],{step:44,title:"Water drunk by players (gallons)"})}What is the difference between the greatest and least amounts?`, [`${f(3, 4)} gallon`, `1 gallon`, `${f(1, 4)} gallon`, `${f(7, 8)} gallon`], plotS, `1 − ${f(1, 4)} = ${f(3, 4)}.`, 185),
      Q(`${G3.lp(["1/4","3/8","1/2","5/8","3/4","7/8","1"],[3,2,3,1,4,2,1],{step:44,title:"Water drunk by players (gallons)"})}What is the total for the four players who drank ${f(3, 4)} gallon each?`, [`3 gallons`, `${f(3, 4)} gallon`, `4 gallons`, `1 ${f(3, 4)} gallons`], plotS, `4 × ${f(3, 4)} = 3.`, 186),
      Q(`${G3.lp(["1/4","3/8","1/2","5/8","3/4","7/8","1"],[3,2,3,1,4,2,1],{step:44,title:"Water drunk by players (gallons)"})}Two players each drank ${f(7, 8)} gallon. What is their combined amount?`, [`1 ${f(3, 4)} gallons`, `${f(7, 8)} gallon`, `1 ${f(7, 8)} gallons`, `2 gallons`], plotS, `2 × ${f(7, 8)} = ${f(14, 8)}.`, 186),
      Q(`${G3.lp(["1/4","3/8","1/2","5/8","3/4","7/8","1"],[3,2,3,1,4,2,1],{step:44,title:"Water drunk by players (gallons)"})}How much did the three players at ${f(1, 4)} gallon drink together?`, [`${f(3, 4)} gallon`, `${f(1, 4)} gallon`, `${f(3, 12)} gallon`, `3 gallons`], plotS, `3 × ${f(1, 4)}.`, 186),
      Q(`${G3.lp(["1/4","3/8","1/2","5/8","3/4","7/8","1"],[3,2,3,1,4,2,1],{step:44,title:"Water drunk by players (gallons)"})}Tony adds each different amount once and gets 4 ${f(3, 8)} gallons. Is that the total for all players?`, [`No: he must multiply each amount by its number of ✕s`, `Yes`, `No: he should count the ✕s only`, `No: he should add only the largest stack`], plotS, `The real total is 9 ${f(3, 8)} gallons.`, 186),
      Q(`Two days had ${f(5, 8)} inch of rain each. What was the combined rainfall?`, [`1 ${f(1, 4)} inches`, `${f(5, 8)} inch`, `${f(10, 16)} inch`, `1 ${f(1, 8)} inches`], plotS, `2 × ${f(5, 8)} = ${f(10, 8)}.`, 186),
      Q(`When do you count ✕s and when do you add their values?`, [`Count ✕s to find how many; add values (× count) to find a total amount`, `Always count ✕s`, `Always add values once`, `Neither`], plotS, `How many → count. How much in all → add the values.`, 183),
      Q(`In the cornmeal plot, why ignore the number of repeats to find the fullest bowl minus the least full bowl?`, [`Only the greatest and least values matter for a difference`, `Repeats always matter`, `Because all bowls are equal`, `You can't find it`], plotS, `A difference compares two values, not how often they occur.`, 184)
    ])
  });
})();
