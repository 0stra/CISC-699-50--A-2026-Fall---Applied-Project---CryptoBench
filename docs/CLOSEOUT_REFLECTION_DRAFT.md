# Closeout reflection (draft by Claude, 28 November 2026; to be rewritten in my own words)

This is a starting draft for Nitin to edit or replace. It states only what the record supports.

I started CryptoBench as a comparison of three discovery methods. By the end only the Semgrep arm had run, on one file, so the project became a feasibility study. The most useful finding was about measurement and not about any tool: what counts as one inventory item changes what the inventory contains, and my own two passes over one file disagreed on 39 lines.

A zero from a scanner turned out to be ambiguous. Separating “the scanner ran”, “this pattern did not match” and “an item is unreported” changed how I read the result, and twelve small test files showed that the call’s shape decides whether one rule fires. That claim is still provisional until I read the rule and re-run the files myself.

I used an AI assistant throughout, for drafting, test files, figures and records. I decided the unit, the decision not to freeze the inventory and the framing. The most important lesson was to keep records that say who did what, and what has not been checked, because several of my first plans depended on results that nobody had verified.

What remains: my own re-run of the twelve variants, the review of the ten inventory items and the independent list, reading the cited papers with notes in the record, and the supervisor’s agreement on the scope. I would start earlier on getting an independent person to run the steps.
