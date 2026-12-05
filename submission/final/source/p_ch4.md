## 4. Methodology

## 4.1 Design and the part that was executed
@copy c1 3.1 Design and the part that was executed

## 4.2 Decision rules set in advance
@copy c1 3.2 Decision rules set in advance

## 4.3 The reference inventory: planned and executed
The design asks for two independent manual passes over the test material that agree on every item before the inventory is frozen, and for nothing to be scanned until then. The pilot did not meet this, and I record exactly what was done.

- **Provisional list, 21 October.** Claude read Md5Crypt.java and drafted nine entries (11 line numbers) so that the comparison procedure could be tested. It is not my work and it is not an independent pass by me.
- **Pass 1, 31 October.** I read the file and wrote my own entries (60 line numbers). I had already seen the provisional list and a search output, so it is not independent of them.
- **Pass 2, 4 November.** I wrote a second pass (73 line numbers) after reading the numbered file. Claude printed the file for me, told me that many line numbers in my first draft of this pass pointed at comments, imports or braces, and showed me disputed lines with their surrounding code. The wording of my reconciliation rules was offered by Claude and I chose between the options. The keep-or-drop decision for each disputed line is mine.
- **Agreed list, 4 November.** The two passes disagreed on 39 lines (13 only in pass 1, 26 only in pass 2). I reconciled them with three rules (single code lines only; imports and signatures not counted; format identifiers and salt validation count, a plain length read does not) and produced a list of 53 lines.

This is not what the freeze rule asks for. The agreed list is a rule-based reconciliation of passes that disagreed, my first pass was not independent, and Dr. Shaalan has not confirmed the list. I therefore did not freeze it.

**After the Assignment 11 feedback (19 November).** The feedback asked me to fix the unit before freezing, to record each item with its asset or operation, algorithm, file, line and evidence, to have an independent reviewer inspect the source, to validate against the CycloneDX schema and to freeze with a hash.

- **Unit.** I decided that the primary unit is the operation: one item per cryptographic operation or material that a reviewer can name, with source lines as supporting evidence. A line-level unit would make a score incomparable with asset-level tools, and Section 2.4 shows how much a unit changes a score. Dr. Shaalan has not confirmed the choice.
- **Candidate v1 (19 November).** Claude grouped my 53 agreed lines into 10 items (three uses of an MD5 digest, the MD5-based crypt scheme and its parameters, salt generation, the SecureRandom source, salt validation, password bytes, output encoding, and zeroising), each with asset type, algorithm or material, file, lines and a one-sentence reason (EV-21). It validates against the CycloneDX 1.6 schema with check-jsonschema 0.39.0, and a copy with one invalid value fails, so the check is not empty (EV-22). SHA-256 `fa216520…f9cc` (EV-23).
- **Independent source pass (19 November).** A request and template (EV-07) asked a person who had not worked on the project to list the cryptographic operations from the source alone, without the Semgrep output or my lists. Gaurav Sharma sent a list of 22 operations (EV-49). He told me, and I relay it without having verified it, that he used no AI tool and had no help, and that he worked from 17:50 to 18:25. Points that need care: his line numbers do not match the pinned file, so only the operations can be compared; his file says about 50 minutes where the times give 35; and his run output is time-stamped three minutes before the reported end of this pass. A draft comparison by operation (EV-51, written by Claude) finds that most of his operations match items of the candidate, and that his list has wrapper-level steps that the candidate largely lacks.

**My review and candidate v2 (5 December).** Dr. Shaalan's feedback asked me to review each item against the source, to resolve the differences with the independent list, and to decide whether wrapper-level salt generation and prefix operations belong. I reviewed the ten items against `Md5Crypt.java` and decided keep or change for each (EV-56). Claude checked every line claim against the pinned file (361 lines, SHA-256 `fa779456…`) and all were right. The changes were these.

- **CB-INV-01** keeps the creation, updates and final digest of the main digest but drops line 283, which is the loop counter `ii -= 16` and not an update.
- **CB-INV-04** (the scheme and its parameters) keeps only the constants at lines 58, 61, 64 and 67; lines 81 and 98 also generate a salt, so the item mixed two operations.
- **CB-INV-05** (salt generation) takes lines 81 and 98 and adds line 168, which is the same operation at the fourth public method; with lines 188 and 245 it now has five lines, the four wrapper call sites and the shared one.
- **CB-INV-07** (prefix check, salt validation and extraction) adds lines 247 to 250, which check the prefix.
- **CB-INV-08** adds line 133 (the password converted to bytes in the other `apr1Crypt(String)` overload) and line 258 (the salt string converted to bytes) and is renamed "Password and salt converted to bytes".
- Items 02, 03, 06, 09 and 10 are unchanged.

I decided that adding the `$apr1$` or `$1$` prefix at the wrapper call sites and passing the password and salt to the shared method are out of scope as separate items: the first is already recorded as scheme constants in CB-INV-04, and the second is plumbing with no cryptographic work of its own. The independent list contains both, so I recorded this as a scope difference from his list and not as agreement. Candidate v2 has 10 items and 58 supporting lines, validates against CycloneDX 1.6 with a negative control (EV-61, run by Claude), and has SHA-256 `21b13144…c86fa3a3` (full value in EV-23 and EV-56).

**Freeze decision: not frozen.** I decided to keep v2 as a candidate. One of the two source lists was written against a grouping that Claude proposed, the other person's statements are relayed and unverified, the supervisor has not confirmed the unit, and the scoring procedure is not validated. Dr. Shaalan's feedback allows unfinished checks to stay provisional if they are stated, and I state it. Until the inventory is frozen, every result that depends on it is provisional and no recall or precision is calculated.

## 4.4 Tools and pinned environment
@copy c1 3.4 Tools and pinned environment

## 4.5 Controls and the classification of a zero
A tool that reports nothing can mean three different things: the code has nothing to find (a true negative); the tool did not run properly (non-functional); or the code contains the thing and the rule does not describe the way it is written (a coverage gap). The procedure separates them with controls, named A to F in `docs/REPRODUCE.md`; a seventh set, G, was added for Assignment 12 and is not in that file. Section 3.4 gives the decision procedure that uses them.

- **A, positive control.** The rule `use-of-md5-digest-utils` on the rule authors' own test file. It must find the known case (line 15).
- **B, the target.** All four rules on `Md5Crypt.java`. The file creates MD5 digests at lines 259, 275 and 312.
- **C, negative control.** The same four rules on `StringUtils.java`. The file has no cryptography. Zero is expected.
- **D, same-shape control.** A 14-line synthetic file in which the same MD5 call appears chained (line 6) and stored in a variable (lines 10 to 12). Added after the Assignment 09 feedback; written by Claude, labelled synthetic.
- **E, further public files.** The rule on `DigestUtils.java` and `DigestUtilsTest.java`, and a look at the three lines of `Md5Crypt.java`.
- **F, the other three rules.** Each rule on its own test file and then on `Md5Crypt.java`, and a count of `getInstance` calls in the file.
- **G, twelve variants of one rule.** Small synthetic files that change one feature of the call at a time: chained, stored in a variable, unprefixed, fully qualified receiver, another algorithm method, `update` instead of `digest`, split over lines, in parentheses, and two one-call helpers. The rule file was read to write down its matching conditions, and the expected outcome of each file was committed before any run (EV-19, raw record EV-17). Claude ran each file once (R4, 19 November), and I ran each file once myself on 5 December (P9, EV-53).

Each run is repeated and the outputs compared. Check A turned out to be a control of the wrong code shape for the target, and Check D was added for that reason (Section 6.3).

## 4.6 Records, provenance and what changed after the audited version
@copy c1 3.6 Records, provenance and what changed after the audited version

## 4.7 Ethics, permissions and access
All inputs are public: Apache-licensed Java files and public rule files. No personal data, credential or restricted material is held, no human participants were involved, and nothing was scanned over a network. The wider ethical, legal and security considerations, including AI use and the licence position, are in Chapter 9.

## 4.8 Deviations from the plan, and why
- **Registry ruleset.** My project files named a registry ruleset, `p/cryptography`, which returned HTTP 404 on 18 October (also `p/crypto`). I replaced it with unmodified rule files pinned by commit (ISSUE-06). This is a deviation and an improvement: registry rules drift.
- **One file, not 15 to 25.** The file was chosen by convenience (public and plainly uses MD5). Fallback Rule 3 applies: a feasibility study (RISK-04).
- **Plugin not installed.** Fallback Rule 1 applies (ISSUE-01). Nothing is claimed about the plugin.
- **No TLS scan.** No written authorisation (RISK-05). Nothing is claimed about the TLS scanner.
- **Control of the wrong shape.** Check A passed on the chained form while the target uses the variable form. I added a same-shape control (ISSUE-08).
- **Inventory not independent and not frozen.** The provisional list was drafted by an AI, and my two passes were reconciled by my own rules. A ten-item candidate exists (unit decided, reviewed by me, schema-valid, hashed) and I chose to keep it provisional (ISSUE-09).
- **Unit decided without supervisor confirmation.** I chose the operation as the primary unit on 19 November because the feedback pointed that way and no reply had come. If Dr. Shaalan prefers another unit, the candidate changes and gets a new hash.
- **Variants written and first run by Claude.** The twelve variants and the rule analysis were written and first run by Claude. I have since read the rule file, re-run all twelve and explained the rule in my own words (P9, EV-53, EV-55); two of my three sentences were corrected before I adopted them.
- **Four Semgrep versions.** The laptop (1.99.0) cannot run the container's version (1.181.0); a fresh container ran 1.185.0 with the same findings (P8); the variants ran on 1.186.0 (R4 and P9). Scored runs will use one environment (ISSUE-07).
- **One independent run, with limits.** The Assignment 10 feedback asked for a run by another person. One person did it on 19 November (RV1, ISSUE-11): all results matched, but he used a helper script, the runner field was a placeholder and his statements are relayed and unverified. It says nothing about whether a reader can follow `docs/REPRODUCE.md` by hand.
