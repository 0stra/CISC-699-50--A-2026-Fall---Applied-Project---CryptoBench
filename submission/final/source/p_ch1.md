## 1. Introduction

## 1.1 The problem
@copy c1 1.1 The problem

## 1.2 Research questions
The project began as a comparison. The design from Assignment 04 asks: *on a small pilot of Java assets and authorised TLS endpoints, what share of an independently built reference inventory does each existing discovery method observe, and at what false-positive and analyst-effort cost?* It runs three existing methods, Semgrep rules, the Sonar Cryptography Plugin inside SonarQube and a TLS scanner, against the same material and scores each against a reference inventory built by hand in CycloneDX (CBOM) form and frozen before any tool ran, with no custom code and no custom rule. I call this the **design target**.

I cannot complete the design target for this thesis. The Sonar plugin is not installed, no TLS endpoint is authorised, and the reference inventory is not frozen. Dr. Shaalan's feedback on the Assignment 11 and 12 packages calls the feasibility-study approach reasonable given the experimental evidence, and suggests that the question, title, objectives and conclusion should describe what was actually studied: the reliability of a cryptographic discovery procedure, the interpretation of zero findings, and the difficulty of constructing a reliable reference inventory. I follow that direction and use the title he suggested. I treat his feedback as direction and not as an approval of this thesis or of any result in it.

The question of this thesis is therefore: **can a procedure for static cryptographic discovery, built from existing tools with no custom code, be run and repeated from public inputs, and what does it take to read its output and to build the reference inventory that its output would be scored against?** Three research questions follow.

- **RQ1, reliability of the procedure.** Can the documented Semgrep procedure be run from public inputs in a recorded environment, and does it give the same readings when repeated by different people, on different machines and with different tool versions? Answered for one file and four rules (Sections 6.1 and 6.7).
- **RQ2, interpreting a zero.** When a static discovery tool reports nothing on code that is known to create MD5 digests, what can that mean, and which controls separate the meanings? Answered for four rules and one file, with twelve one-feature variants of one rule (Sections 6.3 and 7.2).
- **RQ3, the reference inventory.** What does it take to build a reference inventory that a discovery tool could later be scored against: what unit, what independence, what validation? Answered in part. The pilot shows how hard it is and what the instrument needs; the unit is decided and a ten-item candidate exists, but it is not frozen or independent (Sections 4.3 and 6.4).

The design target is kept as the direction of future work (Chapter 11). Its coverage, false-positive and effort questions are not answered here and are not estimable from the pilot. No scored result exists.

## 1.3 Objectives
The objectives that the work was organised around, and where each is met or left open, are these.

- **O1. Specify and run the Semgrep procedure.** Pin the inputs by commit and hash, run four official rules without modification, and keep unedited raw output (Sections 4.4 and 5.1). Met.
- **O2. Test repeatability.** Repeat the checks on more than one machine, tool version and person (Sections 6.1 and 6.7). Met for one file; the other-person run used a helper script.
- **O3. Define and test a reading of zero findings.** Separate "the scanner ran", "one pattern did not match" and "an inventory item is unreported", with controls and variants (Sections 3.4, 4.5 and 6.3). Met for the first two readings; the third is not established.
- **O4. Decide the unit and build a candidate reference inventory.** Fix the unit, record each item with evidence, validate against the schema, hash, and state what freezing needs (Sections 4.3 and 6.4). Met for the candidate; freezing is open.
- **O5. Keep every claim traceable.** Tie each claim to its raw record, with a status and a stated limit (Sections 4.6 and 6.6). Met.
- **O6. Prepare the scored study.** Define the scoring model, the matching rule and the reporting plan so that a later study can be run without changing the method (Sections 3.4 and 5.4). Designed, not run.

## 1.4 Contribution and scope
@copy c1 1.3 Contribution and scope

## 1.5 Labels used in this thesis
This is a complete thesis in the sense that every chapter has content and every statement is tied to a record or a source. Its empirical part is a feasibility study, and Eldridge et al. (2016) recommend labelling such a study plainly as a pilot or feasibility study, which I do. Three words carry the status of what follows.

- **Supported observation.** Something a raw record in the repository shows, that I have reproduced at least once myself, with its limit written beside it. It is supported for these inputs and no others. It is not a general claim and it is not confirmed by my supervisor.
- **Provisional.** Something that rests on an interpretation, a single source, an AI-written artefact I have not fully re-checked, or an unfrozen input. Every result that touches the reference inventory is provisional.
- **Not done.** Planned work with no record behind it. Chapter 11 lists it.

Evidence is labelled by kind. *Pilot* evidence is a real run of a real tool on a public file. *Synthetic* evidence is the 14-line control file and the twelve variants, which Claude (an AI assistant) wrote for me and which are used only to demonstrate the procedure. No restricted or personal material is used. Citations carry a mark: † means Claude checked the item against a publisher, repository or standards-body page and I have not shown in the record that I read it; ‡ means the statement comes from my earlier assignments and was not rechecked. Evidence carries stable identifiers (EV-01 onward, Appendix A).

The research record cited here is the repository at the frozen commit `{{REC}}`, tagged `{{TAG}}`. The version audited in Assignment 10 is tag `a10-rc6` (commit `e4c46874f17ebc6c05c501e4ef48fe9ea2ee4d8c`); Section 4.6 lists what changed after it. The feedback on earlier packages is answered in `docs/RESPONSE_LOG.md` (entries H1 to H10).

## 1.6 Status of verification at submission
The feedback on the Assignment 13 package asks that unfinished checks stay explicitly provisional. This section says, as plainly as I can, who did what and what is still open.

- **Done by me, with saved records.** I re-ran the twelve K4 variants in Docker on my MacBook (Semgrep 1.186.0, 5 December); all twelve outcomes matched the expectation written before the first run (EV-53, EV-54). I printed the rule file with line numbers and wrote my own explanation of what it requires; two of my three sentences were corrected for accuracy and I adopted the corrected wording (EV-55). I reviewed the ten inventory items against the source and decided keep or change for each; the changes are applied in candidate v2, whose line claims were checked against the pinned file (EV-56, EV-57). I decided the scope questions on wrapper-level salt generation, prefix operations and the hand-over to the shared method, and I recorded the freeze decision: stay provisional.
- **Reported by me, not independently verified.** A timed rehearsal of the presentation (10:07 against a 9:30 target) and an offline test of the deck and thesis PDFs on my MacBook (steps 1 to 3 only). The records state the limits (EV-58, EV-59).
- **Not shown in the record.** My reading of the cited papers. I sent bibliographic details and generic summaries, and Claude checked the details; all sources therefore keep their † or ‡ mark. The year, authors and title of Ami et al. are now confirmed; the DOI I first supplied for the 2022 paper was wrong and is corrected; the 2026 volume, article number and DOI are mine and are not confirmed (EV-60).
- **Not verified by anyone but the person who said it.** Gaurav Sharma's statements that he used no AI tool and had no help, and his reported times.
- **Not done.** Freezing the inventory; any recall, precision or effort figure; the Sonar plugin and TLS arms; an online test of an evidence link; the supervisor's confirmation of the unit and the framing.

## 1.7 Structure
Chapter 2 reviews the literature, states the gap and sets out the conceptual foundation. Chapter 3 states the requirements, system boundaries, architecture and models. Chapter 4 describes the method as it was carried out, with each deviation from the plan. Chapter 5 describes the implementation, the resources it needed and the evaluation design. Chapter 6 reports the findings, with a quantitative analysis. Chapter 7 interprets them and answers the research questions. Chapter 8 discusses threats to validity, Chapter 9 the ethical, legal and security considerations, and Chapter 10 the limitations. Chapter 11 concludes and sets out future directions. Appendix A is the evidence index, Appendix B the AI log and Appendix C a short record of presentation readiness.
