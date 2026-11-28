# CryptoBench

A Comparative Benchmark of Cryptographic Discovery Methods for Post-Quantum Migration Readiness.

CISC 699 thesis, Harrisburg University. Student: Nitin Prakash. Supervisor: Dr. Majid Shaalan. This is the research README for the Assignment 10 release candidate (audited commit named in `docs/AUDIT_RECORD_A10.md`; final tag `a10-rc6`; updated 14 November 2026 for Assignment 11). It is a record of a pilot, not a finished study.

## 1. Purpose

The thesis compares existing cryptographic discovery tools (Semgrep, the Sonar Cryptography Plugin inside SonarQube, and a TLS scanner) against an independently built reference inventory in CBOM (CycloneDX) form, to see how ready each is to support post-quantum migration planning. There is no custom code and there are no custom rules. Everything here is configuration, records and evidence.

The principal claims that this release candidate lets a reviewer check are small and procedural. They say the Semgrep procedure runs on public inputs, what it returned, and how a zero result was classified. None of them answers the research question.

## 2. What is here (inventory)

The full list, with a SHA-256 for every file and its role, is `docs/RELEASE_MANIFEST.md`. In short:

- `docs/`: `TAG_AND_MANIFEST.md` (how tags and the manifest relate; drift check), `CITATION_CHECK_2026-11-14.md` (AI check of every citation used in the thesis draft), `INDEPENDENT_SOURCE_PASS_PACKAGE.md` (request for an independent source pass; one list received 19 November), `INDEPENDENT_REVIEW_RECORD_2026-11-19.md` (what the independent helper sent, his statements, discrepancies, status), `CROSSCHECK_A12.md`, `RESPONSE_NOTE_A12.md`, `SPEAKING_OUTLINE_A12.md`, `SPEAKING_SCRIPT_A12.md` and `WALKTHROUGH_SCRIPT_A12.md` (Assignment 12 package texts), `independent_run/` (helper script and one-page guide for the independent run), `INVENTORY_FREEZE_RECORD.md` (unit decision, candidate inventory hash, why it is not frozen), `K4_RULE_ANALYSIS_2026-11-19.md` (rule conditions and twelve variants), `VERIFICATION_MATRIX_2026-11-19.md` (source claims and my verification status), `INDEPENDENT_RUN_PACKAGE.md` (request and record template for the independent human run; one run by another person received 19 November; the non-independent author re-run in a fresh Docker container is in `analysis/raw/semgrep_checks_A_to_F_PERSONAL_FRESHENV_2026-11-14.txt`), `SOURCE_LEDGER.md` (source of every result, figure, label and citation), `AI_VALIDATION_LEDGER.md` (what an AI proposed and who checked it), `CORRECTION_HISTORY.md` (what changed and where the old text is), `PROCEDURE_NOTES.md` (status, run labels, protocol rules, fallback rules; start here), `ENVIRONMENT.md` (pinned versions and hashes), `ISSUE_LOG.md`, `REPRODUCE.md` (steps), `AUDIT_RECORD_A10.md` (the audit), `RESPONSE_LOG.md`, `RELEASE_MANIFEST.md`.
- `analysis/raw/`: unmodified run records, one file per run.
- `analysis/results/`: the claims register (`claims_register_2026-11-05.md`, version 3, with a status for each claim; versions 1 and 2 are kept) and six figures (figures 1 and 2 are the 29 October originals, superseded by figures 4 to 6 of 14 November; figures 3 to 6 have their generating scripts).
- `analysis/scored/`: empty. Scoring has not started.
- `data/test_material/`: the same-shape control. No benchmark sample is selected yet.
- `data/reference_inventory/`: the inventory template, a provisional nine-entry list for `Md5Crypt.java`, my own pass 1 and pass 2, the agreed list of 53 lines, and the comparison with the provisional list.
- `journal/`: dated working entries.
- `research/`: the submitted Literature and Requirements Brief (`03_literature_requirements_brief.docx`, Assignment 03) and Design Review Package (`04_design_review_package.docx`, Assignment 04), as I submitted them. Copied from my computer on 4 November 2026; not edited since.
- `.semgrep.yml`, `sonar-project.properties`: tool configuration. `.semgrep.yml` still names the dead ruleset `p/cryptography` (ISSUE-06) and no run uses it.

## 3. Provenance

- **Code under test.** `Md5Crypt.java` and `StringUtils.java` from apache/commons-codec (Apache License 2.0), commit `f13dd50f566c318283c4138820b15d75c26a0217`. They are not stored here. The commands in `docs/REPRODUCE.md` download them and check their SHA-256.
- **Rules.** Unmodified files from semgrep/semgrep-rules, commit `17e31e11ebac99fb7dfe1cd288f7a32151b6f3f9`. Not stored here either.
- **Run records.** File names say who ran it. `REFERENCE` = run by Claude (AI assistant) in a cloud container, not on my computer. `PERSONAL` = my own run on my MacBook. Each record states the tool version, rules commit and input hashes. A run that Claude Code typed on my laptop (P1) is described as such in its record.
- **Authored by Claude.** The provisional reference list, the same-shape control file, the claims registers, the figures, and drafts of the docs were written by Claude from my instructions and the records. I reviewed them but have not checked every line myself. The AI log in each assignment document gives the detail.
- **Authored by me.** My own pass 1 and pass 2 over `Md5Crypt.java` (`data/reference_inventory/own_pass/`), my runs on the MacBook (P3, P4, P5, test case 2), and the decisions in the journal. Pass 1 is not fully independent because I had seen the provisional list first. Pass 2 was written after reading the numbered file, with help described in `own_pass_agreed.md`.

## 4. Prerequisites

A Linux or macOS terminal, `git`, `curl`, a SHA-256 tool, Python 3.8 or newer, Semgrep (1.99.0 or 1.181.0 recorded as working) and access to github.com. No account, key or credential is needed. Details: `docs/REPRODUCE.md`, section 0.

## 5. Steps

Follow `docs/REPRODUCE.md`. It has the exact commands for checks A to F, the expected output of each, and what to record. It has six checks (A to F) and takes about 15 minutes.

## 6. Expected outputs and argument structure

The argument has four steps. Each has a claim number in `analysis/results/claims_register_2026-11-05.md`.

1. The procedure runs on public inputs, repeatably (K1, K6): checks A, B, C give the same findings on two machines and two Semgrep versions.
2. The tool is not simply broken (K3): check A, the rule author's own test file, gives 1 finding at line 15.
3. It does not raise a false alarm on a file with no cryptography (K5): check C gives 0.
4. It returns 0 on `Md5Crypt.java` (check B), which creates MD5 digests at lines 259, 275 and 312. The same-shape control (K4, K8, checks D and E) shows the one rule built for this call finds the chained form and misses the variable form. So the zero is read as a coverage gap for that rule, not as safety. The other three rules have no matching call in the file at all (check F, K9).

Expected outputs: A = 1 finding (line 15); B = 0; C = 0; D = 1 finding (line 6 only); E = 0 on two further Apache files; F = each other rule fires on its own test file (3, 3, 1) and gives 0 on `Md5Crypt.java`.

## 6a. Status: completed and recorded, and planned but not done

Completed and recorded (raw record in `analysis/raw/`):

- Checks A, B, C on two machines, each twice (21 October). Check D and E on the container (4 November, Claude) and on my MacBook (4 November, me). Check F on my MacBook (4 November, one run).
- My pass 1 (31 October), pass 2 and the agreed list of 53 lines (4 November).
- A fresh-agent audit of the release candidate (4 November; an AI, low independence).
- Source ledger, AI validation ledger and correction history (5 November).
- Citation check by Claude against source pages, tag and manifest check, response to the Assignment 10 feedback, and the thesis draft for Assignment 11 (14 November). The thesis draft itself is submitted in Canvas, not stored here.

- Assignment 12 near-final package (19 November): rule analysis and twelve variants (R4, run by Claude), candidate inventory with schema validation and hash, claims register 4, response log H1 to H5, evidence index EV-01 to EV-52, deck, note and scripts, the independent run and source-pass records.

Planned, not done:

- Clearing the open points about the independent run (`analysis/raw/semgrep_checks_A_to_F_REVIEWER_2026-11-19.txt`): one person other than me ran it with a helper script on 19 November and all 33 comparisons matched; his statements are relayed and unverified, and his runner field and hesitation notes are missing. My own fresh-environment re-run on 14 November is not independent.
- Reviewing the draft comparison of his independent source-pass list with the candidate inventory (`data/reference_inventory/independent_pass_comparison_2026-11-19.md`), deciding whether wrapper-level salt and prefix operations belong in the inventory, and then freezing it.
- Re-reading the rule YAML myself (K4 stays provisional until then) and opening each cited paper.
- Confirmation of the reference list by Dr. Shaalan, and the frozen list.
- The Sonar plugin install, any TLS scan (no authorisation on file), the benchmark sample and all scoring (Assignment 11).
- The recorded walkthrough is made by me and submitted in Canvas, not stored here; its script is `docs/WALKTHROUGH_SCRIPT_A12.md`.

Each claim in the register carries a status. A result stays provisional whenever its data source, validation or evidence is incomplete.

## 7. Restrictions and access

- **No restricted data is held or needed.** Every input is a public file or public rule. Nothing in this repository is personal data or a secret.
- **TLS scanner: nothing was scanned.** No endpoint has written authorisation on file (RISK-05; fallback Rule 2 in `docs/PROCEDURE_NOTES.md`). A reviewer must not scan any third-party endpoint to check this work. Any future TLS evidence will come from a service I own or one with written authorisation, and the authorisation (without private details) will be recorded here.
- **Safe substitutes.** The rule author's test file and my 14-line control are used only to demonstrate the procedure. They are not evidence about any protected or private system, and no verification of restricted findings is claimed.
- **Sonar Cryptography Plugin.** Not installed. A reviewer cannot reproduce anything for it (ISSUE-01).
- **Hand-made inputs.** The inventory is filled by hand. Its JSON validity was checked once (test case 2); its CycloneDX schema validity was not.

## 8. What is not here (known limitations)

- No benchmark sample set and no scored result. `analysis/scored/` is empty. The frozen procedure runs on the planned sample in Assignment 11.
- The reference inventory is not frozen. The provisional list was drafted by Claude. My two passes and an agreed list of 53 lines exist, but the passes disagreed on 39 lines and I reconciled them with three rules, so it is not the full agreement the freeze rule asks for; Dr. Shaalan has not confirmed it (ISSUE-09). No recall or precision may be computed from any of these lists.
- One file per tool, chosen by convenience (RISK-04).
- Two Semgrep versions are in use (ISSUE-07). Registry rules drift (ISSUE-02), so only the pinned files are used.
- The control file is synthetic. Claude ran it first; I repeated it on my MacBook, knowing the expected result (claims register L7).
- Nothing here has been confirmed by my supervisor. No approval is implied by any file.

## 9. Reviewer navigation: how to verify a claim

1. Open `analysis/results/claims_register_2026-11-05.md` and pick a claim (for example K8).
2. Read its Records and Files lines. Open the named raw file in `analysis/raw/` and find the command line and the output.
3. Run the matching check from `docs/REPRODUCE.md` yourself and compare.
4. Read the claim's Limits and Not claimed lines, and the matching entries in `docs/ISSUE_LOG.md`.
5. For how this package was audited, read `docs/AUDIT_RECORD_A10.md`; for what changed after professor feedback, read `docs/RESPONSE_LOG.md`.

## 10. AI use

Claude and Claude Code (AI assistants) were used on this project for research, drafting, running commands, formatting and packaging. The AI log in each assignment document and the notes in each record say what was done by AI and what by me.
