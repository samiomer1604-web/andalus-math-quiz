# Grade 6 Math Quest

Interactive multiple-choice revision quizzes for enVision Mathematics Grade 6.

## Topic 3 (Lessons 3-1 to 3-6)

| Lesson | Page | PIN |
|---|---|---|
| 3-1 Understand and Represent Exponents | `/3-1/` | 6031 |
| 3-2 Find GCF and LCM | `/3-2/` | 6032 |
| 3-3 Write and Evaluate Numerical Expressions | `/3-3/` | 6033 |
| 3-4 Write Algebraic Expressions | `/3-4/` | 6034 |
| 3-5 Evaluate Algebraic Expressions | `/3-5/` | 6035 |
| 3-6 Generate Equivalent Expressions | `/3-6/` | 6036 |

## Term 1 Final Exam 2026-2027 revision (`/final/`)

| Lesson | Page | PIN |
|---|---|---|
| 1-3 Multiply Fractions | `/final/1-3/` | 7013 |
| 1-5 Divide Fractions by Fractions | `/final/1-5/` | 7015 |
| 2-5 Find Distances on the Coordinate Plane | `/final/2-5/` | 7025 |
| 2-6 Represent Polygons on the Coordinate Plane | `/final/2-6/` | 7026 |
| 3-2 Find GCF and LCM | `/final/3-2/` | 7032 |
| 3-5 Evaluate Algebraic Expressions | `/final/3-5/` | 7035 |
| 3-7 Simplify Algebraic Expressions | `/final/3-7/` | 7037 |
| 4-1 Understand Equations and Solutions | `/final/4-1/` | 7041 |
| 4-4 Write and Solve Multiplication and Division Equations | `/final/4-4/` | 7044 |
| 4-6 Understand and Write Inequalities | `/final/4-6/` | 7046 |
| 4-7 Solve Inequalities | `/final/4-7/` | 7047 |

The final-exam questions are new (not copies of the Topic 3 quizzes), and every question has a mini-lesson hint.

## How it works

- Home page `/` lists the Topic 3 lessons, links to the Term 1 Final section, and has the **Join with PIN** box (it accepts every PIN above).
- `/final/` is the Term 1 Final home page with its own PIN box. `/final/qr/` prints its QR posters.
- `/qr/` shows printable QR posters for Topic 3 (QR codes are generated in the browser, so they always match the live address).
- Topic 3 questions live in `assets/lessons.js`; Term 1 Final questions live in `assets/final-lessons.js`. The **first** choice of each question is the correct one; choices are shuffled on screen.

Plain static site, no build step. Deploy on Vercel with Framework Preset **Other**.
