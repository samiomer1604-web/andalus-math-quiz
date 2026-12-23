/* Grade 5 · Reveal Math · Unit 8: Divide Decimals (Lessons 8-1 to 8-6)
   Questions follow the lesson PowerPoints (Student Edition Vol. 2, pp. 3–26). First choice is correct (shuffled on screen). */
(function () {
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) =>
    ({ num, grade: 5, topic: 8, title, short, pin, pages, theme, icon, goal, questions });

  const pow = M("Dividing by powers of 10", `Dividing by <b>10</b> or <b>100</b> moves every digit 1 or 2 places to the <b>right</b> (smaller). Dividing by <b>0.1</b> or <b>0.01</b> moves every digit 1 or 2 places to the <b>left</b> (bigger).`, `37.5 ÷ 100`, [`Digits move 2 places right`, `0.375`], "0.375");
  const est = M("Estimating decimal quotients", `Scale both numbers by the same power of 10 if needed, then choose <b>compatible numbers</b> close to the real ones that divide easily. Check by multiplying.`, `247.5 ÷ 5.7`, [`Use 240 ÷ 6`, `≈ 40`], "about 40");
  const grid = M("Decimal grids", `One grid is 1 whole. A strip is 1 tenth; a small square is 1 hundredth. Shade the dividend, then share the strips or squares into equal groups.`, `$4.80 shared by 4`, [`48 tenths ÷ 4 = 12 tenths`, `$1.20 each`], "$1.20");
  const rename = M("Rename, divide, keep the unit", `Rename the decimal in tenths or hundredths, use a division fact, then write the answer in the same unit.`, `0.72 ÷ 3`, [`72 hundredths ÷ 3`, `24 hundredths`], "0.24");
  const byDec = M("Dividing by a decimal", `The divisor is the size of one group. Rename both numbers in tenths or hundredths so you divide by a whole number. Small groups → many groups.`, `75 ÷ 0.3`, [`750 tenths ÷ 3 tenths`, `250`], "250");
  const decDec = M("Decimal ÷ decimal", `Multiply <b>both</b> numbers by the same power of 10 to make the divisor whole. The quotient stays the same. Then use partial quotients and check.`, `43.5 ÷ 8.7`, [`×10: 435 ÷ 87`, `5`], "5");

  Object.assign(window.LESSONS, {
    "g5/8-1": L("8-1", "Division Patterns with Decimals and Powers of 10", "Powers of 10", "5081", "pp. 3–6",
      { a: "#2f80ed", b: "#56ccf2", soft: "#eaf4fe", ink: "#123e75" }, "🔟", "I can use place value to divide decimals by 10, 100, 0.1 and 0.01.", [
      Q(`A 37.5-metre rope is cut into 10 equal pieces. How long is each piece?`, ["3.75 m", "375 m", "0.375 m", "37.5 m"], pow, `37.5 ÷ 10: each digit moves 1 place right → 3.75 m.`, 4),
      Q(`The same rope is cut into 100 equal pieces. How long is each piece?`, ["0.375 m", "3.75 m", "3,750 m", "0.0375 m"], pow, `37.5 ÷ 100: digits move 2 places right → 0.375 m.`, 4),
      Q(`How many 0.1-metre pieces can be cut from 37.5 m of rope?`, ["375", "3.75", "37.5", "3,750"], pow, `37.5 ÷ 0.1 = 375: each metre holds 10 tenths.`, 4),
      Q(`What is 6.4 ÷ 100?`, ["0.064", "0.64", "640", "6.4"], pow, `Two places right: 0.064.`, 4),
      Q(`What is 6.4 ÷ 0.01?`, ["640", "64", "0.064", "6.4"], pow, `Dividing by 0.01 moves digits 2 places left: 640.`, 4),
      Q(`Oscar has $1.20 in dimes ($0.10 each). How many dimes does he have?`, ["12", "120", "1.2", "10"], pow, `$1.20 ÷ $0.10 = 12 dimes.`, 4),
      Q(`What is 64.2 ÷ 0.1?`, ["642", "6.42", "6,420", "0.642"], pow, `÷ 0.1 → 1 place left: 642.`, 5),
      Q(`What is 7.5 ÷ 0.01?`, ["750", "75", "0.075", "7,500"], pow, `÷ 0.01 → 2 places left: 750.`, 5),
      Q(`What is 55.8 ÷ 0.01?`, ["5,580", "558", "0.558", "55,800"], pow, `Two places left: 5,580.`, 5),
      Q(`What is 444.8 ÷ 100?`, ["4.448", "44.48", "0.4448", "44,480"], pow, `Two places right: 4.448.`, 5),
      Q(`Elisha pays $145.50 for a trumpet in 10 equal payments. How much is each payment?`, ["$14.55", "$1.455", "$1,455", "$145.50"], pow, `$145.50 ÷ 10 = $14.55.`, 5),
      Q(`A club rode 345.5 miles over 100 Saturdays. On average, how far did it ride each Saturday?`, ["3.455 miles", "34.55 miles", "0.3455 miles", "34,550 miles"], pow, `345.5 ÷ 100 = 3.455.`, 6),
      Q(`When you divide a decimal by 0.1, how does the value of each digit change?`, ["Each digit is worth 10 times as much", "Each digit is worth 1/10 as much", "The digits do not change", "Each digit is worth 100 times as much"], pow, `Dividing by 0.1 is like multiplying by 10.`, 6),
      Q(`Paul has 32.4 mL of solution and uses 0.1 mL per trial. He says he can run 3.24 trials. What is correct?`, ["324 trials: he divided by 10 instead of 0.1", "He is right: 3.24 trials", "32.4 trials", "0.324 trials"], pow, `32.4 ÷ 0.1 = 324. Check: 324 × 0.1 = 32.4.`, 6),
      Q(`Is the quotient always less than the dividend?`, ["No: dividing by 0.1 or 0.01 gives a greater quotient", "Yes, always", "Only when dividing by 0.1", "Only for whole numbers"], pow, `6.4 ÷ 0.1 = 64, which is greater than 6.4.`, 3)
    ]),

    "g5/8-2": L("8-2", "Estimate Quotients of Decimals", "Estimate Quotients", "5082", "pp. 7–10",
      { a: "#ff7a45", b: "#ffc53d", soft: "#fff4e6", ink: "#7a2e0e" }, "🎯", "I can estimate how many equal groups will fit.", [
      Q(`A teacher has 29.7 m of fabric. Each costume needs 0.5 m. About how many costumes can she make?`, ["About 60", "About 6", "About 15", "About 600"], est, `Scale: 297 ÷ 5 ≈ 300 ÷ 5 = 60.`, 8),
      Q(`A car wash uses 247.5 L of soap. Each car takes 5.7 L. Which estimate makes sense?`, ["240 ÷ 6 = 40 cars", "250 ÷ 5 = 50 cars", "247 ÷ 57 ≈ 4 cars", "2,400 ÷ 6 = 400 cars"], est, `240 and 6 are compatible and close: about 40 cars.`, 8),
      Q(`Estimate 31.7 ÷ 4.`, ["≈ 8", "≈ 80", "≈ 0.8", "≈ 12"], est, `32 ÷ 4 = 8.`, 8),
      Q(`Estimate 108.2 ÷ 9.`, ["≈ 12", "≈ 120", "≈ 1.2", "≈ 9"], est, `108 ÷ 9 = 12.`, 8),
      Q(`Estimate 48.4 ÷ 6.`, ["≈ 8", "≈ 80", "≈ 0.8", "≈ 6"], est, `48 ÷ 6 = 8.`, 8),
      Q(`Estimate 4.42 ÷ 0.81.`, ["≈ 5", "≈ 50", "≈ 0.5", "≈ 4"], est, `About 4 ÷ 0.8 = 40 ÷ 8 = 5.`, 9),
      Q(`Estimate 36.8 ÷ 5.7.`, ["≈ 6", "≈ 60", "≈ 0.6", "≈ 8"], est, `36 ÷ 6 = 6.`, 9),
      Q(`Is 7.78 ÷ 0.84 closer to 9.2 or 92?`, ["9.2", "92", "0.92", "920"], est, `About 8 ÷ 0.8 = 80 ÷ 8 = 10, so 9.2.`, 9),
      Q(`Is 23.4 ÷ 3.2 closer to 7.3 or 73?`, ["7.3", "73", "0.73", "730"], est, `About 24 ÷ 3 = 8, so 7.3.`, 9),
      Q(`Estimate 5.4 ÷ 0.25.`, ["≈ 20", "≈ 2", "≈ 200", "≈ 0.2"], est, `About 5 ÷ 0.25: four quarters in each whole → 20.`, 9),
      Q(`Laraine has $13. Songs cost $1.79 each. About how many songs can she buy?`, ["About 7", "About 70", "About 13", "About 3"], est, `About 14 ÷ 2 = 7 songs.`, 9),
      Q(`Janet has $15.37. A bus ride costs $2.25. How many rides can she afford?`, ["6 rides", "7 rides", "5 rides", "15 rides"], est, `6 × $2.25 = $13.50; 7 rides would cost $15.75, too much.`, 10),
      Q(`Is 297 ÷ 5 above or below 60?`, ["Below 60", "Above 60", "Exactly 60", "Below 6"], est, `300 ÷ 5 = 60, and 297 is less than 300.`, 10),
      Q(`Tess says 10.5 ÷ 21 = 0.5. Is her answer reasonable?`, ["Yes: 10.5 is half of 21", "No: a quotient must be greater than 1", "No: the answer is 2", "No: the answer is 5"], est, `21 × 0.5 = 10.5, so 0.5 is right.`, 10),
      Q(`Which pair of compatible numbers is best for estimating 54.2 ÷ 9?`, ["54 ÷ 9", "50 ÷ 10", "60 ÷ 9", "54 ÷ 10"], est, `54 is a multiple of 9: about 6.`, 9)
    ]),

    "g5/8-3": L("8-3", "Represent Division of Decimals by a Whole Number", "Decimal Grids", "5083", "pp. 11–14",
      { a: "#00b894", b: "#55efc4", soft: "#e6fbf5", ink: "#0b5b47" }, "🟩", "I can use decimal grids to show equal shares.", [
      Q(`On a decimal grid, what does one strip of 10 small squares show?`, ["One tenth", "One hundredth", "One whole", "Ten wholes"], grid, `10 strips make a whole, so one strip is 0.1.`, 12),
      Q(`Dakotah shares $4.80 equally among 4 banks. How much goes in each?`, ["$1.20", "$1.02", "$12.00", "$0.12"], grid, `48 tenths ÷ 4 = 12 tenths = $1.20.`, 12),
      Q(`Gina shares 1.83 kg of trail mix among 3 bags. How much in each bag?`, ["0.61 kg", "6.1 kg", "0.061 kg", "0.6 kg"], grid, `183 hundredths ÷ 3 = 61 hundredths = 0.61 kg.`, 12),
      Q(`What is 0.28 ÷ 4?`, ["0.07", "0.7", "7", "0.007"], grid, `28 hundredths ÷ 4 = 7 hundredths.`, 12),
      Q(`What is 0.42 ÷ 3?`, ["0.14", "1.4", "0.014", "14"], grid, `42 hundredths ÷ 3 = 14 hundredths.`, 12),
      Q(`What is 3 ÷ 2?`, ["1.5", "0.15", "15", "1.2"], grid, `30 tenths ÷ 2 = 15 tenths = 1.5.`, 12),
      Q(`What is 1.19 ÷ 7?`, ["0.17", "1.7", "0.017", "17"], grid, `119 hundredths ÷ 7 = 17 hundredths.`, 12),
      Q(`What is 4.53 ÷ 3?`, ["1.51", "15.1", "1.5", "0.151"], grid, `453 hundredths ÷ 3 = 151 hundredths.`, 13),
      Q(`What is 0.72 ÷ 8?`, ["0.09", "0.9", "9", "0.009"], grid, `72 hundredths ÷ 8 = 9 hundredths.`, 13),
      Q(`What is 8.37 ÷ 9?`, ["0.93", "9.3", "0.093", "93"], grid, `837 hundredths ÷ 9 = 93 hundredths.`, 13),
      Q(`Six friends run equal parts of a 3.12-mile relay. How far does each run?`, ["0.52 mile", "5.2 miles", "0.052 mile", "1.2 miles"], grid, `312 hundredths ÷ 6 = 52 hundredths.`, 13),
      Q(`Saffron uses 6.5 cups of flour for 5 equal batches. How much per batch?`, ["1.3 cups", "13 cups", "0.13 cup", "1.5 cups"], grid, `65 tenths ÷ 5 = 13 tenths.`, 13),
      Q(`A 6.3-mile street has 3 equal sections. How long is each?`, ["2.1 miles", "21 miles", "0.21 mile", "2.3 miles"], grid, `63 tenths ÷ 3 = 21 tenths.`, 14),
      Q(`A grid shows 72 hundredths in 8 equal groups. What is one share?`, ["0.09", "0.9", "9", "0.8"], grid, `72 ÷ 8 = 9 hundredths.`, 14),
      Q(`Seven friends share 3.5 L. A student says each gets 0.05 L. What is correct?`, ["0.5 L: 35 tenths ÷ 7 = 5 tenths", "0.05 L is right", "5 L", "0.7 L"], grid, `The 35 strips are tenths, so the answer is 5 tenths.`, 14)
    ]),

    "g5/8-4": L("8-4", "Divide Decimals by Whole Numbers", "Decimals ÷ Whole Numbers", "5084", "pp. 15–18",
      { a: "#7c5cff", b: "#b39dff", soft: "#f1ecff", ink: "#3b2a8a" }, "➗", "I can divide by naming the place value of each part.", [
      Q(`Ashley cuts a 0.72-m board into 3 equal pieces. How long is each piece?`, ["0.24 m", "2.4 m", "0.024 m", "24 m"], rename, `72 hundredths ÷ 3 = 24 hundredths.`, 16),
      Q(`Amelia shares 3.10 cubic inches of soil among 5 pots. How much in each?`, ["0.62", "6.2", "0.062", "0.6"], rename, `310 hundredths ÷ 5 = 62 hundredths.`, 16),
      Q(`What is 0.4 ÷ 8?`, ["0.05", "0.5", "5", "0.005"], rename, `40 hundredths ÷ 8 = 5 hundredths.`, 16),
      Q(`What is 38.4 ÷ 6?`, ["6.4", "64", "0.64", "6.04"], rename, `384 tenths ÷ 6 = 64 tenths.`, 16),
      Q(`What is 8.82 ÷ 9?`, ["0.98", "9.8", "0.098", "98"], rename, `882 hundredths ÷ 9 = 98 hundredths.`, 16),
      Q(`What is 2 ÷ 5?`, ["0.4", "2.5", "0.04", "4"], rename, `20 tenths ÷ 5 = 4 tenths.`, 16),
      Q(`How many hundredths is 0.36 ÷ 3?`, ["12 hundredths", "12 tenths", "1.2 hundredths", "120 hundredths"], rename, `36 hundredths ÷ 3 = 12 hundredths.`, 17),
      Q(`What is 1.26 ÷ 7?`, ["0.18", "1.8", "0.018", "18"], rename, `126 hundredths ÷ 7 = 18 hundredths.`, 17),
      Q(`What is 3.18 ÷ 3?`, ["1.06", "1.6", "10.6", "0.106"], rename, `318 hundredths ÷ 3 = 106 hundredths.`, 17),
      Q(`What is 0.85 ÷ 5?`, ["0.17", "1.7", "0.017", "0.18"], rename, `85 hundredths ÷ 5 = 17 hundredths.`, 17),
      Q(`What is 9 ÷ 5?`, ["1.8", "0.18", "18", "1.5"], rename, `90 tenths ÷ 5 = 18 tenths.`, 17),
      Q(`Three friends split a $6.12 bag of popcorn. How much does each pay?`, ["$2.04", "$2.40", "$0.24", "$20.40"], rename, `612 hundredths ÷ 3 = 204 hundredths.`, 17),
      Q(`Kyle cuts 0.64 m of ribbon into 4 equal parts. How long is each?`, ["0.16 m", "1.6 m", "0.016 m", "16 m"], rename, `64 hundredths ÷ 4 = 16 hundredths.`, 18),
      Q(`0.24 ÷ 3 = 0.08. What is 0.24 ÷ 30?`, ["0.008", "0.08", "0.8", "0.0008"], rename, `Dividing by 10 times as much gives one tenth the quotient.`, 18),
      Q(`A student divides 2.16 by 4: "216 ÷ 4 = 54, so the answer is 5.4." What is correct?`, ["0.54: the 54 means hundredths", "5.4 is right", "54", "0.054"], rename, `216 hundredths ÷ 4 = 54 hundredths = 0.54.`, 18)
    ]),

    "g5/8-5": L("8-5", "Divide Whole Numbers by Decimals", "Whole Numbers ÷ Decimals", "5085", "pp. 19–22",
      { a: "#ff5a5f", b: "#ff9a9e", soft: "#ffeef0", ink: "#7a1d24" }, "🪙", "I can find how many decimal groups fit in a whole number.", [
      Q(`Anna has $3 in quarters ($0.25 each). How many quarters does she have?`, ["12", "4", "75", "0.75"], byDec, `300 cents ÷ 25 cents = 12.`, 20),
      Q(`A restaurant has 75 m of foil. Each sandwich needs 0.3 m. How many sandwiches can it wrap?`, ["250", "25", "22.5", "2,500"], byDec, `750 tenths ÷ 3 tenths = 250.`, 20),
      Q(`What is 1 ÷ 0.2?`, ["5", "0.5", "2", "50"], byDec, `10 tenths ÷ 2 tenths = 5.`, 20),
      Q(`What is 6 ÷ 0.75?`, ["8", "4.5", "0.8", "80"], byDec, `600 ÷ 75 = 8.`, 20),
      Q(`What is 18 ÷ 1.5?`, ["12", "1.2", "27", "120"], byDec, `180 ÷ 15 = 12.`, 20),
      Q(`What is 48 ÷ 1.2?`, ["40", "4", "57.6", "400"], byDec, `480 ÷ 12 = 40.`, 20),
      Q(`What is 6 ÷ 0.2?`, ["30", "3", "1.2", "300"], byDec, `60 ÷ 2 = 30.`, 21),
      Q(`What is 9 ÷ 0.6?`, ["15", "1.5", "5.4", "150"], byDec, `90 ÷ 6 = 15.`, 21),
      Q(`What is 3 ÷ 0.25?`, ["12", "0.75", "1.2", "120"], byDec, `300 ÷ 25 = 12.`, 21),
      Q(`Darren pours 9 L of lemonade into 0.3-L glasses. How many glasses can he fill?`, ["30", "3", "2.7", "300"], byDec, `90 ÷ 3 = 30.`, 21),
      Q(`Melissa has $30. Apples cost $1.25 per pound. How many pounds can she buy?`, ["24 lb", "2.4 lb", "37.5 lb", "240 lb"], byDec, `3,000 cents ÷ 125 = 24.`, 21),
      Q(`A 12-pound watermelon is cut into 1.5-pound pieces. How many pieces?`, ["8", "18", "0.8", "80"], byDec, `120 ÷ 15 = 8.`, 22),
      Q(`A store puts 24 pounds of almonds into 0.75-pound bags. How many bags?`, ["32", "18", "3.2", "320"], byDec, `2,400 ÷ 75 = 32.`, 22),
      Q(`Mario says 28 ÷ 0.7 = 0.4. What is correct?`, ["40, because 40 × 0.7 = 28", "0.4 is right", "4", "19.6"], byDec, `280 tenths ÷ 7 tenths = 40.`, 22),
      Q(`Why can 75 ÷ 0.3 be greater than 75?`, ["Each group is less than 1, so more groups fit", "Division always makes numbers bigger", "Because 0.3 is greater than 1", "It can't: the answer must be less than 75"], byDec, `Small groups (0.3) mean many groups fit in 75.`, 20)
    ]),

    "g5/8-6": L("8-6", "Divide Decimals by Decimals", "Decimals ÷ Decimals", "5086", "pp. 23–26",
      { a: "#ff9f1c", b: "#ffd166", soft: "#fff6e0", ink: "#7a4a00" }, "🔁", "I can make a decimal divisor whole and use partial quotients.", [
      Q(`A playground has an area of 199.5 m² and a width of 9.5 m. How long is it?`, ["21 m", "2.1 m", "210 m", "19 m"], decDec, `×10: 1,995 ÷ 95 = 21. Check 9.5 × 21 = 199.5.`, 24),
      Q(`Ms. Perez has 43.5 in of lace. Each dress needs 8.7 in. How many dresses?`, ["5", "50", "0.5", "6"], decDec, `435 ÷ 87 = 5.`, 24),
      Q(`What is 1.2 ÷ 0.6?`, ["2", "0.2", "20", "0.72"], decDec, `12 ÷ 6 = 2.`, 24),
      Q(`What is 3.08 ÷ 0.44?`, ["7", "0.7", "70", "6"], decDec, `308 ÷ 44 = 7.`, 24),
      Q(`What is 24.5 ÷ 3.5?`, ["7", "0.7", "70", "8"], decDec, `245 ÷ 35 = 7.`, 24),
      Q(`What is 0.32 ÷ 0.04?`, ["8", "0.8", "80", "0.08"], decDec, `32 ÷ 4 = 8.`, 24),
      Q(`To find 5.18 ÷ 0.74, what should you do first?`, ["Multiply both numbers by 100: 518 ÷ 74", "Multiply only 0.74 by 100", "Multiply both numbers by 10: 51.8 ÷ 7.4", "Divide both numbers by 100"], decDec, `Scaling both by 100 makes the divisor whole and keeps the quotient.`, 26),
      Q(`What is 10.8 ÷ 1.2?`, ["9", "0.9", "90", "12.96"], decDec, `108 ÷ 12 = 9.`, 25),
      Q(`What is 0.3 ÷ 0.15?`, ["2", "0.2", "20", "0.045"], decDec, `30 ÷ 15 = 2.`, 25),
      Q(`What is 31.5 ÷ 4.5?`, ["7", "0.7", "70", "6"], decDec, `315 ÷ 45 = 7.`, 25),
      Q(`Elliott has 49.5 yd of fabric. Each T-shirt needs 4.5 yd. How many shirts?`, ["11", "1.1", "110", "12"], decDec, `495 ÷ 45 = 11.`, 25),
      Q(`Saffron uses 0.04 kg of dough per roll. How many rolls from 0.76 kg?`, ["19", "1.9", "190", "0.19"], decDec, `76 ÷ 4 = 19.`, 25),
      Q(`Nina ran 209.2 seconds. Each lap took 52.3 seconds. How many laps?`, ["4", "40", "0.4", "5"], decDec, `2,092 ÷ 523 = 4.`, 26),
      Q(`Sela pays $15.60 for 2.6 lb of trail mix. What is the price per pound?`, ["$6", "$0.60", "$60", "$5"], decDec, `156 ÷ 26 = 6.`, 26),
      Q(`Why does multiplying both numbers by 10 keep the quotient the same?`, ["Both now count tenths, so the number of groups is unchanged", "Because multiplying by 10 does nothing", "Only the dividend changes", "It doesn't: the quotient becomes 10 times as large"], decDec, `43.5 ÷ 8.7 and 435 ÷ 87 both equal 5.`, 24)
    ])
  });
})();
