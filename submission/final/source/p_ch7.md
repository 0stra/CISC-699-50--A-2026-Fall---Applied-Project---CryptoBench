## 7. Discussion

## 7.1 What the findings say about the research question
@copy c2 5.1 What the findings say about the research question

## 7.2 Interpreting the zero: alternatives I weighed
I considered six explanations for the zero on `Md5Crypt.java`.

- **The rules are broken.** Not supported. Each fires on a known case (checks A, D and F).
- **The file was not analysed.** Not supported. The scan summary reports the file scanned and the earlier pilot recorded it as parsed.
- **Version or ruleset drift.** Not supported for checks A to E, which agree across the Semgrep versions used with pinned rule files. Check F agrees across two.
- **My reading of the rule is wrong.** Much less likely now. The rule text was read and its conditions written down by Claude, twelve controlled variants all behaved as predicted in Claude's run, and I have read the rule file, re-run all twelve with the same outcomes and stated the conditions myself (EV-53 to EV-55). The condition is not "chained or not": it needs the receiver name `DigestUtils`, the method `getMd5Digest` and a `.digest(...)` chained on that call. This explanation stays open only in the sense that every reading of a rule can be wrong; the variants and the formal model of Section 3.4 agree.
- **The inventory is wrong about the file.** Partly open. The lines show `DigestUtils.getMd5Digest()` assigned to variables, which creates an MD5 digest by the method's name and my reading of the file. I did not execute the file. I have reviewed the items that list the three creations against the source, but the inventory as a whole is not frozen.
- **It is a true zero by the rule's own design.** Yes, for what each rule describes. Against a reference inventory that records MD5 use in any form it is still a miss. Which of the two readings matters depends on the denominator, which is a design decision (Section 2.7).

What survives is narrow. For one rule and one call, a miss on the variable form is observed and repeatable by two people. For three other rules, no matching call is in the file. Neither says anything about how often such forms occur in real code, and neither generalises to Semgrep as a whole. The three conclusions of Section 6.3 differ in strength: the first two are supported by controls and tests, and the third depends on an inventory that is not frozen.

## 7.3 Relation to the literature
@copy c2 5.3 Relation to the literature

## 7.4 The contribution, bounded
The contribution is a method and a record, and it is small. First, a three-way reading of a zero, with the controls that separate the readings and the rule that a control must match the shape of what it vouches for. Second, a worked example of that reading on one file, with two causes for one zero, and a formal model of the rule that predicted twelve outcomes in advance. Third, the observation that an inventory's unit of entry decides what it contains, with a measured disagreement between two of my own passes (kappa 0.64). Fourth, a claim-to-record structure, with a status and a stated limit for each claim, that a reviewer can follow from a claim to a raw output in a few steps. I do not claim a tool comparison, a measure of any tool's quality, or a result about post-quantum readiness. Those belong to the design target and are not answered.

The thesis is framed as a feasibility study, on the direction of the Assignment 11 and 12 feedback. It does not claim to have answered its comparative design target, and nothing in it is evidence about the performance of Semgrep, the Sonar Cryptography Plugin or a TLS scanner. Dr. Shaalan has called the approach reasonable and suggested the title; he has not approved the thesis, and nothing here says he has.

## 7.5 Implications for practice
@copy c2 5.6 Implications for practice

## 7.6 Answering the research questions
- **RQ1, reliability.** Yes, for one file and four rules. The procedure runs from public inputs, and its readings repeated in several environments, on four Semgrep versions, and in runs by me, by Claude and by one other person (33 of 33 comparisons). The limits are that it is one file, the other person used a helper script, and his statements are unverified.
- **RQ2, reading a zero.** A zero on `Md5Crypt.java` has two different causes for different rules: for `use-of-md5-digest-utils` a shape the rule does not match (4 of 4 irrelevant changes still matched, 0 of 7 required changes matched), and for the other three rules no matching call. A third reading, an item that the inventory lists and no rule reports, is not established. The controls that separate the readings are a positive control, a negative control and a control of the same shape as the target.
- **RQ3, the reference inventory.** It takes a decision on the unit before anything else, independent readers, a record of each item's evidence, schema validation, a hash, and a decision on scope at the edges (here, wrapper-level operations). Two passes of mine agreed with kappa 0.64, and the other person's list differed from the candidate in scope, not in the main operations. A ten-item candidate exists and is not frozen.
- **The main question.** Not answered. It is the design target, and Chapter 11 says what answering it would need.

## 7.7 What I would do differently
Three things, in the order I would act on them. First, I would decide the unit of the inventory in the first month and have a second person build their list before any tool ran: I found out in the fourth month that the operation and the line were different units and that the choice changed the answer key. Second, I would write the expected outcome of every control before the first run and keep the commit; this was done late for the variants and it is the part of the procedure that I trust most. Third, I would log my own manual time from the first day, because the one question the design asks about cost, effort, has no figure of mine behind it.

I would also pick the smaller question earlier. The three-method comparison was the right design target, but each method needs an installed tool, a clear input and an inventory that all of them can be scored against. The Semgrep arm alone produced enough open questions, an unexpected zero, a missing ruleset and an inventory that disagreed with itself, to fill a semester. Treating the project as a feasibility study from the start would have matched the plan to the time.
