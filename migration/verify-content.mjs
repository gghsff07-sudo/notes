// Verify the Study Hub '27 content pack against its MANIFEST (plan task P2-10).
// Checks every inventory-baseline count and the md5 of every packaged file.
// Exit code 0 = all checks pass. Run: node migration/verify-content.mjs
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// Branch layout: migration/verify-content.mjs + migration/content-pack/.
// Standalone: the script sits in the pack root itself.
const here = dirname(fileURLToPath(import.meta.url));
const nested = join(here, 'content-pack');
const packRoot = existsSync(join(nested, 'MANIFEST.json')) ? nested : here;
const M = JSON.parse(readFileSync(join(packRoot, 'MANIFEST.json'), 'utf8'));
const failures = [];
const expect = (name, actual, want) => {
  const ok = actual === want;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}: ${actual}${ok ? '' : ` (expected ${want})`}`);
  if (!ok) failures.push(name);
};

// 1. Counts vs the validated inventory baseline
const books = JSON.parse(readFileSync(join(packRoot, 'content/books/manifest.json'), 'utf8')).books;
expect('books', books.length, M.counts.books);
const chapters = books.flatMap(b =>
  readdirSync(join(packRoot, 'content/books', b.slug)).filter(f => f.endsWith('.json')));
expect('chapters', chapters.length, M.counts.chapters);
const banks = readdirSync(join(packRoot, 'content/quiz'))
  .filter(f => f.endsWith('.json') && f !== 'manifest.json' && f !== 'networking-qbank.json');
expect('quiz banks', banks.length, M.counts.quizBanks);
const decks = JSON.parse(readFileSync(join(packRoot, 'content/flashcards/decks.json'), 'utf8')).decks;
expect('flashcard decks', decks.length, M.counts.flashDecks);
expect('flashcard cards', decks.reduce((n, d) => n + d.cards.length, 0), M.counts.flashCards);
expect('players', JSON.parse(readFileSync(join(packRoot, 'content/players/registry.json'), 'utf8')).players.length, M.counts.players);
expect('archive pages', JSON.parse(readFileSync(join(packRoot, 'content/archive/manifest.json'), 'utf8')).pages.length, M.counts.archivePages);
expect('pdfs', JSON.parse(readFileSync(join(packRoot, 'content/pdfs/manifest.json'), 'utf8')).pdfs.length, M.counts.pdfs);

// 2. md5 integrity of every packaged file vs MANIFEST.files
let md5bad = 0;
for (const f of M.files) {
  try {
    if (createHash('md5').update(readFileSync(join(packRoot, f.path))).digest('hex') !== f.md5) md5bad++;
  } catch { md5bad++; }
}
expect('md5 checksums', M.files.length - md5bad, M.files.length);

// 3. The extractor's own validation block must be all-PASS
for (const v of M.validation) if (!v.pass) failures.push(`manifest validation: ${v.check}`);
if (M.censusRecheckPass !== true) failures.push('manifest census recheck');

console.log(failures.length ? `\n${failures.length} FAILURE(S)` : '\nAll content checks pass.');
process.exit(failures.length ? 1 : 0);
