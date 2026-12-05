# K4: my explanation of the rule, 5 December 2026

I printed the rule file with line numbers (lines 29 to 38) and re-ran the twelve variants on 5 December 2026 (`analysis/raw/semgrep_K4_variants_PERSONAL_2026-12-05.txt`). These are my three sentences.

## What I wrote first (verbatim, 5 December, 15:52)

1. "The rule fires only when getMd5Digest() is called on DigestUtils in the same expression."
2. "Md5Crypt.java (lines 259, 275 and 312) uses a different call form rather than the matched DigestUtils.getMd5Digest() expression, so the rule does not fire."
3. "A zero from this rule does not mean that MD5 is not used or that the code is secure, because the rule only detects the specific chained-call pattern and misses alternative forms such as variable-based or unprefixed calls."

## Claude's accuracy check

Sentence 1 left out that `.digest(...)` must be called on the result (line 31 of the rule); without it the sentence would also describe V01, which gave 0. Sentence 2 was vague: `Md5Crypt.java` does call `DigestUtils.getMd5Digest()`, then stores the result in a variable and calls `.digest()` later. Sentence 3 is accurate.

## Wording I adopted (sentences 1 and 2 reworded by Claude; I read them, checked them against lines 31 to 37 of the rule and against V00, V01 and V02, and adopted them)

1. The rule fires only when `.digest(...)` is called directly on `DigestUtils.getMd5Digest()` in the same expression.
2. `Md5Crypt.java` (lines 259, 275 and 312) calls `DigestUtils.getMd5Digest()` but stores the result in a variable and calls `.digest()` on the variable later, so the chained pattern is absent and the rule does not fire.
3. A zero from this rule does not mean that MD5 is not used or that the code is secure, because the rule only detects the specific chained-call pattern and misses alternative forms such as variable-based or unprefixed calls.

K4 status: conclusions 1 and 2 are reproduced by me and explained; they stay "supported, with limits" (synthetic files, one rule). Conclusion 3 (an unreported inventory item) is still not established.
