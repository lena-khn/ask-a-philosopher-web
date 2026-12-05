// Copies brand data from the app (C:\dev\ask-a-philosopher) into the website so both stay identical:
// philosophers, the book catalogue (with each book's cover recipe, contents and an exact opening passage),
// portraits and paintings. Run: node tools/sync-from-app.mjs [path-to-app]
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { pathToFileURL } from 'node:url';

const APP = path.resolve(process.argv[2] ?? '../ask-a-philosopher');
const WEB = path.resolve(import.meta.dirname, '..');
const out = (p) => path.join(WEB, p);
const read = (p) => fs.readFileSync(path.join(APP, p), 'utf8');

// ── 1. Images ──────────────────────────────────────────────
for (const dir of ['portraits', 'art']) {
  fs.mkdirSync(out(`public/${dir}`), { recursive: true });
  for (const f of fs.readdirSync(path.join(APP, 'assets', dir))) fs.copyFileSync(path.join(APP, 'assets', dir, f), out(`public/${dir}/${f}`));
}

// ── 2. Philosophers (parsed from src/data/philosophers.ts) ───────────
const src = read('src/data/philosophers.ts');
const rows = [...src.matchAll(/\{ id: '([^']+)', name: '([^']+)', short: '([^']+)', dates: '([^']+)', tagline: '([^']+)', free: (true|false)/g)];
const block = (name) => src.slice(src.indexOf(`const ${name}`) === -1 ? src.indexOf(`export const ${name}`) : src.indexOf(`const ${name}`));
const tagsSrc = block('TAGS');
const schoolSrc = block('SCHOOL');
const pick = (s, id, re) => {
  const m = new RegExp(`(?:'${id}'|\\b${id.replace(/-/g, '_')}\\b)\\s*:\\s*${re}`).exec(s);
  return m?.[1];
};
const philosophers = rows.map(([, id, name, short, dates, tagline, free]) => ({
  id,
  name,
  short,
  dates,
  tagline,
  free: free === 'true',
  school: pick(schoolSrc, id, "'([^']+)'") ?? '',
  tags: (pick(tagsSrc, id, '\\[([^\\]]*)\\]') ?? '').split(',').map((t) => t.trim().replace(/'/g, '')).filter(Boolean),
}));

// ── 3. Books: cover recipe + contents, by running the app's own logic ─────────
const catalog = JSON.parse(read('src/data/catalog.json'));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'aap-sync-'));
const covers = read('src/data/covers.ts')
  .replace(/^import .*$/gm, '')
  .replace(/require\('@\/assets\/art\/([^']+)'\)/g, "'/art/$1'")
  .replace(/^/, 'const BOOKS = (globalThis as any).__BOOKS;\n');
const contents = read('src/data/contents.ts')
  .replace(/^import .*$/gm, '')
  .replace(/^/, 'type Book = any;\nconst pagesOf = (globalThis as any).__pagesOf;\n');
fs.writeFileSync(path.join(tmp, 'covers.ts'), covers);
fs.writeFileSync(path.join(tmp, 'contents.ts'), contents);

const WORDS_PER_PAGE = 300;
globalThis.__BOOKS = catalog;
globalThis.__pagesOf = (book) => {
  let words = 0;
  const pageOf = book.paragraphs.map((b) => {
    const page = Math.floor(words / WORDS_PER_PAGE) + 1;
    words += ('p' in b ? b.p : b.h).split(/\s+/).length;
    return page;
  });
  return { pageOf, total: Math.max(1, Math.ceil(words / WORDS_PER_PAGE)) };
};
const C = await import(pathToFileURL(path.join(tmp, 'covers.ts')).href);
const T = await import(pathToFileURL(path.join(tmp, 'contents.ts')).href);

// Short summaries written in the app (not quotations).
const infoSrc = read('src/data/books.ts');
const summaries = {};
for (const m of infoSrc.matchAll(/'?([a-z0-9-]+)'?: \{\s*(?:featuring: '[^']*',\s*)?summary:\s*'((?:[^'\\]|\\.)*)'/g)) summaries[m[1]] = m[2].replace(/\\'/g, "'");

/** Front matter that is not the work itself. */
const NOT_TEXT = /gutenberg|produced by|proofread|transcriber|copyright|all rights|printed by|published by|this e-?book|internet archive|\bisbn\b|edited by|translated (by|from)|preface to the|^\W*$|http|www\./i;
function opening(book) {
  const firstHeading = book.paragraphs.findIndex((b, i) => 'h' in b && !T.isJunkHeading(b.h) && i > 0);
  const start = Math.max(0, firstHeading);
  // Editors' introductions are not the author's words: skip the text under those headings.
  const EDITORIAL = /introduction|preface|analysis|biograph|life of|memoir|translator|editor|advertisement|note|foreword|argument|contents|persons of the dialogue|index|appendix/i;
  let editorial = false;
  let section = null;
  for (let i = start; i < book.paragraphs.length; i++) {
    const b = book.paragraphs[i];
    if ('h' in b) {
      if (!T.isJunkHeading(b.h)) {
        editorial = EDITORIAL.test(b.h);
        section = T.cleanHeading(b.h);
      }
      continue;
    }
    if (editorial) continue;
    const t = b.p.trim();
    if (t.length < 160 || t.length > 1400 || NOT_TEXT.test(t)) continue;
    return { text: t, paragraph: i, section };
  }
  return null;
}

const books = [];
for (const meta of catalog) {
  const file = [path.join(APP, 'public/library', `${meta.id}.json`), path.join(APP, 'src/data/books', `${meta.id}.json`)].find((f) => fs.existsSync(f));
  const book = { ...JSON.parse(fs.readFileSync(file, 'utf8')), ...meta };
  const { total } = globalThis.__pagesOf(book);
  const cover = C.coverFor(meta);
  books.push({
    ...meta,
    pages: total,
    cover: { ...cover, image: cover.art ? C.COVER_ART[cover.art].image : null, credit: cover.art ? C.COVER_ART[cover.art].credit : null },
    contents: T.contentsOf(book).slice(0, 40).map((r) => ({ title: r.title, page: r.page })),
    sections: T.contentsOf(book).length,
    opening: opening(book),
    summary: summaries[meta.id] ?? null,
  });
}

// ── 4. Daily passages (exact text, verified against the source like the app does) ─────
const dailySrc = read('src/data/daily.ts');
const daily = [...dailySrc.matchAll(/\{ bookId: '([^']+)', paragraph: (\d+), quote: '((?:[^'\\]|\\.)*)', cite: '([^']+)', question: '((?:[^'\\]|\\.)*)'/g)]
  .map(([, bookId, paragraph, quote, cite, question]) => ({ bookId, paragraph: +paragraph, quote: quote.replace(/\\'/g, "'"), cite, question: question.replace(/\\'/g, "'") }))
  .filter((d) => {
    const b = JSON.parse(fs.readFileSync(path.join(APP, 'src/data/books', `${d.bookId}.json`), 'utf8'));
    const p = b.paragraphs[d.paragraph];
    const ok = p && 'p' in p && p.p.includes(d.quote);
    if (!ok) console.warn('Daily passage not found in source, skipped:', d.cite);
    return ok;
  })
  .map((d) => ({ ...d, authorId: JSON.parse(fs.readFileSync(path.join(APP, 'src/data/books', `${d.bookId}.json`), 'utf8')).author ?? catalog.find((b) => b.id === d.bookId)?.author }));

fs.mkdirSync(out('src/data'), { recursive: true });
fs.writeFileSync(out('src/data/philosophers.json'), JSON.stringify(philosophers, null, 1));
fs.writeFileSync(out('src/data/books.json'), JSON.stringify(books));
fs.writeFileSync(out('src/data/daily.json'), JSON.stringify(daily, null, 1));
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`${philosophers.length} philosophers, ${books.length} books (${books.filter((b) => b.opening).length} with an opening passage), ${daily.length} daily passages`);
