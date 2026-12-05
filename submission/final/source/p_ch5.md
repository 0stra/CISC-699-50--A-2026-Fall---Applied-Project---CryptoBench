## 5. Implementation, resources and evaluation design

## 5.1 Implementation: what was built and what was not
No detection code was written. The implementation is a research repository that holds the inputs' identifiers, the commands, the raw outputs and the analysis, organised so that a reviewer can navigate it without help (`README.md`, EV-01). At the record commit it has {{N_TOTAL}} tracked files and {{N_COMMITS}} commits, from 3 October to 5 December 2026, in these places:

- `docs/` ({{N_DOCS}} files): the reproduction steps (`REPRODUCE.md`), the environment and procedure notes, the issue log, response log, correction history, ledgers, the freeze record, the independent-review record and the records of the final stage (re-run steps, decisions, paper review, rehearsal and delivery tests).
- `analysis/raw/` ({{N_RAW}} files): the unedited output of every run, labelled by who ran it.
- `analysis/results/` ({{N_RESULTS}} files): the claims register, the figures and the script that draws them.
- `data/test_material/` ({{N_TEST}} files): the synthetic control and the twelve variants with their expected outcomes.
- `data/reference_inventory/` ({{N_INV}} files): the manual passes, the agreed list, the independent list, the comparison, the candidate inventories and the template.
- `journal/` ({{N_JOURNAL}} files), `submission/` and `research/`: dated notes, copies of what I submitted, and the earlier assignments.

The public Java files and the rule files are not copied into the repository. Their commits and SHA-256 hashes are recorded, and `docs/REPRODUCE.md` fetches and hash-checks them. This keeps third-party code out of the repository and lets any reader confirm that they have the same bytes.

Three small scripts exist, and none is detection code, so the no-custom-code requirement (R-N1) is kept. `docs/independent_run/cb_run.sh` (88 lines) runs the commands of `REPRODUCE.md` in order and prints the comparison with the expected values. `analysis/results/figures_a12_source.py` and `figures_final_source.py` draw the figures from numbers in the records. `analysis/raw/semgrep_resource_measurement_REFERENCE_2026-12-05.txt` contains the short script that timed the runs. The Java files in `data/test_material/` are test inputs, not tools. The only configuration file for a tool is `.semgrep.yml`, which still names the registry ruleset that did not exist (ISSUE-06), and no run used it.

What was not built: the SonarQube instance with the Sonar Cryptography Plugin (`sonar-project.properties` is a stub), a TLS scan, a scoring script and an effort log. These are proposed in Section 3.4 and listed in Chapter 11.

## 5.2 External dependencies and operational assumptions
Each dependency is listed with what it is for, the version used, and what happens if it is not available.

- **Semgrep (command line, open-source engine).** Runs the rules. Versions 1.99.0 (MacBook, Python 3.8), 1.181.0 and 1.186.0 (Claude's container), 1.185.0 and 1.186.0 (Docker). No account or login is needed; metrics and the version check are turned off, so no network call is made during a run. If a version is unavailable, the version actually used is recorded and the findings are compared.
- **`semgrep-rules` (public repository).** Supplies four rule files at commit `17e31e11`. Used unmodified and not redistributed; I have not analysed its licence terms beyond using the files for this study, and any reader who redistributes them should read the licence. If GitHub is unreachable, a local clone at the pinned commit is the fallback.
- **Apache Commons Codec (Apache License 2.0).** Supplies the files under test at commit `f13dd50f`, pinned by SHA-256. Not copied into the repository.
- **Docker, with Ubuntu 24.04 and the Semgrep image.** Gives a clean environment for the re-runs (P8, P9). If Docker is unavailable, any shell with Semgrep installed works, and the helper script prints the same comparison.
- **check-jsonschema 0.39.0 and the CycloneDX 1.6 schema.** Validates the inventory. Used by Claude in its container; the schema files come from the CycloneDX specification repository.
- **Git and GitHub.** Hold the record. The evidence links in Appendix A point to GitHub at the record commit and need a network connection; a local copy of the repository and the thesis PDF are the fallback.
- **Claude (AI assistant).** Used for research, drafting, running commands in its container, figures and records. Its use is disclosed in Appendix B. It is not needed to repeat any check.

No credential, key or restricted dataset is used. Nothing depends on a paid service. The capabilities that depend on resources a reviewer may not have are the Sonar and TLS arms, which have not run.

## 5.3 Resources used
The procedure needs little. On 5 December 2026, Claude timed the four-rule scan of `Md5Crypt.java` ten times in its container (2 CPUs, 8 GB memory, Semgrep 1.186.0, rules read from a local clone, no network). Each run returned no findings, as before. Wall-clock time was between 1.69 and 1.90 seconds, with a median of 1.73, a mean of 1.74 and a standard deviation of 0.06 seconds. The largest resident set of any child process was 113 MB (EV-62). These are Claude's figures on one machine with a warm file cache; I did not time my own runs, and the memory figure is a maximum across the ten runs, not a per-run value.

The same checks ran on my MacBook (2019, 1.4 GHz quad-core Intel Core i5, 8 GB) and in Docker on it, so a laptop is enough (EV-59). I did not measure how the cost grows with more files, and I make no claim about scalability; with 361 lines and four rules the run time is a small fraction of the time that a person spends on the work around it. The human cost is the larger one. The other person reports 35 minutes (by his times; his file says about 50) to list the operations of one 361-line file from the source (EV-50). I did not log my own time for the manual passes, so the pilot has no effort result of my own, and an effort figure per tool is one of the things the scored study would have to measure.

## 5.4 Evaluation design
**What each check is for.** Each check answers one of the research questions.

- **RQ1** is answered by checks A, B and C and their repeats: the procedure runs, the positive control fires, the negative control stays silent, and the outputs are identical on repeat, across machines, versions and people.
- **RQ2** is answered by checks D, E, F and G: a same-shape control, further public files, the other three rules on their own test files, and twelve one-feature variants of one rule.
- **RQ3** is answered by the manual passes, the agreed list, the candidate inventories and their comparison with the independent list.

**Variables and predictions.** For the variants, the independent variable is one feature of the call (receiver, method name, chaining, layout and so on) and the dependent variable is the number of findings. The expected outcome of each variant was written from the rule's text and committed (commit `45f6180`) before any run. A result differing from the expectation would have been recorded, not corrected.

**Pass criteria.** The decision rules of Section 4.2 were fixed before the first run: a run must finish with readable output; the positive control must give its known finding; the negative control must give nothing, or any finding is kept as a false positive; a repeat must give the same findings; and every zero on the target must be explainable from the records.

**Claims.** The claims register (version 4 with the 5 December update) lists nine claims, K1 to K9. K1 is that the procedure runs; K2 that the planned registry ruleset did not exist; K3 that the rule fires on its own test file; K4 the interpretation of the zero; K5 the negative control; K6 that findings agree across two machines and versions; K7 the template check; K8 the shape gap seen with the same-shape control; and K9 that the other three rules have no matching call. Each has its records, its limit and a statement of what it does not claim (EV-08).

**The scored study (proposed).** The scoring model, matching rule, adjudication of unmatched findings, per-category reporting and the effort log are defined in Section 3.4. They have not been run, because they need a frozen, independent inventory and at least two methods. A later study would run the frozen procedure on the selected sample in one environment, score by hand, repeat, and report counts with their denominators and intervals.

## 5.5 Requirements checked against the evidence
Each requirement of Section 3.1 is given a status at submission and the record that supports it. The status words are: met, partly met, not met.
- **R-F1, run and capture: met for Semgrep, not met for the other two methods.** Raw outputs of every Semgrep run are in `analysis/raw/`, unedited and labelled by runner and version (EV-53, EV-62). No output exists for the Sonar Cryptography Plugin or the TLS scanner.
- **R-F2, controls: met.** The positive control (check A), the negative control (check C), the same-shape control (check D) and the variants (check G) were run, with expected values written before the runs (Section 4.5).
- **R-F3, reference inventory: partly met.** A CycloneDX 1.6 inventory exists with item, file, lines and reason for each of ten items, valid against the schema and hashed (EV-57, EV-61). It is not independent and not frozen.
- **R-F4, comparison: not met.** Nothing was compared at scale; a comparison of one rule's outputs with one candidate inventory is not a comparison of methods (Section 3.4).
- **R-F5, provenance: met.** Each run record states who ran it, the tool version, the rules commit and the input hashes; the manifest holds the hash of every file in the release (EV-64).
- **R-N1, no custom code: met.** No detection code was written. Helper scripts wrap documented commands, draw figures or time a run, and are listed in Section 5.1.
- **R-N2, repeatability: partly met.** Four Semgrep versions, five environments and three runners agree. One run by another person used a helper script, and a replication that follows the written steps by hand has not been done.
- **R-N3, public inputs: met.** Section 9.
- **R-N4, honest status: met by design, and checked by me in part.** Every claim has a status in the register (EV-08); statements I have not verified are labelled. I have not re-read every line written by Claude (Section 1.6).
- **R-N5, low cost: met.** The work used free tools, one laptop, a Docker image and a cloud container.
Of the ten requirements, six are met (R-F2, R-F5, R-N1, R-N3, R-N4 and R-N5), two are partly met (R-F3 and R-N2), one is met for one of three methods (R-F1) and one is not met (R-F4).
