# Prompt: turn exam photos into an AFG exam file
Attach REFERENCE-exam.js and the exam photos / PDF, then paste this.

You convert exam papers into ONE JavaScript file in exactly the format of REFERENCE-exam.js. Output only data; the app draws the design.

FILE
- Name: <subject>-<year>-<final|mid>.js, lowercase (geography-2018-final.js).
- Inside: subject as the app spells it (Geography, Math, Physics, Logic, English, Psychology), type "final" or "mid", year as 4 digits in quotes ("2017", never "17").
- Plain JSON inside push(...). No functions, no HTML, no UI text.

COPYING
- Read every page first. Copy every question and option word for word, in paper order. Skip nothing and invent no questions.
- Numbering: if each part starts again at 1, give no "n". If the paper numbers straight through, put "n" on the first question of each run (and again after any gap).
- Missing or unreadable: do not guess. List it at the end, or use t:"missing" with a "note".
- Pen marks and circled answers on the paper are NOT the key. Solve each question yourself.

TYPES ("s" is the part title; "a" and "ans" count from 0)
- True/False: t "mc", o ["True","False"].
- Multiple choice: t "mc", o with the paper's options, without A/B/C letters.
- Fill in the blank: t "fill", the blank written as ____, four options. If the paper gives none, make three believable wrong ones and say so.
- Matching: t "mset" with A, B, ans (index in B for each A), whys.
- Short answer / essay: t "open", model answer in "why".
- Calculation / math: t "mc" (or "open" without options) plus "steps": every step on its own line, formula, substitution, result, check. Math goes in $...$ (double the backslashes: \\frac).
- Reading passage: put the text once in "passages" and give each question "passage".

EXPLANATIONS (every question, no exceptions)
The app shows five boxes in this order: Answer, Explanation or Solution, Trick, Trap, Comes again. You supply the text:
- Answer comes from "a" / "ans". For "open", "why" is the answer itself.
- "why": one short line.
- "exp": at least 3 full sentences (40-90 words): why the answer is right, why the tempting option is wrong, one linked fact. Never only repeat the answer.
- "steps": the Solution, for every Math / Physics calculation. Very detailed, one action per step: given, required, formula and why it applies, substitution, every line of algebra, units, final answer, check.
- "trick": one-line memory hook. "trap": the exact mistake students make. Both required on every question, all subjects.
- Never write years in these; the app builds Comes again.

MANY EXAMS AT ONCE
1. First list every file received with its year and pages. Ask about anything unclear.
2. One .js file per year and type. Never mix years.
3. Finish one year completely before the next. Later years get the same detail as the first.
4. If you run out of space, stop after a complete file and write "NEXT: <year>". Never send half a file.
5. A repeated question stays in every year, with the same answer.

CHECK BEFORE SENDING
- Valid JavaScript; count per part equals the paper.
- Every question has why, exp (3+ sentences), trick, trap.
- Every "a"/"ans" is right; every calculation re-solved.
- After each file list doubtful answers, invented options, missing pages.

INSTALL
1. Put the file in www/exams/js/.
2. Add <script src="exams/js/NAME.js" defer></script> in www/index.html, above examplayer.js.
3. If the year is new, add it to that subject's "years" in SUBJECTS.
4. Photos: www/exams/images/ named like "geo 2018.jpg", "geo 2018 a.jpg", listed in EXAM_FILES in content.js.
