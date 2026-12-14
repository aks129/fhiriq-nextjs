import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { PAPERS, paperProblems, formatPaperDate, papersNewestFirst } from '../src/lib/papers.ts';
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
