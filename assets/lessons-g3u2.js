/* Grade 3 · Reveal Math · Unit 2: Use Place Value to Fluently Add and Subtract within 1,000 (Lessons 2-1 to 2-12)
   Questions follow the Student Edition (Vol. 1, pp. 33–82). First choice is correct (shuffled on screen).
   Pictures come from g3kit.js (window.G3) and the small helpers below. */
(function () {
  const { svg, nl } = window.G3;
  const M = (t, idea, ex, s, a) => ({ t, idea, ex, s, a });
  const Q = (q, c, m, e, p) => ({ q, c, m, e, p });
  const L = (num, title, short, pin, pages, theme, icon, goal, questions) =>
    ({ num, grade: 3, topic: 2, title, short, pin, pages, theme, icon, goal, questions });
  const LN = "#1d2346", SH = "#2bb3a3", F = 'font-family="Nunito,Arial" font-weight="700"';
  const fmt = (n) => n.toLocaleString("en-US");
  /* correct answer first, then up to 3 different wrong answers from the candidates */
  const ch = (right, wrong, unit = "") => {
    const out = [right], seen = new Set([String(right)]);
    for (const w of wrong) { if (out.length === 4) break; if (w < 0 || seen.has(String(w))) continue; seen.add(String(w)); out.push(w); }
    return out.map((v) => (typeof v === "number" ? fmt(v) : v) + unit);
  };
  /* common slips: forget to regroup, add/subtract 10 or 100 */
  const noRegroupAdd = (a, b) => { let r = 0, p = 1; while (a || b) { r += (((a % 10) + (b % 10)) % 10) * p; a = Math.floor(a / 10); b = Math.floor(b / 10); p *= 10; } return r; };
  const noRegroupSub = (a, b) => { let r = 0, p = 1; while (a || b) { r += Math.abs((a % 10) - (b % 10)) * p; a = Math.floor(a / 10); b = Math.floor(b / 10); p *= 10; } return r; };
  const sumCh = (a, b) => ch(a + b, [noRegroupAdd(a, b), a + b + 10, a + b - 10, a + b + 100, a + b - 100]);
  const difCh = (a, b) => ch(a - b, [noRegroupSub(a, b), a - b + 10, a - b - 10, a - b + 100, a + b]);
  const round = (n, p) => Math.round(n / p) * p;
  const rCh = (n, p) => ch(round(n, p), [round(n, p) === Math.floor(n / p) * p ? Math.floor(n / p) * p + p : Math.floor(n / p) * p, round(n, p === 10 ? 100 : 10), n]);

  /* base-ten blocks: th cubes, h flats, t rods, o units */
  const blocks = (th, h, t, o) => {
    let b = "", x = 6;
    for (let i = 0; i < th; i++, x += 46) b += `<rect x="${x + 8}" y="10" width="30" height="30" fill="#cfeee9" stroke="${LN}"/><polygon points="${x + 8},10 ${x + 16},2 ${x + 46},2 ${x + 38},10" fill="#e6f7f5" stroke="${LN}"/><polygon points="${x + 38},10 ${x + 46},2 ${x + 46},32 ${x + 38},40" fill="#9fdcd3" stroke="${LN}"/>`;
    for (let i = 0; i < h; i++, x += 40) { b += `<rect x="${x}" y="6" width="34" height="34" fill="${SH}" stroke="${LN}"/>`; for (let k = 1; k < 10; k++) b += `<line x1="${x + k * 3.4}" y1="6" x2="${x + k * 3.4}" y2="40" stroke="${LN}" stroke-width=".4"/><line x1="${x}" y1="${6 + k * 3.4}" x2="${x + 34}" y2="${6 + k * 3.4}" stroke="${LN}" stroke-width=".4"/>`; }
    for (let i = 0; i < t; i++, x += 8) { b += `<rect x="${x}" y="6" width="5" height="34" fill="#ffd166" stroke="${LN}"/>`; }
    x += 4; for (let i = 0; i < o; i++) b += `<rect x="${x + (i % 3) * 7}" y="${22 + Math.floor(i / 3) * 7}" width="5" height="5" fill="#ff8fab" stroke="${LN}" stroke-width=".6"/>`;
    return svg(x + 30, 46, b, 1.4);
  };
  /* bar diagram: total on top, parts below ("?" for unknown) */
  const tape = (total, parts) => {
    const W = 300, sum = parts.reduce((a, p) => a + (p[1] || 1), 0); let b = `<rect x="10" y="8" width="${W}" height="28" fill="#e6f7f5" stroke="${LN}" stroke-width="2"/><text x="${10 + W / 2}" y="27" text-anchor="middle" ${F} font-size="14" fill="${LN}">${total}</text>`, x = 10;
    parts.forEach(([t, w]) => { const pw = (W * (w || 1)) / sum; b += `<rect x="${x}" y="40" width="${pw}" height="28" fill="${t === "?" ? "#fff0f4" : "#fff"}" stroke="${LN}" stroke-width="2"/><text x="${x + pw / 2}" y="59" text-anchor="middle" ${F} font-size="14" fill="${LN}">${t}</text>`; x += pw; });
    return svg(W + 20, 74, b, 1.2);
  };
  const pv = (th, h, t, o) => svg(260, 56, ["thousands", "hundreds", "tens", "ones"].map((n, i) => `<rect x="${4 + i * 63}" y="4" width="63" height="22" fill="#e6f7f5" stroke="${LN}"/><text x="${35 + i * 63}" y="19" text-anchor="middle" ${F} font-size="11" fill="${LN}">${n}</text><rect x="${4 + i * 63}" y="26" width="63" height="26" fill="#fff" stroke="${LN}"/><text x="${35 + i * 63}" y="45" text-anchor="middle" ${F} font-size="16" fill="${LN}">${[th, h, t, o][i]}</text>`).join(""), 1.3);
  const line = (a, b, pt) => nl({ d: 10, pt: (pt - a) / ((b - a) / 10), label: String(pt) }).replace(/>([01])<\/text>/g, (m, i) => `>${a + (+i) * (b - a)}</text>`);

  const m1 = M("Represent 4-digit numbers", `A 4-digit number has <b>thousands, hundreds, tens and ones</b>. Standard form 2,138 · expanded form 2,000 + 100 + 30 + 8 · word form two thousand, one hundred thirty-eight.`,
    `What is 4,000 + 700 + 20 + 9?`, [`4 thousands, 7 hundreds, 2 tens, 9 ones`, `Write the digits in order`], "4,729");
  const m2 = M("Round to the nearest 10 or 100", `Look at the digit to the right of the rounding place. <b>5 or more → round up</b>. Less than 5 → round down.`,
    `Round 127 to the nearest 10`, [`The ones digit is 7`, `7 is 5 or more, so round up`], "130");
  const m3 = M("Estimate sums and differences", `Round each number (or use <b>compatible numbers</b> that are easy to work with), then add or subtract.`,
    `Estimate 576 − 122`, [`576 → 600, 122 → 100`, `600 − 100 = 500`], "about 500");
  const m4 = M("Addition properties", `You can <b>change the order</b> or the <b>grouping</b> of addends and the sum stays the same. Add a friendly pair first.`,
    `27 + 40 + 53`, [`27 + 53 = 80`, `80 + 40 = 120`], "120");
  const m5 = M("Even and odd sums", `even + even = <b>even</b> · odd + odd = <b>even</b> · even + odd = <b>odd</b>. Only the ones digits decide.`,
    `Is 547 + 155 even or odd?`, [`7 is odd, 5 is odd`, `odd + odd = even`], "even");
  const m6 = M("Partial sums", `Break each addend into hundreds, tens and ones. Add each place to find <b>partial sums</b>, then add the partial sums.`,
    `367 + 145`, [`300 + 100 = 400`, `60 + 40 = 100`, `7 + 5 = 12`, `400 + 100 + 12 = 512`], "512");
  const m7 = M("Decompose to subtract", `Break apart the number you subtract, then take away the parts one at a time.`,
    `353 − 184`, [`353 − 100 = 253`, `253 − 80 = 173`, `173 − 4 = 169`], "169");
  const m8 = M("Adjust numbers", `<b>Adding:</b> take an amount from one addend and give it to the other. <b>Subtracting:</b> add or subtract the same amount to <b>both</b> numbers.`,
    `224 + 109 and 333 − 212`, [`223 + 110 = 333`, `331 − 210 = 121`], "333 and 121");
  const m9 = M("Use addition to subtract", `Subtraction and addition are related: 575 − 246 = ? is the same as 246 + ? = 575. Count up from the part to the whole.`,
    `575 − 246`, [`246 + ? = 575`, `246 + 329 = 575`], "329");
  const m10 = M("Choose an addition strategy", `Use the strategy that is easiest for the numbers: partial sums, adjust the addends, or group friendly numbers.`,
    `722 + 169`, [`Adjust: 721 + 170`, `= 891`], "891");
  const m11 = M("Choose a subtraction strategy", `Decompose one number, adjust both numbers, or count up with a related addition equation.`,
    `543 − 134`, [`Adjust: 549 − 140`, `= 409`], "409");
  const m12 = M("Two-step problems", `Solve one step at a time. Use a letter for each unknown, then use the first answer in the second step.`,
    `235 + 112 = a, then 475 − a = b`, [`a = 347`, `b = 475 − 347 = 128`], "128");

  Object.assign(window.LESSONS, {
    "g3/2-1": L("2-1", "Represent 4-Digit Numbers", "4-Digit Numbers", "3021", "pp. 33–36",
      { a: "#0ea5e9", b: "#7dd3fc", soft: "#ecf8ff", ink: "#0c4a6e" }, "🐠", "I can represent 4-digit numbers in different ways.", [
      Q(`The aquarium has this many fish. What number do the base-ten blocks show?${blocks(2, 1, 3, 8)}`, ch("2,138", ["2,318", "2,183", "1,238"]), m1, `2 thousands, 1 hundred, 3 tens and 8 ones is 2,138.`, 34),
      Q(`What is 2,138 in expanded form?`, ["2,000 + 100 + 30 + 8", "2 + 1 + 3 + 8", "200 + 100 + 30 + 8", "2,000 + 300 + 10 + 8"], m1, `Each digit times its place value: 2,000 + 100 + 30 + 8.`, 34),
      Q(`How do you write 1,208 in word form?`, ["one thousand, two hundred eight", "one thousand, two hundred eighty", "twelve thousand, eight", "one hundred twenty-eight"], m1, `1 thousand, 2 hundreds, 0 tens, 8 ones.`, 34),
      Q(`What number do the blocks show?${blocks(1, 3, 2, 5)}`, ch("1,325", ["1,352", "3,125", "1,235"]), m1, `1 thousand + 3 hundreds + 2 tens + 5 ones = 1,325.`, 35),
      Q(`What number is in the place-value chart?${pv(2, 4, 4, 6)}`, ch("2,446", ["2,464", "4,246", "2,644"]), m1, `2 thousands, 4 hundreds, 4 tens, 6 ones.`, 35),
      Q(`What is 4,729 in expanded form?`, ["4,000 + 700 + 20 + 9", "4,000 + 70 + 20 + 9", "400 + 700 + 20 + 9", "4 + 7 + 2 + 9"], m1, `4 thousands, 7 hundreds, 2 tens, 9 ones.`, 35),
      Q(`What is three thousand, one hundred twelve in standard form?`, ch("3,112", ["3,120", "31,112", "3,102"]), m1, `3,000 + 100 + 12 = 3,112.`, 35),
      Q(`What is six thousand, eighty-seven in standard form?`, ch("6,087", ["6,870", "6,807", "687"]), m1, `There are 0 hundreds: 6,000 + 80 + 7 = 6,087.`, 35),
      Q(`What is seven thousand, two hundred twenty-four in expanded form?`, ["7,000 + 200 + 20 + 4", "7,000 + 200 + 24 + 4", "700 + 200 + 20 + 4", "7,000 + 220 + 40"], m1, `7,224 = 7,000 + 200 + 20 + 4.`, 35),
      Q(`What is 8,000 + 500 + 2 in standard form?`, ch("8,502", ["8,520", "8,052", "852"]), m1, `There are 0 tens: 8,502.`, 36),
      Q(`What is 9,000 + 50 + 2 in standard form?`, ch("9,052", ["9,502", "9,520", "952"]), m1, `There are 0 hundreds: 9,052.`, 36),
      Q(`1,455 customers visited this month and 1,355 last month. Which place has different digits?`, ["hundreds", "thousands", "tens", "ones"], m1, `1,455 has 4 hundreds and 1,355 has 3 hundreds: 100 more customers.`, 36),
      Q(`Use the digits 3, 8, 8 and 2 once each. What is the least possible number?`, ch("2,388", ["2,838", "8,832", "3,288"]), m1, `Put the smallest digits in the greatest places: 2,388.`, 36),
      Q(`In 5,063, what is the value of the 5?`, ch("5,000", ["500", "5", "50"]), m1, `The 5 is in the thousands place.`, 34),
      Q(`Which is the same as 3 thousands, 0 hundreds, 4 tens and 1 one?`, ch("3,041", ["3,401", "3,410", "341"]), m1, `Write a 0 in the hundreds place: 3,041.`, 34)
    ]),
    "g3/2-2": L("2-2", "Round Multi-Digit Numbers", "Rounding", "3022", "pp. 37–40",
      { a: "#f97316", b: "#fdba74", soft: "#fff5ec", ink: "#7c2d12" }, "🧱", "I can round numbers to the nearest 10 or 100.", [
      Q(`Round 127 to the nearest 10.${line(120, 130, 127)}`, rCh(127, 10), m2, `127 is past the halfway point 125, so it rounds up to 130.`, 38),
      Q(`Round 127 to the nearest 100.${line(100, 200, 127)}`, rCh(127, 100), m2, `127 is before the halfway point 150, so it rounds down to 100.`, 38),
      Q(`Ellie rounds 255 to 260. Carter rounds 255 to 300. Why are their answers different?`, ["Ellie rounded to the nearest 10, Carter to the nearest 100", "Carter made a mistake", "Ellie made a mistake", "255 cannot be rounded"], m2, `To the nearest 10: 260. To the nearest 100: 300. Both are correct.`, 38),
      Q(`Round 27 to the nearest 10.`, rCh(27, 10), m2, `7 ones is 5 or more, so round up to 30.`, 39),
      Q(`Round 896 to the nearest 10.`, rCh(896, 10), m2, `6 ones rounds up: 900.`, 39),
      Q(`Round 48 to the nearest 10.`, rCh(48, 10), m2, `8 ones rounds up: 50.`, 39),
      Q(`Round 273 to the nearest 10.`, rCh(273, 10), m2, `3 ones rounds down: 270.`, 39),
      Q(`Round 436 to the nearest 100.`, rCh(436, 100), m2, `3 tens is less than 5, so round down: 400.`, 39),
      Q(`Round 672 to the nearest 100.`, rCh(672, 100), m2, `7 tens rounds up: 700.`, 39),
      Q(`How can 78 round to both 80 and 100?`, ["80 is the nearest 10 and 100 is the nearest 100", "78 is between 80 and 100", "It cannot", "Both are the nearest 10"], m2, `Nearest 10: 80. Nearest 100: 100.`, 39),
      Q(`A number rounded to the nearest 10 is 240. Which could it be?`, ["238", "234", "246", "250"], m2, `Numbers from 235 to 244 round to 240.`, 39),
      Q(`Tess says 315 rounded to the nearest 10 is 310. Is she correct?`, ["No, it is 320 because 5 ones rounds up", "Yes, 310 is correct", "No, it is 300", "No, it is 400"], m2, `A 5 in the ones place rounds up: 320.`, 40),
      Q(`Jack uses 9 strawberries, 25 orange wedges, 19 kiwi slices, 27 blueberries, 16 grapes and 21 raspberries. Which fruits does he use about 20 of?`, ["kiwi slices, grapes and raspberries", "orange wedges and blueberries", "strawberries only", "all of them"], m2, `19, 16 and 21 round to 20. 25 and 27 round to 30.`, 40),
      Q(`Round 649 to the nearest 100.`, rCh(649, 100), m2, `4 tens is less than 5, so round down: 600.`, 38),
      Q(`Sam has $50. He buys items for $15, $22 and $12. Rounding to the nearest 10, about how much does he spend?`, ch("$50", ["$40", "$60", "$49"]), m2, `20 + 20 + 10 = 50. That is close, so he should find the exact total: $49.`, 40)
    ]),
    "g3/2-3": L("2-3", "Estimate Sums and Differences", "Estimate", "3023", "pp. 43–46",
      { a: "#eab308", b: "#fde047", soft: "#fffbea", ink: "#713f12" }, "🦒", "I can estimate sums and differences.", [
      Q(`The giraffe is 576 cm tall and Carter is 122 cm. Round to the nearest 100. About how much taller is the giraffe?`, ch(500, [400, 700, 460], " cm"), m3, `600 − 100 = 500 cm.`, 44),
      Q(`Round to the nearest 10 to estimate 576 − 122.`, ch(460, [450, 500, 454]), m3, `580 − 120 = 460.`, 44),
      Q(`Use compatible numbers 575 and 125 to estimate 576 − 122.`, ch(450, [500, 460, 454]), m3, `575 − 125 = 450.`, 44),
      Q(`An elephant eats 428 pounds of food Thursday and 503 pounds Friday. About how many pounds is that?`, ch(900, [800, 1000, 100], " pounds"), m3, `400 + 500 = 900 pounds.`, 44),
      Q(`What is a reasonable estimate of 423 + 168?`, ch(600, [500, 700, 255]), m3, `400 + 200 = 600 (or 420 + 170 = 590).`, 45),
      Q(`What is a reasonable estimate of 695 − 205?`, ch(500, [900, 400, 300]), m3, `700 − 200 = 500.`, 45),
      Q(`What is a reasonable estimate of 317 + 248?`, ch(570, [470, 670, 70]), m3, `320 + 250 = 570.`, 45),
      Q(`What is a reasonable estimate of 798 − 307?`, ch(500, [1100, 400, 600]), m3, `800 − 300 = 500.`, 45),
      Q(`What is a reasonable estimate of 835 − 466?`, ch(370, [1300, 470, 270]), m3, `840 − 470 = 370.`, 45),
      Q(`How can you use rounding to estimate 389 + 223?`, ["390 + 220 = 610", "300 + 200 = 500", "389 + 200 = 589", "400 − 200 = 200"], m3, `Round each addend to the nearest 10, then add.`, 45),
      Q(`A set has 678 cards. Julio needs 273 more. About how many cards does Julio have?`, ch(400, [1000, 300, 500]), m3, `700 − 300 = 400 cards.`, 45),
      Q(`318 comic books are near the door and 502 are in storage. Use compatible numbers to estimate the total.`, ch(820, [900, 200, 720]), m3, `320 + 500 = 820 comic books.`, 46),
      Q(`A bakery must decorate 355 cupcakes and has decorated 223. About how many are left?`, ch(130, [580, 230, 30]), m3, `360 − 220 = 140 or 355 − 225 = 130: about 130.`, 46),
      Q(`Melinda travelled about 830 miles on Monday and Tuesday. She travelled 412 miles on Tuesday. About how far did she travel on Monday?`, ch(420, [1240, 320, 520], " miles"), m3, `830 − 410 = 420 miles.`, 46),
      Q(`Why is it useful to estimate before you add or subtract?`, ["To check that the exact answer is reasonable", "To get the exact answer", "Estimates are always correct", "So you do not need to add"], m3, `An estimate tells you about what the answer should be.`, 44)
    ]),
    "g3/2-4": L("2-4", "Use Addition Properties to Add", "Addition Properties", "3024", "pp. 47–50",
      { a: "#8b5cf6", b: "#c4b5fd", soft: "#f5f1ff", ink: "#3b0764" }, "🎟️", "I can use addition properties to add.", [
      Q(`Billy won 27, 40 and 53 tickets. How many tickets did he win?`, sumCh(80, 40), m4, `27 + 53 = 80, then 80 + 40 = 120 tickets.`, 48),
      Q(`Which pair is easiest to add first in 27 + 40 + 53?`, ["27 + 53", "27 + 40", "40 + 53", "you must add in order"], m4, `7 + 3 = 10, so 27 + 53 = 80, a friendly number.`, 48),
      Q(`Josh completes 797 + 111 = ___ + 797. What is the missing number?`, ch("111", ["797", "908", "686"]), m4, `Changing the order does not change the sum, so the missing addend is 111.`, 48),
      Q(`218 + 325 = 325 + ___`, ch("218", ["325", "543", "107"]), m4, `The order changed, so the missing number is 218.`, 49),
      Q(`465 + ___ = 78 + 465`, ch("78", ["465", "543", "387"]), m4, `Same addends in a different order: 78.`, 49),
      Q(`___ + 93 = 93 + 505`, ch("505", ["93", "598", "412"]), m4, `The missing addend is 505.`, 49),
      Q(`Mauricio sold 58, 67 and 42 items. Which expression shows the total?`, ["58 + 42 + 67", "67 − 58 + 42", "58 + 67 − 42", "58 + 24 + 67"], m4, `Add all three numbers in any order.`, 49),
      Q(`What is 372 + 264 + 228? Group two addends first.`, sumCh(600, 264), m4, `372 + 228 = 600, then 600 + 264 = 864.`, 49),
      Q(`What is 157 + 17 + 783?`, sumCh(940, 17), m4, `157 + 783 = 940, then 940 + 17 = 957.`, 50),
      Q(`What is 198 + 502 + 155?`, sumCh(700, 155), m4, `198 + 502 = 700, then 700 + 155 = 855.`, 50),
      Q(`What is 135 + 458 + 42?`, sumCh(500, 135), m4, `458 + 42 = 500, then 500 + 135 = 635.`, 50),
      Q(`What is 235 + 105 + 317?`, sumCh(340, 317), m4, `235 + 105 = 340, then 340 + 317 = 657.`, 50),
      Q(`Mrs. Ruiz's items cost $305, $350 and $195. What is the total?`, ch("$850", ["$750", "$950", "$840"]), m4, `305 + 195 = 500, then 500 + 350 = 850.`, 50),
      Q(`Saffron orders flour for $367 and boxes for $358. What is the total cost?`, ch("$725", ["$615", "$715", "$625"]), m4, `367 + 358 = 725 (360 + 350 = 710 and 7 + 8 = 15).`, 50),
      Q(`Which is true for any three addends?`, ["Changing the order or grouping does not change the sum", "You must always add left to right", "Grouping changes the sum", "Order changes the sum"], m4, `These are the properties of addition.`, 48)
    ]),
    "g3/2-5": L("2-5", "Addition Patterns", "Addition Patterns", "3025", "pp. 51–54",
      { a: "#ec4899", b: "#f9a8d4", soft: "#fff0f7", ink: "#831843" }, "🔢", "I can use addition patterns with even and odd numbers.", [
      Q(`even + even = ?`, ["even", "odd", "it depends", "zero"], m5, `246 + 100 = 346. Two even numbers always make an even sum.`, 52),
      Q(`odd + odd = ?`, ["even", "odd", "it depends", "zero"], m5, `547 + 155 = 702. The two leftover ones make a pair.`, 52),
      Q(`even + odd = ?`, ["odd", "even", "it depends", "zero"], m5, `272 + 723 = 995. One leftover remains.`, 52),
      Q(`Mena adds an even number and an odd number: 72 + 13. Is the sum even or odd?`, ["odd (85)", "even (85)", "odd (84)", "even (86)"], m5, `72 + 13 = 85, which is odd.`, 52),
      Q(`Nisha writes 135 + 232 = 167. Is her sum correct?`, ["No, the sum is 367", "Yes, because odd + even is odd", "No, the sum should be even", "Yes, 167 is correct"], m5, `The pattern only tells you odd or even. 135 + 232 = 367.`, 52),
      Q(`___ = even + even. Which equation fits?`, ["432 + 224 = 656", "547 + 155 = 702", "272 + 723 = 995", "325 + 631 = 956"], m5, `432 and 224 are both even, and 656 is even.`, 53),
      Q(`odd + even = ___`, ["odd", "even", "zero", "it cannot be added"], m5, `For example 647 + 244 = 891, an odd number.`, 53),
      Q(`odd + ___ = even`, ["odd", "even", "zero", "any number"], m5, `Only odd + odd makes an even sum.`, 53),
      Q(`What is 486 + 123?`, sumCh(486, 123), m5, `486 + 123 = 609. Even + odd = odd, and 609 is odd.`, 53),
      Q(`What is 154 + 272?`, sumCh(154, 272), m5, `154 + 272 = 426. Even + even = even.`, 53),
      Q(`A number with 3 in the ones place is added to a number with 4 in the ones place. The sum is always…`, ["odd", "even", "a multiple of 10", "less than 100"], m5, `3 + 4 = 7 in the ones place, and 7 is odd.`, 54),
      Q(`What decides whether a sum is even or odd?`, ["the digits in the ones place", "the digits in the hundreds place", "the biggest addend", "the number of digits"], m5, `Hundreds and tens are always even amounts, so only the ones matter.`, 54),
      Q(`Carol's scarf has 112 blue, 113 yellow and 114 brown stripes. Is the total even or odd?`, ["odd", "even", "it cannot be known", "zero"], m5, `even + odd + even = odd (339 stripes).`, 54),
      Q(`Saffron wants an even number of pastries on 2 baking sheets. Which works?`, ["13 and 15", "12 and 15", "14 and 11", "10 and 7"], m5, `odd + odd = even: 13 + 15 = 28.`, 54),
      Q(`Which sum is odd?`, ["546 + 231", "318 + 480", "325 + 631", "421 + 273"], m5, `546 is even and 231 is odd, so the sum 777 is odd.`, 52)
    ]),
    "g3/2-6": L("2-6", "Use Partial Sums to Add", "Partial Sums", "3026", "pp. 55–58",
      { a: "#10b981", b: "#6ee7b7", soft: "#ecfdf5", ink: "#064e3b" }, "➕", "I can use partial sums to add.", [
      Q(`Maggie adds 367 + 145 with partial sums: 400, 100 and 12. What is the sum?`, sumCh(367, 145), m6, `400 + 100 + 12 = 512.`, 56),
      Q(`For 367 + 145, what is the partial sum of the hundreds?`, ch("400", ["300", "500", "100"]), m6, `300 + 100 = 400.`, 56),
      Q(`Jun says 500 is the sum of 309 + 225 because 300 + 200 = 500. Do you agree?`, ["No, he forgot the tens and ones: the sum is 534", "Yes, 500 is the sum", "No, the sum is 524", "No, the sum is 600"], m6, `500 + 20 + 14 = 534.`, 56),
      Q(`247 + 564 = ?`, sumCh(247, 564), m6, `700 + 100 + 11 = 811.`, 57),
      Q(`815 + 148 = ?`, sumCh(815, 148), m6, `900 + 50 + 13 = 963.`, 57),
      Q(`729 + 148 = ?`, sumCh(729, 148), m6, `800 + 60 + 17 = 877.`, 57),
      Q(`327 + 176 = ?`, sumCh(327, 176), m6, `400 + 90 + 13 = 503.`, 57),
      Q(`Whitney's partial sums are 200 + 300 = 500, 10 + 80 = 90 and 6 + 2 = 8. What were her addends?`, ["216 and 382", "200 and 300", "500 and 98", "210 and 388"], m6, `Hundreds 200, 300; tens 10, 80; ones 6, 2 → 216 + 382 = 598.`, 57),
      Q(`Tyrone spent 172 days in school last year and will spend 172 days next year. How many days is that?`, sumCh(172, 172), m6, `100 + 100 = 200, 70 + 70 = 140, 2 + 2 = 4 → 344 days.`, 57),
      Q(`475 + 325 = ?`, sumCh(475, 325), m6, `700 + 90 + 10 = 800.`, 58),
      Q(`238 + 271 = ?`, sumCh(238, 271), m6, `400 + 100 + 9 = 509.`, 58),
      Q(`Amal adds 378 + 141. She writes 300 + 100 = 400, so 378 + 141 = 400. What is her mistake?`, ["She did not add the tens and ones", "She added the ones wrong", "She should subtract", "There is no mistake"], m6, `400 + 110 + 9 = 519.`, 58),
      Q(`249 + 401 + 276 = ?`, ch(926, [826, 916, 1026]), m6, `800 + 110 + 16 = 926.`, 58),
      Q(`Which shows 456 + 278 as partial sums?`, ["600 + 120 + 14", "400 + 200 + 50", "600 + 12 + 14", "456 + 200 + 78 + 8"], m6, `400 + 200, 50 + 70, 6 + 8.`, 56),
      Q(`Eleanor took 354 steps before lunch and 486 more after. How many steps?`, sumCh(354, 486), m6, `700 + 130 + 10 = 840 steps.`, 58)
    ]),
    "g3/2-7": L("2-7", "Decompose to Subtract", "Decompose to Subtract", "3027", "pp. 59–62",
      { a: "#6366f1", b: "#a5b4fc", soft: "#f0f1ff", ink: "#1e1b4b" }, "➖", "I can decompose a number to subtract.", [
      Q(`Samir subtracts 353 − 184: 353 − 100 = 253, 253 − 80 = 173, 173 − 4 = ?`, difCh(353, 184), m7, `173 − 4 = 169.`, 60),
      Q(`Jen decomposes 184 as 153 + 30 + 1. What is 353 − 153?`, ch(200, [300, 100, 506]), m7, `353 − 153 = 200, a friendly number.`, 60),
      Q(`Why do Samir and Jen get the same difference?`, ["Both subtract all of 184, just in different parts", "They both made the same mistake", "They used different numbers", "Subtraction order does not matter"], m7, `Any way of breaking apart 184 still takes away 184.`, 60),
      Q(`Which is a way to decompose 378 to find 572 − 378?`, ["300 + 70 + 8", "300 + 78 + 8", "500 + 70 + 8", "3 + 7 + 8"], m7, `572 − 300 − 70 − 8 = 194.`, 60),
      Q(`495 − 122 = ?`, difCh(495, 122), m7, `495 − 100 − 20 − 2 = 373.`, 61),
      Q(`639 − 370 = ?`, difCh(639, 370), m7, `639 − 300 = 339, 339 − 70 = 269.`, 61),
      Q(`284 − 182 = ?`, difCh(284, 182), m7, `284 − 100 − 80 − 2 = 102.`, 61),
      Q(`333 − 114 = ?`, difCh(333, 114), m7, `333 − 100 = 233, 233 − 13 = 220, 220 − 1 = 219.`, 61),
      Q(`502 − 382 = ?`, difCh(502, 382), m7, `502 − 300 = 202, 202 − 80 = 122, 122 − 2 = 120.`, 61),
      Q(`744 − 466 = ?`, difCh(744, 466), m7, `744 − 400 = 344, 344 − 44 = 300, 300 − 22 = 278.`, 61),
      Q(`Juan subtracts 345 − 101 by decomposing 101 into 100 and 10. What is wrong?`, ["101 is 100 and 1, not 100 and 10", "He should add", "Nothing is wrong", "101 is 10 and 1"], m7, `345 − 100 − 1 = 244.`, 62),
      Q(`257 people came on Saturday and 103 on Thursday. What is the difference?`, difCh(257, 103), m7, `257 − 100 − 3 = 154.`, 62),
      Q(`A baker bakes 268 rolls. 155 are cinnamon. How many are plain?`, difCh(268, 155), m7, `268 − 100 − 50 − 5 = 113.`, 62),
      Q(`Ana finds 438 − 342 by subtracting 2, then 300, then 40. Does the order matter?`, ["No, she still subtracts 342 in all: 96", "Yes, she must subtract 300 first", "Yes, the answer changes", "She must subtract 40 first"], m7, `438 − 2 − 300 − 40 = 96.`, 62),
      Q(`521 − 236 = ?`, difCh(521, 236), m7, `521 − 200 = 321, 321 − 21 = 300, 300 − 15 = 285.`, 60)
    ]),
    "g3/2-8": L("2-8", "Adjust Numbers to Add or Subtract", "Adjust Numbers", "3028", "pp. 63–66",
      { a: "#14b8a6", b: "#5eead4", soft: "#ecfdfb", ink: "#134e4a" }, "🏈", "I can adjust numbers to add or subtract.", [
      Q(`224 Tigers fans are joined by 109 more. Adjust to 223 + 110. How many Tigers fans?`, sumCh(224, 109), m8, `223 + 110 = 333.`, 64),
      Q(`333 Tigers fans and 212 Hawks fans. Adjust to 331 − 210. How many more Tigers fans?`, difCh(333, 212), m8, `331 − 210 = 121.`, 64),
      Q(`How do you adjust an addition equation?`, ["Take from one addend and give the same to the other", "Add the same amount to both addends", "Subtract from both addends", "Change only one addend"], m8, `224 + 109 → 223 + 110 keeps the sum the same.`, 64),
      Q(`Marco changes 457 + 208 to 460 + 211 and gets 671. Do you agree?`, ["No, he added 3 to both addends: the sum is 665", "Yes, 671 is correct", "No, the sum is 675", "No, the sum is 661"], m8, `Add 3 to one and take 3 from the other: 460 + 205 = 665.`, 64),
      Q(`272 − 99 = ?`, difCh(272, 99), m8, `Add 1 to both: 273 − 100 = 173.`, 65),
      Q(`139 + 216 = ?`, sumCh(139, 216), m8, `140 + 215 = 355.`, 65),
      Q(`847 − 332 = ?`, difCh(847, 332), m8, `845 − 330 = 515.`, 65),
      Q(`398 + 147 = ?`, sumCh(398, 147), m8, `400 + 145 = 545.`, 65),
      Q(`491 − 226 = ?`, difCh(491, 226), m8, `495 − 230 = 265.`, 65),
      Q(`129 + 139 = ?`, sumCh(129, 139), m8, `130 + 138 = 268.`, 65),
      Q(`Alex changed 109 + 119 to 110 + 118. What did he do?`, ["Added 1 to 109 and took 1 from 119", "Added 1 to both", "Took 1 from both", "Added 10 to 109"], m8, `The sum stays 228.`, 65),
      Q(`Which equation has the same difference as 396 − 226?`, ["400 − 230", "400 − 226", "396 − 230", "390 − 230"], m8, `Add 4 to both: 400 − 230 = 170.`, 65),
      Q(`Melissa uses 130 + 258 and Juan uses 130 + 256 to find 129 + 257. Who is correct?`, ["Juan: 386", "Melissa: 388", "Both", "Neither"], m8, `Add 1 to 129 and take 1 from 257: 130 + 256 = 386.`, 66),
      Q(`Saffron completed 851 orders the first year and 926 the second. How many more in the second year?`, difCh(926, 851), m8, `925 − 850 = 75.`, 66),
      Q(`Yazmin changes 251 to 250 but leaves 457, so she gets 707. How can she fix her sum?`, ["Add 1: 708", "Subtract 1: 706", "Add 10: 717", "It is already correct"], m8, `She took 1 away, so she must add it back: 708.`, 66)
    ]),
    "g3/2-9": L("2-9", "Use Addition to Subtract", "Addition to Subtract", "3029", "pp. 67–70",
      { a: "#0891b2", b: "#67e8f9", soft: "#ecfeff", ink: "#164e63" }, "🚗", "I can use addition to subtract.", [
      Q(`The family drives 575 miles and has driven 246. How many miles are left?${tape(575, [["246", 246], ["?", 329]])}`, difCh(575, 246), m9, `246 + 329 = 575, so 329 miles are left.`, 68),
      Q(`Which addition equation can solve 575 − 246 = ?`, ["246 + ? = 575", "575 + 246 = ?", "? − 246 = 575", "575 + ? = 246"], m9, `Start with the part and count up to the whole.`, 68),
      Q(`Diego uses addition to solve 478 − 326. Which equation does he use?`, ["326 + ? = 478", "478 + 326 = ?", "? + 478 = 326", "478 − ? = 326 + 478"], m9, `326 + 152 = 478, so 478 − 326 = 152.`, 68),
      Q(`What is the related addition equation for 635 − 202 = ?`, ["202 + ? = 635", "635 + 202 = ?", "? + 635 = 202", "202 − 635 = ?"], m9, `202 + 433 = 635.`, 69),
      Q(`400 − 151 = ?`, difCh(400, 151), m9, `151 + 249 = 400.`, 69),
      Q(`825 − 134 = ?`, difCh(825, 134), m9, `134 + 691 = 825.`, 69),
      Q(`Jayla adds 301 + 447 to find 447 − 301. What should she do?`, ["Find 301 + ? = 447", "Add 447 + 447", "Subtract 301 − 447", "Her way is correct"], m9, `301 + 146 = 447, so the difference is 146.`, 69),
      Q(`549 people visited on Monday and 823 on Friday. How many more on Friday?${tape(823, [["549", 549], ["?", 274]])}`, difCh(823, 549), m9, `549 + 274 = 823.`, 69),
      Q(`480 − 318 = ?`, difCh(480, 318), m9, `318 + 162 = 480.`, 70),
      Q(`300 − 179 = ?`, difCh(300, 179), m9, `179 + 121 = 300.`, 70),
      Q(`705 − 239 = ?`, difCh(705, 239), m9, `239 + 466 = 705.`, 70),
      Q(`212 − 135 = ?`, difCh(212, 135), m9, `135 + 77 = 212.`, 70),
      Q(`Evan placed 247 pieces of a 500-piece puzzle. Kyle placed the rest. How many did Kyle place?`, difCh(500, 247), m9, `247 + 253 = 500.`, 70),
      Q(`A shop can spend $700 on two mixers. The large one costs $411. How much is left for the small one?`, ch("$289", ["$389", "$311", "$1,111"]), m9, `411 + 289 = 700.`, 70),
      Q(`Kwan solves 445 − ? = 239 by finding 445 + 239. Do you agree?`, ["No, he should find 239 + ? = 445", "Yes", "No, he should find 445 − 239 − 239", "No, he should add 239 + 239"], m9, `239 + 206 = 445, so ? = 206.`, 70)
    ]),
    "g3/2-10": L("2-10", "Fluently Add within 1,000", "Add within 1,000", "3200", "pp. 71–74",
      { a: "#2563eb", b: "#93c5fd", soft: "#eef4ff", ink: "#172554" }, "📚", "I can choose a strategy to add fluently within 1,000.", [
      Q(`The library had 722 books and added 169. How many books does it have now?`, sumCh(722, 169), m10, `721 + 170 = 891 books.`, 72),
      Q(`Which partial sums find 722 + 169?`, ["800 + 80 + 11", "700 + 100 + 91", "800 + 80 + 1", "722 + 100 + 9"], m10, `700 + 100, 20 + 60, 2 + 9.`, 72),
      Q(`Angel adjusts and Daniel uses partial sums for 348 + 227. Who can solve it?`, ["Both strategies work: 575", "Only Angel", "Only Daniel", "Neither"], m10, `Any correct strategy gives 575.`, 72),
      Q(`437 + 269 = ?`, sumCh(437, 269), m10, `436 + 270 = 706.`, 73),
      Q(`123 + 443 = ?`, sumCh(123, 443), m10, `500 + 60 + 6 = 566.`, 73),
      Q(`367 + 512 = ?`, sumCh(367, 512), m10, `800 + 70 + 9 = 879.`, 73),
      Q(`Priya adds 3 to 327 to find 330 + 478, then subtracts 3. Is her strategy correct?`, ["Yes: 808 − 3 = 805", "No, she should add 3", "No, the answer is 808", "No, she should take 3 from 478"], m10, `330 + 478 = 808, and 808 − 3 = 805.`, 73),
      Q(`Henry is 2 years old. There are 365 days in a year. How many days old is he?`, sumCh(365, 365), m10, `365 + 365 = 730 days.`, 73),
      Q(`458 + 139 = ?`, sumCh(458, 139), m10, `457 + 140 = 597.`, 74),
      Q(`719 + 234 = ?`, sumCh(719, 234), m10, `720 + 233 = 953.`, 74),
      Q(`Tryon School raised $345 at a fundraiser and $486 at a bake sale. How much did it raise?`, ch("$831", ["$731", "$821", "$841"]), m10, `345 + 486 = 831.`, 74),
      Q(`Which is the most efficient way to find 299 + 456?`, ["Adjust: 300 + 455", "Count on by ones", "Draw 755 dots", "Subtract 299 from 456"], m10, `300 + 455 = 755.`, 72),
      Q(`The fall class had 113 swimmers and the winter class had 235. How many in both classes?`, sumCh(113, 235), m10, `113 + 235 = 348.`, 74),
      Q(`486 + 397 = ?`, sumCh(486, 397), m10, `483 + 400 = 883.`, 72),
      Q(`Sam writes 249 + 281 in a row. Which is another way to show it?`, ["Stack the addends and find partial sums", "249 − 281", "281 − 249", "2 + 4 + 9 + 2 + 8 + 1"], m10, `200 + 200 = 400, 40 + 80 = 120, 9 + 1 = 10 → 530.`, 73)
    ]),
    "g3/2-11": L("2-11", "Fluently Subtract within 1,000", "Subtract within 1,000", "3201", "pp. 75–78",
      { a: "#dc2626", b: "#fca5a5", soft: "#fff1f1", ink: "#450a0a" }, "🎬", "I can choose a strategy to subtract fluently within 1,000.", [
      Q(`Mateo sold 543 tickets on Friday and 134 fewer on Saturday. How many on Saturday?`, difCh(543, 134), m11, `549 − 140 = 409 tickets.`, 76),
      Q(`Which adjusted equation has the same difference as 543 − 134?`, ["549 − 140", "543 − 140", "549 − 134", "540 − 140"], m11, `Add 6 to both numbers.`, 76),
      Q(`Niko says the only way to subtract 348 − 135 is to decompose 135. Is it always true?`, ["No, you can also adjust or use addition", "Yes, always", "Only for big numbers", "Only for even numbers"], m11, `Any strategy works: 348 − 135 = 213.`, 76),
      Q(`542 − 118 = ?`, difCh(542, 118), m11, `544 − 120 = 424.`, 76),
      Q(`779 − 363 = ?`, difCh(779, 363), m11, `779 − 300 − 60 − 3 = 416.`, 77),
      Q(`562 − 295 = ?`, difCh(562, 295), m11, `567 − 300 = 267.`, 77),
      Q(`934 − 874 = ?`, difCh(934, 874), m11, `874 + 60 = 934.`, 77),
      Q(`134 − 68 = ?`, difCh(134, 68), m11, `136 − 70 = 66.`, 77),
      Q(`There are 497 passengers and 632 pieces of luggage. How many more pieces of luggage?`, difCh(632, 497), m11, `635 − 500 = 135.`, 77),
      Q(`Cadence scored 299 points. Marco scored 414. How many more did Marco score?`, difCh(414, 299), m11, `415 − 300 = 115.`, 77),
      Q(`400 − 349 = ?`, difCh(400, 349), m11, `349 + 51 = 400.`, 78),
      Q(`668 − 218 = ?`, difCh(668, 218), m11, `668 − 200 − 18 = 450.`, 78),
      Q(`Celia says to find 249 − 117 she can decompose 249 and subtract the parts from 117. Do you agree?`, ["No, decompose 117 and subtract it from 249", "Yes", "No, she should add", "No, the answer is 366"], m11, `249 − 100 − 17 = 132.`, 78),
      Q(`Which strategy is easiest for 600 − 298?`, ["Adjust: 602 − 300", "Count back by ones", "Partial sums", "Add 600 + 298"], m11, `602 − 300 = 302.`, 76),
      Q(`703 − 268 = ?`, difCh(703, 268), m11, `705 − 270 = 435.`, 76)
    ]),
    "g3/2-12": L("2-12", "Solve Two-Step Problems Involving Addition and Subtraction", "Two-Step Problems", "3202", "pp. 79–82",
      { a: "#7c3aed", b: "#c4b5fd", soft: "#f5f0ff", ink: "#2e1065" }, "🎮", "I can solve two-step problems involving addition and subtraction.", [
      Q(`Lea earns 235 points and then 112 more. 235 + 112 = a. What is a?`, sumCh(235, 112), m12, `a = 347 points.`, 80),
      Q(`Lea needs 475 points and has 347. 475 − 347 = b. What is b?`, difCh(475, 347), m12, `b = 128 more points.`, 80),
      Q(`Students collect 348 books and then 405 books. They donate 250. How many are left?`, ch(503, [753, 403, 1003]), m12, `348 + 405 = 753, and 753 − 250 = 503.`, 80),
      Q(`Which bar diagram fits 601 − b = 299?`, ["Whole 601, parts 299 and b", "Whole 299, parts 601 and b", "Whole b, parts 601 and 299", "Parts 601 and 299 only"], m12, `601 is the whole, so b = 601 − 299 = 302.`, 81),
      Q(`100 + a = 750. What is a?`, ch(650, [850, 750, 550]), m12, `750 − 100 = 650.`, 81),
      Q(`Sam and Ben drove 417 miles in May and 454 in June. Sam drove 502 miles. How many did Ben drive?`, ch(369, [871, 469, 359]), m12, `417 + 454 = 871, and 871 − 502 = 369.`, 81),
      Q(`Jaya earned $187. She bought a speaker for $129 and a case for $26. How much is left?`, ch("$32", ["$58", "$342", "$42"]), m12, `129 + 26 = 155, and 187 − 155 = 32.`, 81),
      Q(`Judy has 323 beads. Sarah has 142 more than Judy. How many beads do they have together?`, ch(788, [465, 688, 798]), m12, `Sarah: 323 + 142 = 465. Together: 323 + 465 = 788.`, 81),
      Q(`m = 456 − 236. What is m?`, difCh(456, 236), m12, `456 − 236 = 220.`, 82),
      Q(`867 = 235 + k. What is k?`, difCh(867, 235), m12, `867 − 235 = 632.`, 82),
      Q(`Saffron bakes 324 pastries in the morning and some more later. She sells 584 and has 52 left. How many did she bake later?`, ch(312, [636, 260, 208]), m12, `584 + 52 = 636 baked in all, and 636 − 324 = 312.`, 82),
      Q(`Which equation shows the first step of: "Ali has 156 stickers and gets 128 more, then gives away 95"?`, ["156 + 128 = a", "156 − 128 = a", "128 − 95 = a", "156 + 95 = a"], m12, `First find how many he has after getting more.`, 80),
      Q(`Ali has 156 stickers, gets 128 more, then gives away 95. How many does he have now?`, ch(189, [284, 379, 199]), m12, `156 + 128 = 284, and 284 − 95 = 189.`, 80),
      Q(`What is a good way to check a two-step answer?`, ["Estimate and see if it is close", "Guess", "Only check the first step", "Add all the numbers"], m12, `For Ali: 160 + 130 − 100 = 190, close to 189.`, 80),
      Q(`A shop has 450 balloons. It sells 175 on Monday and 120 on Tuesday. How many are left?`, ch(155, [295, 275, 165]), m12, `175 + 120 = 295 sold, and 450 − 295 = 155.`, 82)
    ])
  });
})();
