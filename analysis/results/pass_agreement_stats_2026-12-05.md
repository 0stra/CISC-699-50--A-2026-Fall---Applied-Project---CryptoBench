# Agreement between my two manual passes, computed 5 December 2026

Computed by Claude (AI assistant) from `data/reference_inventory/own_pass/p1_lines.txt` and `p2_lines.txt`, the line lists of my pass 1 (31 October) and pass 2 (4 November), over the 361 lines of `Md5Crypt.java`. Each line is treated as one unit that a pass marks or does not mark. This is an agreement figure between two of my own passes, not a measure of correctness, and not recall or precision.

- Pass 1 marked 60 lines; pass 2 marked 73 lines.
- Marked by both: 47. Only pass 1: 13. Only pass 2: 26. Marked by neither: 275. Disagreements: 39 (13 + 26).
- Observed agreement: (47 + 275) / 361 = 0.892.
- Chance agreement from the two marking rates: (60/361)(73/361) + (301/361)(288/361) = 0.699.
- Cohen's kappa: (0.892 - 0.699) / (1 - 0.699) = 0.641.
- Jaccard overlap of the two marked sets: 47 / (47 + 13 + 26) = 0.547.

Reading: raw agreement looks high (0.892) because 275 of 361 lines are unmarked by both. Kappa, which removes the agreement expected by chance, is 0.641, and only about 55% of the lines marked by either pass were marked by both. The earlier text says 43 lines were common after dropping four brace-only lines that both passes had listed; the 47 here includes those four.

Limits: the two passes were by the same person, the second after the first, so they are not independent; treating every line as a unit favours agreement on unmarked lines; kappa depends on the marking rates.
