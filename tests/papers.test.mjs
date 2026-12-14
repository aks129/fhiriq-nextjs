import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { PAPERS, paperProblems, formatPaperDate, papersNewestFirst, citeProblems } from '../src/lib/papers.ts';
import { REVIEWS, OTHER } from '../src/lib/engagements.ts';

const IDS = [...REVIEWS, ...OTHER].map((e) => e.id);
const good = { slug: 'a-paper', title: 'T', subtitle: 'S', area: 'stars', published: '2026-12-01', checked: '2026-12-02', abstract: 'A', ending: { kind: 'offer', engagementId: 'measure-review' }, sources: [{ n: 1, title: 'x', publisher: 'CMS', url: 'https://www.cms.gov/', accessed: '2026-12-01' }] };

test('registry is valid', () => assert.deepEqual(paperProblems(PAPERS, IDS), []));
test('every paper has a page', () => { for (const p of PAPERS) assert.ok(existsSync(`src/app/reference/papers/${p.slug}/page.mdx`), p.slug); });
test('dates format in UTC', () => assert.equal(formatPaperDate('2026-12-01'), 'December 1, 2026'));
test('newest first', () => { const d = papersNewestFirst().map((p) => p.published); assert.deepEqual(d, [...d].sort().reverse()); });
test('flags duplicate slug', () => assert.ok(paperProblems([good, good], IDS).some((m) => m.includes('duplicate'))));
test('flags bad slug', () => assert.ok(paperProblems([{ ...good, slug: 'Bad Slug' }], IDS).length));
test('flags unknown engagement', () => assert.ok(paperProblems([{ ...good, ending: { kind: 'offer', engagementId: 'nope' } }], IDS).length));
test('flags no sources', () => assert.ok(paperProblems([{ ...good, sources: [] }], IDS).length));
test('flags non-sequential source numbers', () => assert.ok(paperProblems([{ ...good, sources: [{ ...good.sources[0], n: 2 }] }], IDS).length));
test('flags http source', () => assert.ok(paperProblems([{ ...good, sources: [{ ...good.sources[0], url: 'http://x.org' }] }], IDS).length));
test('flags checked before published', () => assert.ok(paperProblems([{ ...good, checked: '2026-11-30' }], IDS).length));
test('flags malformed date', () => assert.ok(paperProblems([{ ...good, published: '12/01/2026' }], IDS).length));
test('accepts a good paper', () => assert.deepEqual(paperProblems([good], IDS), []));

const mdxOf = (slug) => readFileSync(`src/app/reference/papers/${slug}/page.mdx`, 'utf8');
test('every cite matches a source and every source is cited', () => {
  for (const p of PAPERS) assert.deepEqual(citeProblems(mdxOf(p.slug), p.sources.length), [], p.slug);
});
test('flags an uncited source', () => assert.ok(citeProblems('a<Cite n={1} />', 2).some((m) => m.includes('source 2'))));
test('flags a cite past the last source', () => assert.ok(citeProblems('a<Cite n={1} /> b<Cite n={3} />', 2).some((m) => m.includes('[3]'))));
test('flags a malformed cite', () => assert.ok(citeProblems('a<Cite n={1} /> b<Cite n="2" />', 2).some((m) => m.includes('not in the form'))));
test('flags the real paper with a source uncited or a cite out of range', () => {
  const p = PAPERS[0];
  const last = p.sources.length;
  const mdx = mdxOf(p.slug);
  assert.ok(citeProblems(mdx.replaceAll(`<Cite n={${last}} />`, ''), last).length);
  assert.ok(citeProblems(`${mdx}\nx<Cite n={${last + 1}} />`, last).length);
});
