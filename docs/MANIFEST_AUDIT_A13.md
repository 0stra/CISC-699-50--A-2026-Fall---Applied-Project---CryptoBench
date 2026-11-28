# Final package audit, Assignment 13

Date: 28 November 2026. Done by Claude by running checks; each result says what was compared. Items marked “mine” need my own check. No table is used.

## Components

- **Thesis (near-final, Assignment 12).** `submission/A12/CryptoBench_12_NearFinal_Thesis.docx` and `.pdf`. The files in the repository have the same SHA-256 as the files I received. The thesis cites record commit `2e77033a59fb27f3cb1abc21790a600ee4d6261f`. The current head of the repository is later (it adds the speaking script and the Assignment 13 records). Status: consistent, and the difference is explained here. Mine: confirm the version I submitted in Canvas is this file.
- **Appendices.** Appendix A (evidence index EV-01 to EV-52) and Appendix B (AI log). All 52 paths exist at the cited commit; five sampled links return HTTP 200 without a login. Appendix B does not yet cover Assignment 13; this is covered in `docs/A13_REHEARSAL_AND_PACKAGE_CHECKLIST.md` and the AI validation ledger (§9f) and will be added to the final thesis.
- **Research record.** `docs/RELEASE_MANIFEST.md` lists 119 files with SHA-256 and a role; every hash matches the file; no tracked file is unlisted; no role reads “role to add”.
- **README.** Out of date on two points (it said that nobody else had run the steps and that the source pass was not done). Corrected 28 November.
- **References.** Marked † (checked by Claude against a page, not read by me) and ‡ (carried over). Mine: I report that I read the key papers; the matrix `docs/VERIFICATION_MATRIX_2026-11-19.md` still says “not yet verified by me” for every source, because my notes are not in the record. Not resolved: Ami et al. (year, authors, DOI).
- **Deck.** Live page (version 7, private) and backup PDF (11 slides, fonts substituted). Cover slide says Assignment 12 and 19 November 2026. Slide footers cite evidence IDs that all exist in Appendix A.
- **Required recordings.** The Assignment 12 walkthrough recording is made by me and submitted in Canvas; I have not seen it and cannot check it from the repository. Its script is `docs/WALKTHROUGH_SCRIPT_A12.md`. Assignment 13 requires no new recording. Mine: confirm that the recording exists and opens.
- **AI log.** In the thesis (Appendix B, to 19 November), in `docs/AI_VALIDATION_LEDGER.md` (§9c to §9f) and in the issue and correction logs.
- **Closeout reflection draft.** `docs/CLOSEOUT_REFLECTION_DRAFT.md`, drafted by Claude as a starting point. It is not yet in my words.

## Filenames, versions and permissions

- Submitted files follow the pattern `CryptoBench_<assignment number>_<name>`. Repository files use descriptive names with a date.
- Versions in play: thesis cites `2e77033`; submission copies `66e0795`; speaking script `9db38e7`; Assignment 13 records are in the commit made on 28 November (hash in the checklist when pushed).
- Permissions: repository public (checked without a login); deck private (only I can open it); no restricted material is held: the sample is a public Apache file, no TLS target was scanned, and synthetic files are labelled.
- Not checked: Canvas permissions and the visibility of my uploads.

## Open points from this audit

The rehearsal, the K4 re-run, the verification matrix update, the inventory decisions, the title and question revision, and a final commit hash on the deck and the thesis. Each is in the response log with an action and an owner.
