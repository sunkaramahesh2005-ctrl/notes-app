## Slite documentation
The Slite docs are kept in `docs/slite/pages/` (one file per page) and mapped to code in
`docs/slite/knowledge-map.json`.
- When you finish a code change, suggest running `/update-docs` before any pull request is raised.
- Before raising any pull request that changes code, follow the `/update-docs` command:
  the doc changes must be shown and confirmed, and the work context confirmed, in this
  conversation. If either is missing, say so in one line and do the missing steps first.
- Whenever you edit a file in `docs/slite/pages/`, with or without `/update-docs`, show the change in the
  chat before asking to confirm: the full red/green diff for a changed page, the whole text for a new
  page, and the file path. Saying that the file changed is not enough.
- Never replace a page file with Slite's text by hand; use `slite_docs.py pull`, which keeps local edits.
- Edits people made in Slite are kept. Never remove or undo one without asking the developer first.
- Merging the pull request writes the pages to Slite (`.github/workflows/slite-docs.yml`).
  Never write to Slite directly. New pages are proposed in the chat and created by the merge
  (see the `/update-docs` command).
- The slite-docs-flow plugin's Stop hook checks this when you finish: if mapped code changed but its
  page in `docs/slite/pages/` did not, it stops you once. Then ask the developer whether to run
  `/update-docs` (or, for code no page covers, which page it belongs to) and wait for the answer;
  do not edit docs before it. If they say no docs are needed, just stop.
