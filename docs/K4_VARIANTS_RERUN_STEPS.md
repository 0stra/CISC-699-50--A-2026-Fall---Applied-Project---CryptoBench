# Steps for my own re-run of the twelve K4 variants

For Nitin to run himself (Assignment 12 and 13 feedback, K4). Nothing here has been run by him yet. The commands were tested by Claude once in its container on 28 November 2026 with Semgrep 1.186.0 and gave the same twelve outcomes as the 19 November record. That test is not a record and is not evidence of his own check.

Use bash, not sh. Work in the container `cb-fresh` (`docker start -ai cb-fresh`, then `bash`) or in any shell that has `git`, `curl` and Semgrep.

## 1. Get the pinned inputs

    cd ~
    git clone https://github.com/0stra/CISC-699-50--A-2026-Fall---Applied-Project---CryptoBench.git cb-repo-a13
    cd cb-repo-a13 && git checkout 9db38e7 && cd ~
    [ -d semgrep-rules ] || git clone https://github.com/semgrep/semgrep-rules.git
    cd semgrep-rules && git checkout 17e31e11ebac99fb7dfe1cd288f7a32151b6f3f9 && cd ~
    R=~/semgrep-rules/java/lang/security/audit/crypto/use-of-md5-digest-utils.yaml
    sha256sum $R

The hash must begin `a0614baf029418dd`. On a Mac use `shasum -a 256` instead of `sha256sum`.

## 2. Read the rule yourself

    cat $R

Write one sentence per matching condition in your own words (receiver `DigestUtils`, method `getMd5Digest`, `.digest(...)` chained on that call, and the metavariable that sets the reported line). Save it in `docs/K4_RULE_ANALYSIS_2026-11-19.md` under “My reading”, or in a separate file you name.

## 3. Run the twelve variants and keep the raw output

    cd ~/cb-repo-a13/data/test_material/k4_variants
    { echo "Semgrep: $(semgrep --version)"; date; for f in V*.java; do echo "== $f"; semgrep scan --metrics=off --disable-version-check --config $R $f 2>&1 | grep -E "^Ran |┆"; done; } | tee ~/K4_variants_PERSONAL_raw.txt

## 4. Compare with the prediction written before the first run

    for f in V*.java; do n=$(semgrep scan --metrics=off --disable-version-check --config $R $f 2>&1 | grep -E "^Ran " | sed -E 's/.*: ([0-9]+) finding.*/\1/'); e=$(grep "^$f" expected_outcomes.tsv | cut -f2); echo "$f observed_findings=$n expected=$e"; done | tee ~/K4_variants_PERSONAL_compare.txt

Expected: V00, V05, V07, V08 and V11 show 1 finding and “match”; all others show 0 and “no match” (V03 and V08 were predicted with uncertainty).

## 5. Send back

Send `K4_variants_PERSONAL_raw.txt`, `K4_variants_PERSONAL_compare.txt`, your one-sentence conditions and any difference you saw (a difference is recorded, not fixed quietly). Claude files them unedited as `analysis/raw/semgrep_K4_variants_PERSONAL_<date>.txt`. Only then does K4 move from “provisional” to “survived with limits”, if all agree.
