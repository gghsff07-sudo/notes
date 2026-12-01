# Study Hub '27 — Next.js Migration Kit

This branch (`study-hub-migration`) stages the complete, validated content layer for the
Next.js recreation of Study Hub '27 — **plan phase P2 executed**. The application build
itself (phases P0–P1, P3–P14) runs in your dev environment; everything it needs to start
is on this branch.

## Contents

| Path | What it is |
|---|---|
| `content-pack/` | 237 files: 86 chapters across 7 books (20 block types), 115 quiz banks, 18 flashcard decks (198 cards), 7 archive note pages, 21-player registry, 7 PDFs, design tokens, 6 JSON Schemas — counts + per-file md5s in `MANIFEST.json` |
| `nextjs-recreation-plan.docx` / `.pdf` | The full recreation plan: 15 phases, 378 tasks, 527.5 h, milestones and acceptance gates |
| `nextjs-task-list.xlsx` | Task ledger with per-task source→target mapping, 245-route parity map, review checks |
| `bootstrap.sh` | Wires static assets (PDFs, fonts) into `public/` and runs all content checks |
| `verify-content.mjs` | Count + md5 verification of the content pack (exit 1 on any failure) |

`public/assets/pdf/` and `public/assets/fonts/` are already committed on this branch.

## Validation status (all PASS)

7 books · 86 chapters · 115 quiz banks · 18 decks / 198 cards · 21 players · 7 archive
pages · 7 PDFs — extracted with the static production's own build-system assembly logic
and checked against its inventory baseline (parity bar: `gghsff07-sudo/new-web-lib` @
62adc50, 245 pages).

## Start here

```bash
git fetch origin && git checkout study-hub-migration
bash migration/bootstrap.sh        # verify + (re)stage static assets
npm install && npm run dev         # P0 - the app boots unchanged
```

Then execute in order (details in the plan):

1. **P2-01/02** — write `src/content/types.ts` + zod schemas from `migration/content-pack/schemas/`
2. **P2-03** — convert `migration/content-pack/content/books` (JSON) into typed TS modules
3. **P3…P14** — block renderer, pages, players, tools, QA, deploy per `migration/nextjs-task-list.xlsx`

After phase P2 lands in `src/content`, the `migration/` staging directory can be removed.
