# Question notes for the research presentation

Written by Claude on 28 November 2026 for Nitin to practise aloud. Each answer is short, plain and points to where the evidence is. Section numbers refer to the Assignment 12 thesis; EV numbers refer to its Appendix A. Anything marked “not yet mine” is something I have not checked myself.

## The question

- **What is your question?** The design target was to compare three discovery methods, Semgrep, the Sonar Cryptography Plugin and a TLS scanner, on coverage, false positives and effort against an independent inventory. Only the Semgrep arm ran, so the thesis is a feasibility study of that arm and of the procedure. The supervisor’s feedback suggests reframing the question around the reliability of the procedure, the meaning of zero findings and the difficulty of a reference inventory. (§1.2, response log H6)
- **Why a feasibility study and not a benchmark?** A benchmark needs a frozen, independent answer key and at least two comparable tools. I have neither, so a score would not mean anything. A feasibility study asks whether the procedure can work at all. (§1.2, §2.5, §7.1; EV-39)

## Literature and gap

- **What is the gap?** No comparison of free, off-the-shelf methods from different layers against one independently built answer key. The papers I cite show that static inventory building is feasible, with their own benchmarks, and show that a score depends on the counting unit. (§2.3, §2.4; EV-29, EV-30). Not yet mine: my notes from reading the papers are not in the record, and Ami et al. is unresolved.

## Method choice

- **Why Semgrep, one file, these four rules?** They are free, run without custom code, and the file contains known MD5 use, so a miss can be examined. It is one file chosen for convenience, which is a stated limit. (§3.1 to §3.5; EV-04, EV-40)
- **Why controls and variants?** A zero is ambiguous. Positive, negative and same-shape controls, plus twelve one-feature variants, separate “the scanner ran” from “this pattern did not match”. (§4.3; EV-17, EV-19, EV-20)

## Evidence sufficiency

- **How strong is the evidence?** It supports three narrow claims: the procedure runs and repeats; four rules return zero on the file; and for one rule the cause is the call shape. It does not support recall, precision or any comparison. (§4.1, §4.6; EV-08, EV-37)
- **Who checked it?** I ran it on a laptop and in a fresh container; Claude ran it in a container; another person (Gaurav Sharma) ran checks A to F with a helper script and all 33 comparisons matched. His statements about no AI and no help are relayed and unverified. Claude wrote and ran the twelve variants, and I have not yet re-run them. (§3.6; EV-15, EV-17, EV-48, EV-50)
- **Is K4 established?** No. It is provisional until I read the rule and re-run the variants. (EV-18; `docs/K4_VARIANTS_RERUN_STEPS.md`)

## Contribution

- **What do you contribute?** A bounded method: a three-way reading of a zero, controls that match the shape of the code, the observation that the unit of an inventory entry decides its contents, and a trail from each claim to its raw record. No claim about tool quality. (§5.4, §7.2)

## Strongest limitation

- **What is the strongest limit?** The reference inventory is a candidate and not independent or frozen. Everything that would measure a tool depends on it. The grouping into ten items was written by Claude, the independent list has different scope and unmatched line numbers, and I have not recorded my decisions. (§3.3, §4.4, §6; EV-21, EV-23, EV-49, EV-51)

## Defence themes from the feedback

- **Why does a zero not mean there is no cryptography?** The rule matches one syntactic shape. Md5Crypt.java creates MD5 digests at lines 259, 275 and 312 in a variable form that the rule does not match; the twelve variants confirm the form decides the outcome. (§4.3, Figure 4)
- **Why must the inventory be independent?** If the answer key and the tool share the same assumptions, agreement proves nothing; two of my own passes disagreed on 39 lines, which shows how much depends on who builds the key. (§3.3, §4.4)
- **Why the operation as the unit?** It is comparable with asset-level tools such as the Sonar plugin and with CycloneDX, while lines remain supporting evidence. My supervisor has not confirmed the choice. (§3.3; EV-23)
- **What would you do next?** Freeze the inventory after review, then scored runs on a sample of 15 to 25 files, only with my supervisor’s agreement. (§7.3)

## Rule for answering

If I do not know, I say what the record shows and what I still have to check, and I do not guess.
