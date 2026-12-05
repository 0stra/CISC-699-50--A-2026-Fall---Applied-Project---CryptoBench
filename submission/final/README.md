# submission/final

Final thesis (HU14, CISC 699), submitted 6 December 2026.

- `CryptoBench_Final_Thesis.pdf` and `.docx`: the report as submitted to Canvas.
- `source/`: the part files, assembly script and build scripts used to produce it (written by Claude from the records; see Appendix B of the thesis). The part files copy text from the Assignment 12 draft (`submission/A12/`) through `@copy` directives; the build needs the Assignment 12 text extracts and the docx-js package, so the PDF is the reference copy, not a rebuild guarantee.

The thesis cites the record commit `4617a7515804c1bd37352ceaba8b7167aab3e36c`, tag `final-v1`. This folder was added in a later commit, because a file cannot contain the hash of the commit that adds it.

**Tag status.** The tag `final-v1` was created locally on the record commit but could not be pushed from Claude's workspace (the proxy refused the tag push, HTTP 403). It exists on GitHub only after the student creates it (Releases, new release, tag `final-v1`, target commit `4617a7515804c1bd37352ceaba8b7167aab3e36c`). Until then, the commit hash is the reliable identifier.
