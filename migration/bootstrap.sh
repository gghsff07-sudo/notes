#!/usr/bin/env bash
# Study Hub '27 - content bootstrap (plan phase P2, mechanical steps only).
# Wires the validated content pack's static assets into this Next.js repo and runs
# the content count + integrity checks. Safe to re-run; never touches app code.
#
# Run from the repo root of gghsff07-sudo/notes on the study-hub-migration branch:
#   bash migration/bootstrap.sh
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
PACK="migration/content-pack"

[ -d "$PACK/content/books" ] || { echo "ERROR: $PACK not found (checkout the study-hub-migration branch)"; exit 1; }
command -v node >/dev/null 2>&1 || { echo "ERROR: node is required for verification"; exit 1; }

echo "== 1/3 Study PDFs -> public/assets/pdf (plan P2-09, exact filenames kept) =="
mkdir -p public/assets/pdf
cp -r "$PACK"/content/pdfs/files/. public/assets/pdf/

echo "== 2/3 Poppins + JetBrains Mono fonts -> public/assets/fonts (plan P0-04) =="
mkdir -p public/assets/fonts
cp -r "$PACK"/assets/fonts/. public/assets/fonts/

echo "== 3/3 Content count + integrity checks (plan P2-10) =="
node migration/verify-content.mjs

echo
echo "Content staged and verified. Next steps (your dev environment):"
echo "  1. npm install && npm run dev            # P0 - the app boots unchanged"
echo "  2. Write src/content/types.ts + zod schemas from $PACK/schemas/   # P2-01/02"
echo "  3. Convert $PACK/content/books (JSON) to typed TS modules          # P2-03"
echo "  4. Continue per migration/nextjs-task-list.xlsx                    # P3..P14"
