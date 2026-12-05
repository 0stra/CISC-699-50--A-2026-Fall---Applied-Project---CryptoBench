# Assignment 13 record: rehearsal and final package checklist

Nitin Prakash, CISC 699. Written 28 November 2026 (drafted by Claude). Nothing here implies that Dr. Shaalan or anyone else has approved the thesis or a defense. Where a step has not been done, this record says so.

## 1. Presentation time

No presentation time has been set (my answer on 28 November). I will request it from the instructor using the message below, and I use a planning target of 9 minutes, which is not a requirement. The target comes from the speaking script (`docs/SPEAKING_SCRIPT_A12.md`): 1,048 spoken words (counted 28 November), which is about 7.8 minutes at an assumed 135 words a minute. That is an estimate, not a measured time.

Computed pacing estimate (not a rehearsal; by word count at an assumed 135 words a minute, so real times will differ): slide 1 26 s, slide 2 34 s, slide 3 58 s, slide 4 45 s, slide 5 37 s, slide 6 47 s, slide 7 60 s, slide 8 53 s, slide 9 40 s, slide 10 36 s, slide 11 30 s; total about 7.8 minutes. The script's own slide targets add up to 9:10, so the script is probably about 1 minute short of its slot. Slides 3 and 7 carry the most words (130 and 134) and are the likely places to run long once I add pauses and gestures. Correction: an earlier draft of this record said 1,150 words; the count is 1,048.

Message to send: “Could you tell me how long the final research presentation is, when it takes place and in what setting (room, screen share or recording)? I have prepared about 9 minutes and can cut to 7 or extend to 12.”

## 2. Timed rehearsal (not yet done)

As of this record, I have not timed a full run. The fields below are for my own entries after I do. Nobody else fills them in, and I will not estimate them.

Protocol: stand up, open the deck (or the backup PDF), start a phone stopwatch, speak the whole presentation including the opening and the limits, and note the time at each slide change. Run 1 with the script in front of me. Run 2 with only the slides. Then repeat the weakest segment once.

Target cumulative times (from the script): slide 1 at 0:30, slide 2 at 1:15, slide 3 at 2:15, slide 4 at 3:00, slide 5 at 3:45, slide 6 at 4:45, slide 7 at 6:15, slide 8 at 7:15, slide 9 at 8:00, slide 10 at 8:40, slide 11 at 9:10.

- **Run 1 (with script).** Date and time: ______. Total duration: ______. Times at each slide change: ______.
- **Run 2 (slides only).** Date and time: ______. Total duration: ______. Times at each slide change: ______.
- **Weak transitions I actually noticed:** ______.
- **Revisions I made because of the timing:** ______ (file and location).
- **Repeat of the weakest segment.** Segment: ______. New time: ______.

Transitions I expect to be weak, predicted and not observed: slide 6 to 7 (from four counts to three conclusions), slide 7 to 8 (from the zero to the inventory), and the dense numbers on slide 8. These are what I will listen for.

## 3. Practice answers

The answers to the likely questions (question, literature gap, method choice, evidence sufficiency, contribution, strongest limitation, feasibility study versus benchmark, why a zero does not mean no cryptography, why an independent inventory matters) are in `docs/QUESTION_NOTES_A13.md`, each with a pointer to the thesis section and evidence ID. They are written, and I have not yet spoken them aloud. I will say each one aloud once and mark any I cannot answer without reading.

## 4. Delivery and evidence access

Checked by Claude on 28 November:
- The repository is public: five evidence files at the commit cited by the thesis open without a login (HTTP 200).
- All 52 evidence paths in Appendix A of the thesis exist at the cited commit `2e77033`.
- The deck is a published page that only I can open (it is private). A backup PDF of all 11 slides was rendered locally. The PDF uses substitute fonts, so spacing differs slightly from the live deck.
- Appendix A links in the thesis PDF point to GitHub and need a network connection.

Still for me to test, in the room or setting that applies: open the live deck on the computer I will present from, signed in; check that Present mode works; open the backup PDF; open the thesis PDF; open one evidence link; and keep a local folder with the thesis, the note, the deck PDF and the repository archive, in case the network fails. If a screen share is used, test it once.

## 5. Final package audit

The full audit is in `docs/MANIFEST_AUDIT_A13.md`. Result: all 119 manifest entries (after adding the A13 files) match the files in the repository; no file is tracked and unlisted; the README and two manifest roles still said that the independent run and source pass were not done, and were corrected; open items are listed there.

## 6. Problems, fixes and residual risks

- **README out of date.** Fixed 28 November (`README.md`). Repeat check: README text compared with the issue log.
- **Manifest roles out of date** for two packages. Fixed in `docs/RELEASE_MANIFEST.md`.
- **Deck numbers too small.** On slides 5 and 7 the large numbers rendered at body size because of a style rule. Fixed in the deck (version 7); the backup PDF was rendered after the fix and looked at.
- **K4 re-run commands missing from the record.** The K4 analysis pointed to the response log, where they were not. Written down in `docs/K4_VARIANTS_RERUN_STEPS.md`.
- **Residual risks.** I have not rehearsed. I have not re-run the twelve variants or read the rule file myself (K4 stays provisional). The verification matrix and † and ‡ marks are not updated, because my notes from reading the papers are not yet in the record. The decision on wrapper-level salt and prefix operations is not recorded, and the inventory is not frozen. The cover slide still says Assignment 12 and 19 November. The title, question and conclusion still describe the comparison; the supervisor’s feedback suggests a feasibility-study title (response log H6). The thesis cites commit `2e77033`, and later commits add files. If any of these changes before I present, the submitted and presented versions will differ, so I will list the final commit on the deck and in the thesis.

## 7. Response to the feedback

Dr. Shaalan’s final feedback is recorded as H6 to H10 in `docs/RESPONSE_LOG.md`, each as completed, pending with an action, or reasoned disagreement.

## 8. AI log for this assignment

- **Claude did:** audited the manifest, README and links; corrected the README and manifest text; fixed the deck style rule and rendered the backup PDF; wrote this record, the question notes, the manifest audit, the K4 re-run steps, the closeout reflection draft and the response log entries.
- **I decided:** the 9-minute planning target, that the K4 re-run and the rehearsal are mine to do, and what to leave pending.
- **Verification so far:** Claude’s hash and link checks are mechanical. I have not read the new documents. The rehearsal fields are empty, on purpose.

## Update, 5 December 2026

The rehearsal fields in section 2 stay empty in this file, which records the state on 28 November. The rehearsal I report since then is in `docs/REHEARSAL_LOG_2026-12-05.md` (student-reported, not independently verified). It supersedes the 28 November statement that no rehearsal had been done.
