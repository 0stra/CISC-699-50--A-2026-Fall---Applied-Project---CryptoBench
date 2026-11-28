# Decision pack for Nitin: read, decide, confirm (28 November 2026)

Prepared by Claude. This is preparation only. Nothing here is your verification, and nothing in it changes the K4 status, the inventory, the matrix or the response log. Those change only when you have done the step and tell me what you found, in your own words. Dr. Shaalan's feedback asks for exactly these three personal steps.

## 1. K4: read the rule (about 10 minutes), then re-run (about 5 minutes)

The rule file, `use-of-md5-digest-utils.yaml` (hash starts `a0614baf029418dd`, checked by Claude on 28 November), has these working lines:

- line 31: `$DU.$GET_ALGO().digest(...)` means a call named `digest` on the result of another call, on a receiver `$DU`
- lines 32 to 34: the inner call must be named `getMd5Digest`
- lines 35 to 37: the receiver must be named `DigestUtils`
- line 38: the finding is reported on the `getMd5Digest` name

Check yourself by answering these without looking: Why does `final MessageDigest d = DigestUtils.getMd5Digest(); d.digest(x);` not match? (Because `digest` is not called on the result of the call in one expression.) Why does `getMd5Digest().digest(x)` with no `DigestUtils.` not match? (No receiver named `DigestUtils`.) Why is the finding on line 7 for the three-line variant? (Line 38 points to the method name.)

Then run `docs/K4_VARIANTS_RERUN_STEPS.md` and send me the output. Expected from Claude's run: V00, V05, V07, V08, V11 give 1; the other seven give 0.

## 2. Inventory scope decision: wrapper-level salt generation and prefix operations

The question is whether the call sites in the public wrapper methods belong in the inventory. Claude's recommendation, which you may reject:

- **Salt generation at the wrapper call sites.** Include them as call sites of the existing salt item (CB-INV-05), not as new items. Reason: your unit is the operation, and these are the same operation, random salt generation, reached from four places. Counting four operations would overstate the inventory.
- **Prefix addition (`$apr1$`, `$1$`).** Exclude as items; keep CB-INV-04 (scheme parameters) as the place that records the prefixes. Reason: adding a string prefix is not a cryptographic operation, but the prefix identifies the scheme and belongs with its parameters.
- **Hand-over of password and salt to the shared method.** Exclude. It is plumbing, with no cryptographic work of its own.

Cost of the recommendation: CB-INV-05 gains call-site lines, so the candidate changes, and it needs a new CycloneDX validation, a new hash and an entry in `docs/INVENTORY_FREEZE_RECORD.md` before any freeze. If you instead include the wrappers as separate items, the inventory grows and the helper's list matches it better, but the unit becomes less clean. Say which you choose, and why, and note any items where you disagree with the helper.

## 3. Papers: what I need from you

For each paper you read, send: the title and authors; the year and venue or preprint ID; one sentence on what it found, in your words; and whether the thesis states it correctly. For Ami et al., I need the year, authors and DOI as printed on the paper. I will then change the † or ‡ mark for that source only. If you did not read a source in full, say so and it keeps its mark.

## What I will do once you reply

- Record your K4 output as `semgrep_K4_variants_PERSONAL_<date>.txt`, compare it with the expected outcomes, and update the K4 status.
- Apply your scope decision to the candidate, validate it, hash it and write the freeze record if you want it frozen.
- Update the verification matrix, reference marks and response log entries H7 to H9 with your words, and mark them as reported by you.
