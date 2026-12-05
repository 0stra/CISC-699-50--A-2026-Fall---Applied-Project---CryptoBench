# Inventory decisions: my review of the ten items, 5 December 2026

Written by Nitin Prakash in the chat on 5 December 2026 (16:16 America/New_York) after reading the ten items against `Md5Crypt.java`, and recorded here as he wrote them. Claude checked each line claim against the pinned file (361 lines, SHA-256 `fa779456…`, commons-codec commit `f13dd50f`) and applied them as candidate v2. The inventory is **not frozen** (decision below).

## My decisions (verbatim)

- CB-INV-01: keep. The lines are the main digest's creation, its updates and its final `digest()`. One change: line 283 is the loop counter `ii -= 16`, not an update. Swap it for line 282 or just drop it.
- CB-INV-02: keep. Lines 275 to 279 create the second digest, update it three times and finish it.
- CB-INV-03: keep. Lines 311 to 329 are exactly the 1,000-round loop.
- CB-INV-04: change. Lines 58, 61, 64 and 67 are the scheme constants, which is right. Lines 81 and 98 also generate a random salt, though, so this item currently mixes two operations. Move 81 and 98 to CB-INV-05.
- CB-INV-05: change. Line 188 is a call site for salt generation and line 245 is the shared one, so both are correct. Line 168 is the same operation and is missing, along with 81 and 98 from CB-INV-04.
- CB-INV-06: keep. Line 222 creates the default `new SecureRandom()`.
- CB-INV-07: change. Lines 251 to 257 compile the regex, match the salt and extract it. Two fixes: line 258 converts the salt to bytes, which is closer to CB-INV-08 (drop it or move it there); lines 247 to 250 validate the prefix and belong in this item.
- CB-INV-08: change. Line 150 is correct. Line 133 does the same conversion in the other `apr1Crypt(String)` overload and is missing.
- CB-INV-09: keep. Lines 334 to 339 are the six `b64from24bit` calls.
- CB-INV-10: keep. Line 288 and lines 344 to 348 reset the digests and fill the arrays with zeros. That is one operation with one purpose.

## Claude's check against the source

Every line claim matches the pinned file: 283 is `ii -= 16` and 282 is the update; 81, 98, 168, 188 and 245 are the five salt-generation calls (81 and 98 sit in CB-INV-04 in v1); 133 and 150 convert the password in the two `apr1Crypt(String...)` overloads; 247 to 250 are the prefix null check and validation; 258 converts the salt to bytes; 344 and 345 are the two `reset()` calls and 288 and 346 to 348 are `Arrays.fill`. Small wording point: line 288 and lines 346 to 348 fill arrays; the resets are 344 and 345.

## What was applied (candidate v2, `data/reference_inventory/reference_inventory_v2_candidate_2026-12-05.json`)

- CB-INV-01: dropped 283 (282 was already in the item).
- CB-INV-04: now lines 58, 61, 64, 67 only.
- CB-INV-05: now lines 81, 98, 168, 188, 245. This also answers the wrapper question on salt generation: the wrapper call sites are in, as call sites of the salt item.
- CB-INV-07: now lines 247 to 254 and 256. Line 258 was dropped from this item.
- CB-INV-08: now lines 133 and 150.
- Items 02, 03, 06, 09 and 10: unchanged.
- Result: 57 supporting lines in 10 items, against 53 in v1 (two dropped, six added). v2 is no longer the same line set as my 53 agreed lines.
- Validation: valid CycloneDX 1.6 (check-jsonschema 0.39.0, with a negative control), SHA-256 `f323ca1a5831db9deb04ddb3dec7289563f14e75c2c2e77d0dd5a066b6a48a43`, record `analysis/raw/cyclonedx_schema_validation_REFERENCE_v2_2026-12-05.txt`. The validation was run by Claude.

## Not decided (still open)

- Line 258: I wrote "drop it or move it there". It is currently in no item. If moved, CB-INV-08 should be renamed (it would then cover the password and the salt).
- The two other wrapper questions: whether adding the `$apr1$` or `$1$` prefix at the wrapper call sites belongs (lines 81, 98 and 168 also add it), and whether the hand-over of the password and salt to the shared method belongs. Claude's earlier recommendation was out for both; I have not decided.
- Where I disagree with Gaurav's list, and whether to freeze. v2 stays a candidate until I decide and send the answers, and the independence concerns stay as recorded: one of the two lists was written by me against the grouping Claude proposed, and Gaurav's statements are unverified.
- No recall or precision is reported.

## Update, 5 December 2026 (16:21 and after): my answers to the four open points

- **Line 258.** Moved to CB-INV-08, which is renamed "Password and salt converted to bytes" (lines 133, 150, 258). v2 now has 58 supporting lines in 10 items. It is valid CycloneDX 1.6 (check-jsonschema 0.39.0, negative control; record `analysis/raw/cyclonedx_schema_validation_REFERENCE_v2_2026-12-05.txt`, run by Claude), SHA-256 `21b13144a944001a1b1d534a5bb4722b0731c11c327750ffd1a7c870c86fa3a3`. This replaces the hash `f323ca1a…` given above for the first version of v2; the first version is kept in git history.
- **Prefix operations at the wrapper call sites.** Out, as separate items. CB-INV-04 already records the prefix constants. My first reply ("Yes right") was ambiguous, and I confirmed "Out" when asked.
- **Hand-over of the password and salt to the shared method.** Out. It is plumbing with no cryptographic work of its own. My first reply ("Yes") was ambiguous, and I confirmed "Out" when asked.
- **Gaurav's list.** I wrote "no disagreement", and then chose to record it as a scope difference: I agree with his list on the operations, and I excluded his wrapper prefix steps (his items 3 and 8) and the hand-over (his item 5) by scope decision, for the reasons above. His list therefore has operations that v2 does not include by choice.
- **Freeze.** Stay provisional. v2 is a candidate; it is not frozen. Reasons: one of the two lists was written against the grouping Claude proposed, Gaurav's statements are relayed and unverified, and the scoring procedure is not validated. No recall or precision is reported.
