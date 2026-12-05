## 3. Requirements, system boundaries and architecture
This chapter describes the system that the thesis studies. The "system" here is not a piece of software that I wrote. It is a measurement procedure built from existing tools, with the records that make its results checkable. The chapter says what the procedure must do, where it begins and ends, how its parts fit together, what models and algorithms it uses, and which parts exist.

## 3.1 Requirements
The requirements come from the design stage and from the feedback received. I state them in the form in which I checked them.

- **R-F1, run and capture.** Run each chosen tool on stated inputs with pinned versions and keep the raw output unedited.
- **R-F2, controls.** Include a positive control, a negative control and a control with the same code shape as the target, so that a zero can be classified.
- **R-F3, reference inventory.** Record a reference inventory in a standard format (CycloneDX 1.6, cryptographic assets) with, for each item, the operation or material, the file, the supporting lines and a reason.
- **R-F4, comparison (planned).** Compare tool findings with the inventory by a stated unit and matching rule, and report per category with the denominator.
- **R-F5, provenance.** Record for every result who produced it, with which tool version and which input hashes.
- **R-N1, no custom code.** Use existing tools and unmodified rules only. This is the project's no-custom-code constraint (NFR-6 in the Assignment 03 requirements). Helper scripts that only wrap documented commands, draw figures or time a run are not detection code and are listed in Section 5.1.
- **R-N2, repeatability.** A reader other than the author must be able to run the checks and compare the output with expected values.
- **R-N3, public inputs.** Use only public files and public rules; hold no personal data, credentials or restricted material.
- **R-N4, honest status.** Every claim carries a status, and statements that rest on an unverified source or an AI-written artefact are labelled.
- **R-N5, low cost.** Use free tools and a single laptop, so that a practitioner with one tool budget could repeat the work.

Constraints: one student, one semester, no authorised TLS endpoint, no installed SonarQube instance, and no frozen inventory at the time of the Semgrep runs. These constraints are why R-F4 is planned and not met.

## 3.2 System boundaries, interfaces and dependencies
**Inside the boundary.** The pinned inputs (a public Java file, a known-negative file, the rule files, the synthetic control and variants); the commands that run Semgrep on them; the controls; the manual passes, agreed list, candidate inventory and its validation; the raw outputs, run labels, claims register, ledgers and evidence index; and the reviews of these (my own re-runs, the fresh-agent audit and the other person's run).

**Outside the boundary.** The internals of Semgrep, its parser and its rule engine; the behaviour of the Java code, which I read and never executed; any network service; any TLS endpoint; the Sonar Cryptography Plugin and the TLS scanner; and the scoring pipeline, which is proposed.

**Interfaces.** The procedure meets the world at five points: the command line of Semgrep (input: a file and a rule file; output: a text report with a "Ran N rules on N files: N findings" line); the public GitHub repositories of the rules and of Apache Commons Codec (read-only, by commit); the CycloneDX 1.6 JSON schema (read-only); a Docker image of Ubuntu or of Semgrep for clean environments; and the research repository (read and write) that holds the record.

**Assumptions.** The pinned commits and file hashes identify the same content for every reader. Semgrep reads local files without network access when metrics and the version check are turned off. A file that is scanned and parsed returns findings if and only if the rule's shape is present (an assumption about the tool that the controls test, and not one that I can prove).

**Failure behaviour.** If a registry ruleset is unavailable, as happened on 18 October (HTTP 404), the procedure uses pinned local rule files. If a Semgrep version differs, the version is recorded with the run and the findings are compared. If a command fails, the output is kept and marked invalid (as with the first fresh-container attempt), never overwritten. If a reader cannot reach GitHub, the local copies of the files and the PDF of the thesis are the fallback; the evidence links in Appendix A need a network.

## 3.3 Architecture and workflow
Figure 6 shows the parts and how data flows between them. The procedure has six layers, drawn from left to right in the figure.

1. **Inputs.** Pinned files and rules, each identified by a commit and a SHA-256 hash.
2. **Execution.** One Semgrep command per check, run with the metrics and version check off, writing raw text output with a header that names who ran it, the tool version and the input hashes.
3. **Controls.** Checks A to G. A, C, D, E, F and G supply the evidence needed to classify a zero on the target in check B.
4. **Reading.** The three-way reading of a zero (Section 3.4), which turns a count and the control results into a classification with evidence.
5. **Inventory.** Two manual passes, an agreed list, operation-level items, a CycloneDX file and its hash. In the figure this layer feeds the (proposed) scoring step.
6. **Record and review.** Raw outputs, run labels, the claims register and ledgers, and the reviews of the work by me, by a fresh agent and by another person.

Control flow follows gates set in advance (Figure 1): the pipeline does not move to scoring until the inventory is independent and frozen. In the current state the gates for the Semgrep arm's execution and controls are passed, and the gate for the inventory is not; the figure shows the dashed (not built) part for scoring and for the Sonar and TLS arms.

[FIG arch] Figure 6. Architecture and data flow of the procedure studied. Solid boxes exist and were used; dashed boxes are proposed and have not been built or run. Drawn by Claude with `analysis/results/figures_final_source.py` (5 December 2026) from the descriptions in `docs/PROCEDURE_NOTES.md`, `docs/REPRODUCE.md` and `docs/INVENTORY_FREEZE_RECORD.md`. Evidence IDs: EV-39, EV-04, EV-23.

## 3.4 Models and algorithms
**A formal model of one rule.** Let F be a Java file and E(F) the set of call expressions in it. A rule ρ defines a predicate m_ρ on E(F), true when an expression has the rule's shape and its parts satisfy the rule's constraints. The tool reports { e in E(F) : m_ρ(e) }. For the rule `use-of-md5-digest-utils` (`docs/K4_RULE_ANALYSIS_2026-11-19.md`, lines 29 to 38 of the rule file), m(e) is true exactly when three conditions hold together:

- (c1) e is a call to a method named `digest`, with any arguments;
- (c2) the receiver of e is itself a call, with no arguments, to a method named `getMd5Digest`;
- (c3) the receiver of that inner call is the name `DigestUtils`.

The finding is reported on the name `getMd5Digest` (the rule focuses on it). A creation site c, a call to `DigestUtils.getMd5Digest()`, is reported only if there is some e with m(e) whose receiver is c. In `Md5Crypt.java`, at lines 259, 275 and 312, the creation call is assigned to a variable, and `digest()` is later called on the variable. The receiver of that `digest` call is a variable name, so c2 fails and none of the three creation sites is reported. This model predicts every outcome of the twelve variants, which is how Section 6.3 tests it: a variant changes one of the conditions (or something the rule ignores) and the model says whether a finding appears.

**The three-way reading of a zero.** For a tool T, a rule set, a target file F and the controls, the procedure is:

1. Run T on the positive control. If it does not give the known finding, classify the zero as *non-functional* and stop.
2. Run T on the negative control. Any finding is kept and logged as a false positive; it does not stop the procedure.
3. Run T on F. If any finding appears, the case is not a zero.
4. If the result is zero, run T on the same-shape control, where the target's form and the rule's form are both present. If the rule reports the rule's form and not the target's form, record a *shape gap* for that rule, and vary one feature at a time to find which conditions matter.
5. For each rule that fires on its own test file and not on F, check whether F contains anything the rule describes (for example, a count of `getInstance` calls for a rule about `getInstance`). If not, record *no target* for that rule.
6. If a frozen inventory exists, list the items that have no finding on any of their lines as *unreported items*. Without a frozen inventory this step is not done, and the third reading is not established.

The output is, per rule and file, one of: non-functional, no target, shape gap, or unreported item, each with the evidence IDs of the runs behind it. The procedure has no step that estimates how often a shape occurs in real code, and it does not.

**The planned scoring model (proposed, not run).** Let I be a frozen inventory of n items, each with a set of supporting lines L(i) in a file and a category. For tool k, let G_k be its findings, each with a file and a line. Define a finding to *match* item i if it is in the same file and its line is in L(i). An item is *observed* if at least one finding matches it.

- Recall for tool k is the number of observed items divided by n.
- Precision for tool k is the number of findings that match some item divided by the total number of findings; an unmatched finding is adjudicated by an analyst, with the reason recorded, as either a true cryptographic operation missing from the inventory (a candidate inventory error) or a false positive.
- Each measure is reported per category, with its numerator and denominator, and with the unit stated. Because the numerator is an item count and the precision is a finding count, I do not combine them into one F1 value without saying which unit it uses.
- Effort is the analyst time by phase (setup, scanning, review, reconciliation), logged as it happens.

The reporting plan follows from the arithmetic of small counts. With a binomial exact (Clopper–Pearson) 95% interval, an observed count of 3 out of 10 items has an interval from 0.07 to 0.65, and 15 out of 50 has an interval from 0.18 to 0.45. Even a tool that reported none of the three creation sites in `Md5Crypt.java` would leave the true reporting rate anywhere from 0 to 0.71 (interval for 0 out of 3). Hypothetical counts like these are not results; they show that a single file cannot support a comparison and that a planned sample must be reported with intervals, which will be wide.

**Cost of the procedure.** The number of Semgrep runs for a check set is the sum over checks of inputs times rules times repeats, and every run so far finished in under two seconds (Section 5.3). I did not analyse Semgrep's own time or space complexity and make no claim about it. The cost that matters is human: building and reviewing the inventory (Section 6.7).

## 3.5 What exists and what does not
The report distinguishes five states, as the assignment asks.

- **Implemented and tested.** The Semgrep procedure (checks A to G), the pinned environment, the reproduction steps, the synthetic control and the twelve variants with their expected outcomes, the candidate inventory v2 with its schema validation, the claims register, ledgers, evidence index and figure scripts.
- **Partially implemented.** The reference inventory: items, evidence and hash exist, but independence and the freeze do not. The independent review: one run by one person with a helper script and one source-pass list whose line numbers do not match.
- **Simulated or mocked.** None. All runs are of real tools on real public files. The control and variants are synthetic by design and labelled so.
- **Conceptual or proposed.** The scoring model, the matching rule, the effort log and the reporting plan of Section 3.4.
- **Future extensions.** The Sonar Cryptography Plugin arm, the TLS scanner arm, a sample of 15 to 25 files, other languages, and runtime or binary discovery (Chapter 11).
