# Study Hub '27 - Content Pack (Phase P2)

Complete content export of the 245-page Study Hub '27 static production, packaged for the
Next.js recreation (see `nextjs-recreation-plan.docx` for the plan and `nextjs-task-list.xlsx`
for the 378-task ledger). This pack executes plan phase **P2 (content pipeline)**: everything
below was extracted with the same assembly logic that built the static site, then validated
against the verified inventory baseline.

## Validation (all must PASS)

| Check | Count |
|---|---|
| Books | 7 |
| Chapters | 86 |
| Quiz banks | 115 (2440 questions + 115 networking open answers) |
| Flashcard decks | 18 (198 cards) |
| Players | 21 |
| Archive note pages | 7 |
| PDFs | 7 |

## Structure

- `content/books/manifest.json` - 7 books with chapter lists and counts
- `content/books/<book>/<chapter>.json` - 86 chapters: meta, blocks (20 types), headings, inline chapter quiz
- `content/quiz/<bank-id>.json` - 115 banks in canonical form (prompt/options/answer/explanation) + `networking-qbank.json` + manifest
- `content/flashcards/decks.json` - 18 decks / 198 cards
- `content/archive/<slug>.json` - 7 pages (tabs / plain / structured layouts, cleaned section HTML)
- `content/players/registry.json` - 21 players (slug/title/kind)
- `content/pdfs/` - manifest + the 7 PDF files
- `design/tokens.json` - design tokens extracted from base.css (for the Tailwind @theme port)
- `schemas/` - JSON Schemas for every content type (validate before use)
- `assets/` - Poppins fonts + favicon
- `MANIFEST.json` - counts, census, per-file md5 checksums

## Using it in the Next.js repo (plan tasks)

1. `content/` -> `src/content/` (typed TS modules + zod validation, P2-01..P2-03)
2. `schemas/` -> the shape of `src/content/types.ts` (P2-01)
3. `design/tokens.json` -> Tailwind 4 `@theme` (P1-01)
4. `content/pdfs/files/` -> `public/assets/pdf/` (P2-09)
5. Count smoke tests: assert the numbers above (P2-11)

## Not in this pack (by design)

Application code: block renderer, quiz/flashcard players, the 21 interactive visualizers
(algorithms in `new-web-lib/assets/js/viz.js`, `steps.js`, `tree.js`, `econ.js`), tools
(`tools.js`), and shell/nav (`site.js`, `core.js`). Those are phases P1, P3-P11 - the Next.js
app build itself, which runs in your dev environment, not here.
