## 6. Findings and quantitative analysis
This chapter reports what the records show, in the order of the research questions, and ends with a plain sort of what is supported and what is provisional, and a quantitative analysis. Every number is from a raw record in `analysis/raw/` or from the files in `data/reference_inventory/`, or is computed from them and says so. Each is tied to a claim in the register by its number (K1 to K9). Three runs were made after the audited release: my fresh-container re-run of checks A to F (P8, 14 November), Claude's run of the twelve variants (R4, 19 November) and my own re-run of the twelve variants (P9, 5 December). Each is named where it is used.

## 6.1 The procedure runs and repeats (K1, K3, K5, K6)
@copy c2 4.1 The procedure runs and repeats (K1, K3, K5, K6)

## 6.2 The planned ruleset did not exist (K2)
@copy c2 4.2 The planned ruleset did not exist (K2)

## 6.3 The zero on Md5Crypt.java and its causes (K4, K8, K9)
@copy c2 4.3 The zero on Md5Crypt.java and its two causes (K4, K8, K9)

## 6.4 Building the reference inventory is a measurement problem of its own
@copy c2 4.4 Building the reference inventory is a measurement problem of its own
**Candidate v2 after my review.** My review of 5 December changed five of the ten items (Section 4.3) and the candidate grew from 53 to 58 supporting lines: one line dropped (283), six added (133, 168, 247, 248, 249 and 250) and one moved (258, from salt validation to the bytes item). The number of items did not change. Per item, v2 has 8 lines in CB-INV-01, 5 in 02, 11 in 03, 4 in 04, 5 in 05, 1 in 06, 9 in 07, 3 in 08, 6 in 09 and 6 in 10. The three items that are the creation of an MD5 digest (01 to 03, 24 lines) hold 41% of the lines, and the three creation lines themselves (259, 275 and 312) are 5% of the 58. Both figures show again that a call-pattern rule sees a small part of what an operation-level inventory lists.

**Comparison with the independent list.** The other person's list has 22 operations (EV-49). By the draft comparison (EV-51), 13 of the 22 matched an item of candidate v1, 2 matched in part, and 7 appeared only in his list: four salt-generation call sites at the public wrapper methods, two prefix additions and one hand-over of the password and salt. After my decisions, the four salt call sites are in candidate v2 (lines 81, 98, 168 and 188 of CB-INV-05), which makes 17 of 22 matched, 2 partly matched, and 3 excluded by my scope decision (the two prefix additions and the hand-over). The candidate has one item with no counterpart in his list, the scheme and its parameters (CB-INV-04). These counts are by operation, because his line numbers do not match the pinned file, and they come from a comparison drafted by Claude and reviewed in my decisions record (EV-56).

## 6.5 Failures and corrections that changed the method
@copy c2 4.5 Failures and corrections that changed the method
Two things from the final stage belong here. My first attempt to re-run the variants on 5 December produced no Semgrep output because Semgrep was not installed on my Mac (installing it with the system Python failed), and an earlier instruction I was given had comments that broke the shell commands; I did not count that attempt, and ran the variants again in Docker (Section 6.3). The DOI that I first supplied for the 2022 Ami et al. paper was the IEEE Xplore document number and not the DOI; Claude found the mismatch when checking, and the reference now uses the DOI found at the publisher and the authors' own listing (EV-60).

## 6.6 What is supported and what is provisional
Figure 5 maps each claim to the runs that support it, and who made those runs, with its status on 19 November 2026. The status of K4 changed on 5 December, as described below.

[FIG claims] Figure 5. Claims K1 to K9 mapped to the runs behind them, with status on 19 November 2026 (K4 has since moved, as the text says). Blue dots are runs made by Claude (R, AI) or typed by Claude Code (P1); amber dots are runs I made myself. Source: `analysis/results/claims_register_2026-11-19.md` (version 4 and its 5 December update). Drawn by Claude with `analysis/results/figures_a12_source.py`. Evidence IDs: EV-08, EV-37.

**Supported observations, each with its limit:** K1, K3, K5, K6, K7, K8 and K9 (K9: one run on the MacBook, repeated once in a fresh container by me, and once by the other person). **K4, conclusions 1 and 2:** the scanner ran, and for `use-of-md5-digest-utils` the zero is explained by the shape of the call. I have read the rule file, re-run the twelve variants and obtained all twelve expected outcomes, and explained the rule in my own words (EV-53 to EV-55). These hold for these files, these four rules, these Semgrep versions and these synthetic variants. Each rests on a raw record in the repository, and none is a general claim.

**Provisional:** K2 (seen once); K4, conclusion 3 (the inventory contains an unreported item), which depends on an inventory that is not frozen; every inventory entry, every line list, and any comparison between lists; and all citations marked † or ‡.

**Not done:** any recall, precision or effort figure; any result for the Sonar Cryptography Plugin or the TLS scanner; a sample of 15 to 25 assets; scoring; and my own reading of the cited papers in a form the record can show. No claim in this thesis depends on any of these.

## 6.7 Quantitative analysis
This section gathers the numbers that the findings rest on, says what each means, and says what it cannot mean. The unit and the denominator are stated each time.

**Runs and checks.** Checks A to F each have a recorded expected value. Check A gave 1 finding (line 15 of the rule authors' test file); B gave 0 on `Md5Crypt.java`; C gave 0 on the 425-line negative file; D gave 1 on the same-shape control (line 6, none on lines 10 to 12); E gave 0 on two further files; and F gave 3, 3 and 1 findings on the other three rules' own test files and 0 on `Md5Crypt.java`. These counts were the same on four Semgrep versions (1.99.0, 1.181.0, 1.185.0 and 1.186.0; check F on two of them) and in runs by three people. The other person's run compared 33 values with the expected ones and 33 matched; it was one run with a helper script. The counts show repeatability of execution. They are not rates: each is a count on one file.

**Twelve variants.** All twelve outcomes matched the prediction, in Claude's run and in mine: 12 of 12 twice. Five of the twelve produced a finding (the baseline and four variants) and seven did not. The more informative split is by what each variant changed. The rule needs three things together: a `digest(...)` call, chained on a `getMd5Digest()` call, whose receiver is the name `DigestUtils`. Four variants changed only something that the rule ignores (the number of arguments, the line layout, parentheses around the creation call, and whether the result is assigned), and all four still matched (4 of 4). Seven variants changed a feature the rule requires (stored in a variable, no `DigestUtils.` prefix, a package-qualified receiver, another algorithm method, a chained `update` in place of `digest`, and the two one-call helpers `md5` and `md5Hex`), and none matched (0 of 7). Two of the twelve outcomes (V03 and V08) had been predicted with uncertainty and both agreed with the prediction. The split, 4 of 4 against 0 of 7, is what the formal model of Section 3.4 predicts. It is a result about one rule and twelve shapes, and not a rate for real code.

**Creation sites.** `Md5Crypt.java` has three creation sites of an MD5 digest (lines 259, 275 and 312). None was reported by any of the four rules: 0 of 3. This is not a recall figure, because the inventory is not frozen and three sites are too few. For illustration, an exact 95% interval for 0 out of 3 runs from 0 to 0.71, and for 3 out of 10 from 0.07 to 0.65.

**Agreement between my two passes.** Computed by Claude from the two line lists over the 361 lines (EV-63): pass 1 marked 60 lines, pass 2 marked 73; both marked 47, only pass 1 marked 13, only pass 2 marked 26, and neither marked 275. Observed agreement is 0.892. Because 275 of 361 lines are unmarked by both, much of that is agreement on lines that nobody marks; the agreement expected by chance from the two marking rates is 0.699, and Cohen's kappa is 0.641. Only 47 of the 86 lines marked by either pass (a Jaccard overlap of 0.547) were marked by both. Kappa near 0.64 is moderate agreement, and it means that a reasonable reader, following their own sense of what to mark, produces a different list from a second pass of the same reader. It is agreement between two passes by one person, one after the other, and says nothing about correctness. Dropping the four brace-only lines that both listed leaves 43 common lines, as Section 6.4 says.

**Inventory sizes.** The provisional list had 9 entries (11 line numbers); my agreed list had 53 lines; candidate v1 had 10 items over 53 lines; candidate v2 has 10 items over 58 lines. Of the 11 line numbers in the provisional list, 10 are in my agreed list. The independent list has 22 operations. The three items for creating an MD5 digest hold 24 of the 58 lines of v2 (41%).

Figure 7 shows the pass agreement and the lines per item of the two candidates.

[FIG inv] Figure 7. Left: agreement between my two manual passes over the 361 lines of `Md5Crypt.java` (computed by Claude from `p1_lines.txt` and `p2_lines.txt`; EV-63). Right: supporting lines per inventory item in candidate v1 (53 lines) and candidate v2 (58 lines); items CB-INV-01 to 03 are the three MD5 digest creations. Sources: `data/reference_inventory/own_pass/`, EV-21, EV-57. Drawn by Claude with `analysis/results/figures_final_source.py` (5 December 2026). Evidence IDs: EV-63, EV-21, EV-57.

**Resources.** The four-rule scan of the file took a median of 1.73 seconds in ten runs (range 1.69 to 1.90; standard deviation 0.06) with a largest resident set of 113 MB (Section 5.3). The time cost of the manual work was reported once, 35 minutes by the other person's stated times. I did not log my own manual time, so there is no effort comparison.

**What the numbers do not show.** They do not show how often a shape such as the variable form occurs in real code, how any tool performs on any other file, or any rate, so none of them is a recall, a precision or an effort figure for a tool.
