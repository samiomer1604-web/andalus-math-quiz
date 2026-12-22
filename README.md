# Grade 6 Math Quest

Interactive multiple-choice revision quizzes for enVision Mathematics Grade 6:
Topic 3 (Lessons 3-1 to 3-6) and Topic 5 (Lessons 5-1 to 5-10).

| Lesson | Page | PIN |
|---|---|---|
| 3-1 Understand and Represent Exponents | `/3-1/` | 6031 |
| 3-2 Find GCF and LCM | `/3-2/` | 6032 |
| 3-3 Write and Evaluate Numerical Expressions | `/3-3/` | 6033 |
| 3-4 Write Algebraic Expressions | `/3-4/` | 6034 |
| 3-5 Evaluate Algebraic Expressions | `/3-5/` | 6035 |
| 3-6 Generate Equivalent Expressions | `/3-6/` | 6036 |
| 5-1 Understand Ratios | `/5-1/` | 6051 |
| 5-2 Generate Equivalent Ratios | `/5-2/` | 6052 |
| 5-3 Compare Ratios | `/5-3/` | 6053 |
| 5-4 Represent and Graph Ratios | `/5-4/` | 6054 |
| 5-5 Understand Rates and Unit Rates | `/5-5/` | 6055 |
| 5-6 Compare Unit Rates | `/5-6/` | 6056 |
| 5-7 Solve Unit Rate Problems | `/5-7/` | 6057 |
| 5-8 Ratio Reasoning: Convert Customary Units | `/5-8/` | 6058 |
| 5-9 Ratio Reasoning: Convert Metric Units | `/5-9/` | 6059 |
| 5-10 Relate Customary and Metric Units | `/5-10/` | 6510 |

- Home page `/` has a Topic 3 / Topic 5 switch (`/?topic=5` opens Topic 5), lists the lessons and has the **Join with PIN** box (it works for every topic).
- `/qr/` shows printable QR posters (`/qr/?topic=5` for one topic) (QR codes are generated in the browser, so they always match the live address).
- Questions live in `assets/lessons.js` (Topic 3) and `assets/lessons-t5a.js`, `assets/lessons-t5b.js` (Topic 5). Each lesson page loads all three files. The **first** choice of each question is the correct one; choices are shuffled on screen.

Plain static site, no build step. Deploy on Vercel with Framework Preset **Other**.
