## 11. Conclusions and future directions

## 11.1 Summary
The design target of CryptoBench asks what share of an independently built inventory each existing discovery method observes, and at what false-positive and effort cost. The work reported here does not answer it. It is a feasibility study of the static part of the design: it tested whether a procedure built from existing tools can be run, repeated and interpreted, and what it takes to build the answer key.

The Semgrep procedure runs from public inputs and repeats across several environments and four Semgrep versions, run by me, by Claude and once by one other person with a helper script (33 of 33 comparisons). Four official rules returned zero on a file that creates MD5 digests at three places. A same-shape control, a per-rule check and twelve one-feature variants show two different causes: for one rule, a call shape that the rule does not match (the four variants that changed only features the rule ignores still matched, the seven that changed a required feature did not, and my own re-run reproduced all twelve expected outcomes), and for the other three rules, no matching call. A third reading of the zero, an item that the inventory lists and no rule reports, is not established.

The reference inventory proved to be the weakest part of the instrument. Two of my passes over a 361-line file agreed on 47 lines and disagreed on 39 (kappa 0.64). After deciding that the operation is the unit, I reviewed the ten items against the source and applied my changes in a candidate of ten items and 58 supporting lines, valid against CycloneDX 1.6 and hashed. I decided that wrapper-level prefix operations and the hand-over are out of scope and recorded this as a difference from the other person's list. I kept the candidate provisional.

## 11.2 Contribution
The contribution is the bounded method and record set out in Section 7.4: a three-way reading of a zero with controls that match the shape of the code; a formal model of a rule that predicted twelve outcomes before they were run; the finding that the unit of counting decides what an inventory contains; and a trail from every claim to its raw record with a status and a limit. It prepares the evidence base for the benchmark and does not imply that the benchmark is done.

## 11.3 Answers to the research questions
RQ1 is answered for one file and four rules (the procedure runs and repeats). RQ2 is answered for four rules and one file, with the third reading left open. RQ3 is answered in part: the requirements of a reference inventory are stated and a candidate exists, but it is not frozen or independent. The design target is not answered. Section 7.6 gives the evidence for each.

## 11.4 Future directions
Each step below needs the one before it, and the order is the order I would run them in.

1. **Freeze the inventory.** Obtain Dr. Shaalan's view on the unit and the scope; have a second person who has not seen the candidate or Claude's grouping make a source pass with the same instructions, and compare it item by item with line numbers that match the pinned file; resolve differences with a recorded reason; validate again, hash, and write the freeze record. Until then no score is meaningful.
2. **Fix the scoring procedure and test it on a synthetic case.** Implement the matching rule and the adjudication of unmatched findings by hand on a case with a known answer, so that the scoring procedure is itself validated before it is used. Do not report recall or precision until then.
3. **Complete the Semgrep arm on a sample.** Choose 15 to 25 public files by a rule written in advance (for example, a stratified sample of files in a stated repository by the cryptographic categories they contain), build the inventory for each by the frozen procedure, run the four rules (and rules for other categories if needed), and report per category with counts, denominators and exact intervals. Size the sample so that the intervals are narrow enough to say something; at about 50 items in a category, an observed 15 gives an interval of 0.18 to 0.45, which is still wide.
4. **Add the Sonar Cryptography Plugin.** Install SonarQube and the plugin, check the plugin's version against SonarQube's, run its known positive, and compare its CBOM output with the inventory. Fallback Rule 1 stays in force until the known positive passes.
5. **Add the TLS scanner.** Only against a service I own or one with written authorisation, which is recorded without private detail. Because a TLS scanner sees negotiated parameters and not source, its denominator is a different set, and the comparison needs a joint inventory design.
6. **Measure effort.** Log analyst time by phase from the start, and report it beside the counts.
7. **Extend and replicate.** Other languages and rule families, a replication of the procedure by someone who follows the written steps by hand, and a comparison with mutation-based evaluation of the kind MASC uses.

## 11.5 Closing reflection
The closeout reflection that the assignment asks for is a separate document in the package (`docs/CLOSEOUT_REFLECTION_DRAFT.md`, EV-68). It covers what I learned, what did not work, what the AI assistant did and did not do, and what I would change. In short: the most useful thing the project taught me is that a scanner's silence has to be read with controls before it is trusted, and the least finished thing is the answer key. The thesis states a smaller claim than the one it set out to make, and I prefer that to a larger claim that the records would not support.

## 11.6 Outstanding work at submission
- **Inventory.** Freeze after a further independent pass and the supervisor's view; until then the candidate and every inventory-based result are provisional.
- **Papers.** Show my own reading in the record: one sentence for each key paper in my own words and a check of the four numbers this thesis uses (Amann et al., Ami et al., Moffie et al., Näther and Hirsch), the 2022 Ami et al. page range, and the 2026 volume, article number and DOI.
- **Gaurav Sharma's open points.** His initials, his notes on where he hesitated and the order in which he did the two parts; his statements remain his own.
- **Presentation.** A repeat of the timed rehearsal with the shortened slide, an online and an offline test of an evidence link, and a repeat of the access test on the final files.
- **Supervisor.** Confirmation of the unit, the framing and the inventory, which nothing in the record claims.
