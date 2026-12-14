# Papers, Phase 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish the first FHIR IQ white paper on fhiriq.com. It is a Stars paper for health plan quality leads, written from public sources, with a working "Book a call" ending. The plan also builds the template, the index and the /reference shelf that later papers reuse.

**Architecture:**
- **Content.** Each paper is one MDX page at `src/app/reference/papers/<slug>/page.mdx`, compiled by `@next/mdx`.
- **Registry.** Facts about each paper (title, dates, area, sources, which offer it ends with) live in one registry, `src/lib/papers.ts`. The layout, the index, the /reference shelf and the sitemap all read from it.
- **Layout.** The MDX page wraps itself in a server-rendered `PaperLayout`.
- **Interactivity.** The only client islands are the existing `PageAnalytics` and `TrackedLink`.

**Tech Stack:** Next.js 15.5 App Router (Turbopack), React 19, TypeScript strict, Tailwind 4, `@next/mdx`, Node 22 built-in test runner (`npm test`).

**Spec:** `docs/superpowers/specs/2026-12-14-fhiriq-restructure-papers-design.md` (read the "Decided by Gene", "The first paper", "Paper format" and "Phases → Phase 1" sections).

## Global Constraints

- **Branch.** Work on `papers/phase-1`, created from `design/restructure-papers`. Never commit to `master`. Merge only when Gene says so.
- **Design.**
  - MONO tokens only (`--bg`, `--fg`, `--fg-2`, `--fg-3`, `--line*`, the `.label`, `.chip`, `.measure`, `.caption` classes).
  - No new colours and no light theme. The print block is a print rule, not a theme.
- **Motion.** No `.reveal` on any paper body text, header or sources ("Motion must never hide content").
- **Layout.** Add `min-w-0` down every grid and flex chain that can hold a table or `<pre>`.
- **Paper content.**
  - Public sources only. NCQA SOW1 drafts and "Getting Started with FHIR-Based HEDIS Measurement" are off-limits, as a source, an outline or a quotation.
  - No client names. No 2025–2026 pharmacy employer name.
  - Every number in a paper cites a primary source that was fetched while writing, with its access date.
  - Do not state that Open Quality covers HEDIS. It ships CMS eCQM packages, which are a different measure set.
  - Write in the first person singular. No em dashes (Gene's preference). No marketing language.
- **Papers are ungated.** No sign-up anywhere on a paper.
- **Ending.**
  - The Stars paper ends with "Book a call" via `ContactCTA`, naming the existing engagement `measure-review` from `src/lib/engagements.ts`.
  - It does not promise CAHPS, HOS or Part D work.
- **Analytics.**
  - `ContactCTA` location string: `paper:<slug>`.
  - `PageAnalytics` page string: `paper:<slug>`.
  - No new event names and no personal data.
- **Verification bars.**
  - `npm run typecheck` shows only the two known `seed.spec.ts` errors.
  - `npm run lint` shows zero errors and zero new warnings in touched files.
  - `npm run check:claims` passes.
- **Dependencies.** The only new runtime dependencies are `@next/mdx`, `@mdx-js/loader` and `@mdx-js/react`. Add `@types/mdx` as a dev dependency.

## Review Focus

1. **Dead sources.** A source URL in the registry that 404s or redirects to a landing page would make a cited figure untraceable. Task 4 runs a link check over every source URL and requires 200 (after redirects) and a page that still contains the cited figure.
2. **Mobile overflow.** A wide MDX table or code block on a 375px screen should scroll inside its own box, not push the page sideways. Task 2 wraps tables in an overflow container, and Task 5 checks at 375px.
3. **Content without JavaScript.** Paper text must be present without JavaScript and in a non-scrolling screenshot. Task 5 checks the server HTML with curl for every section heading and the sources list.
4. **Print and PDF.** Printing should produce dark text on white with no nav or footer, and source URLs visible. Task 5 prints with headless Chrome and inspects the PDF.
5. **Dates.** A published date of "2026-12-01" must render as December 1, not November 30, whatever the server timezone. Task 1 tests `formatPaperDate` in UTC.

---

### Task 1: Paper registry and its tests

**Files:**
- Create: `src/lib/papers.ts`
- Create: `tests/papers.test.mjs`
- Modify: `package.json` (scripts)

**Interfaces:**
- Produces, all in `src/lib/papers.ts`:
  - `type PaperArea = 'stars' | 'ai-on-fhir' | 'interoperability' | 'provider-data' | 'pharmacy' | 'consumer-gaps'`
  - `const AREA_LABELS: Record<PaperArea, string>`, with these values:
    - `stars`: 'Health plan quality and Stars'
    - `ai-on-fhir`: 'AI on FHIR data'
    - `interoperability`: 'Interoperability assessments'
    - `provider-data`: 'Provider data and credentialing'
    - `pharmacy`: 'Pharmacy data and analytics'
    - `consumer-gaps`: 'Consumer gaps in care'
  - `type PaperSource = { n: number; title: string; publisher: string; url: string; accessed: string /* YYYY-MM-DD */ }`
  - `type PaperEnding = { kind: 'offer'; engagementId: string }`. The spec's 'interest' ending is phase 3; do not build it now.
  - `type Paper = { slug: string; title: string; subtitle: string; area: PaperArea; published: string; checked: string; abstract: string; ending: PaperEnding; sources: PaperSource[] }`
  - `const PAPERS: Paper[]`
  - `getPaper(slug: string): Paper | undefined`
  - `papersNewestFirst(): Paper[]`
  - `formatPaperDate(iso: string): string`. Formats in `en-US` with `timeZone: 'UTC'`, for example `'December 1, 2026'`.
  - `paperProblems(papers: Paper[], engagementIds: string[]): string[]`. Returns an empty array when valid.
- Constraint: `papers.ts` has no runtime imports. Type-only imports are allowed. Node runs it directly with type stripping, so no `enum`, no `namespace` and no `@/` imports.

- [ ] **Step 1: Create the branch**

Run:
```bash
git checkout design/restructure-papers && git checkout -b papers/phase-1
```
Expected: `Switched to a new branch 'papers/phase-1'`

- [ ] **Step 2: Write the failing tests** in `tests/papers.test.mjs`

```js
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
```

Add `"test": "node --test --experimental-strip-types 'tests/**/*.test.mjs'"` to `package.json` scripts.

- [ ] **Step 3: Run the tests to verify they fail**

Run: `npm test`
Expected: FAIL, because `src/lib/papers.ts` cannot be resolved.

- [ ] **Step 4: Implement `src/lib/papers.ts`**

Use the Interfaces block above. Start `PAPERS` with one entry:
- `slug: 'stars-digital-measurement'`
- `area: 'stars'`
- `ending: { kind: 'offer', engagementId: 'measure-review' }`
- title, subtitle and abstract set to working text that Task 4 replaces
- `published` and `checked` set to today
- one real source: the CMS Part C and D performance data / Star Ratings page, fetched now, with today as the access date

`paperProblems` checks the following:
- the slug matches `^[a-z0-9]+(-[a-z0-9]+)*$`;
- slugs are unique (the message contains `duplicate`);
- title, subtitle and abstract are non-empty;
- `published`, `checked` and every `accessed` match `^\d{4}-\d{2}-\d{2}$`;
- `checked >= published`;
- there is at least one source;
- source `n` runs 1..k in order;
- every source URL starts with `https://`;
- each offer's `engagementId` is in `engagementIds`.

Each problem string names the slug.

- [ ] **Step 5: Run the tests to verify they pass**

Run: `npm test`
Expected: 12 pass. "every paper has a page" fails until Task 2 creates the page. That is expected now. Note it and carry on.

- [ ] **Step 6: Typecheck and commit**

Run: `npm run typecheck`. Expected: only the two `seed.spec.ts` errors.

```bash
git add src/lib/papers.ts tests/papers.test.mjs package.json
git commit -m "papers: registry, validation and tests"
```

---

### Task 2: MDX pipeline, PaperLayout, citations, ending and print rule

**Files:**
- Modify: `package.json`, `package-lock.json` (dependencies)
- Modify: `next.config.ts`
- Create: `src/mdx-components.tsx`
- Create: `src/components/papers/PaperLayout.tsx`
- Create: `src/components/papers/PaperEnding.tsx`
- Create: `src/components/papers/Cite.tsx`
- Create: `src/components/papers/metadata.ts`
- Create: `src/app/reference/papers/stars-digital-measurement/page.mdx` (skeleton only; Task 4 writes the text)
- Modify: `src/app/globals.css` (append the print block)

**Interfaces:**
- Consumes (Task 1): `getPaper`, `formatPaperDate`, `AREA_LABELS`, `Paper`.
- Consumes (existing):
  - `ContactCTA({ location })`
  - `PageAnalytics({ page })`
  - `Nav`, `Footer`
  - `REVIEWS`, `OTHER` from `@/lib/engagements`
  - `PERSON.name` from `@/lib/profile`
- Produces:
  - `PaperLayout({ slug, children }: { slug: string; children: React.ReactNode })`. It throws `Error('Unknown paper: <slug>')` when the slug is not in the registry, so the build fails rather than rendering an empty paper.
  - `paperMetadata(slug: string): Metadata`, in `src/components/papers/metadata.ts`. It returns:
    - `title: paper.title`
    - `description: paper.abstract`
    - `alternates.canonical: /reference/papers/<slug>`
    - `openGraph: { type: 'article', publishedTime: paper.published, authors: [PERSON.name] }`
  - `Cite({ n }: { n: number })`. It renders `<sup><a href="#source-n">[n]</a></sup>`, available in MDX without an import.
  - `PaperEnding({ paper }: { paper: Paper })`.
  - The page convention, which every paper follows:
    ```mdx
    import PaperLayout from '@/components/papers/PaperLayout'
    import { paperMetadata } from '@/components/papers/metadata'
    export const metadata = paperMetadata('<slug>')
    export default function Layout({ children }) { return <PaperLayout slug="<slug>">{children}</PaperLayout> }
    ```

- [ ] **Step 1: Install the dependencies**

Run:
```bash
npm install @next/mdx @mdx-js/loader @mdx-js/react && npm install -D @types/mdx
```
Expected: installs with no peer-dependency errors.

- [ ] **Step 2: Wire up MDX**
  - Wrap the existing config in `next.config.ts` with `createMDX()` from `@next/mdx`. Pass no remark or rehype plugins: Turbopack needs serializable options, and none are needed.
  - Add `pageExtensions: ['ts', 'tsx', 'md', 'mdx']`.
  - Keep `turbopack.root`, the headers, redirects and rewrites unchanged.

- [ ] **Step 3: Write `src/mdx-components.tsx`**
  - Export `useMDXComponents(components)`. It maps `h2`, `h3`, `p`, `ul`, `ol`, `li`, `a`, `blockquote`, `table`, `th`, `td`, `code` and `pre` to MONO-styled elements, and registers `Cite`.
  - `h2` gets an `id` slugified from its text, so sections can be linked.
  - Wrap `table` in `<div className="min-w-0 overflow-x-auto">`. Give `pre` `overflow-x-auto`.
  - Body text uses `.measure` width and `text-fg-2`; headings use `text-fg`.
  - External links (`http…`) get `rel="noopener noreferrer"`.

- [ ] **Step 4: Write `Cite`, `PaperEnding` and `paperMetadata`**

`PaperEnding` renders:
- the label "Work with me";
- the engagement's `name`, `forWho`, `duration` and `price`;
- a link to `/consulting#<engagementId>`;
- `<ContactCTA location={`paper:${paper.slug}`} />`.

Look the engagement up in `[...REVIEWS, ...OTHER]`. If it is missing, throw (the Task 1 test already prevents this).

- [ ] **Step 5: Write `PaperLayout`**

Order of the page:
1. `<PageAnalytics page={`paper:${slug}`} />`
2. `Nav`, wrapped in `print:hidden`
3. header:
   - `AREA_LABELS[area]` as a `.label`
   - h1 title
   - subtitle
   - the byline: `By {PERSON.name} · Published {formatPaperDate(published)} · Sources checked {formatPaperDate(checked)}`
   - the abstract in a `.chip`
4. `<article className="paper">{children}</article>`
5. `<section className="paper-sources">`: an `<ol>` of sources, each `<li id={`source-${n}`}>` showing title, publisher, the link, and "accessed <date>"
6. `PaperEnding`
7. `Footer`, wrapped in `print:hidden`

Use the site's existing two-column grid (`md:grid-cols-[8.5rem_minmax(0,1fr)]`) with `min-w-0` on every column. No `.reveal`.

- [ ] **Step 6: Append the print block to `globals.css`**

```css
/* Papers print as documents: dark on white, no chrome. A print rule, not a light theme. */
@media print {
  body:has(.paper) { background: #fff !important; color: #111 !important; }
  body:has(.paper) * { color: #111 !important; background: transparent !important; border-color: #bbb !important; box-shadow: none !important; }
  .paper-sources a[href^="http"]::after { content: " (" attr(href) ")"; word-break: break-all; }
  .paper h2, .paper h3 { break-after: avoid; }
}
```

- [ ] **Step 7: Create the skeleton paper page**
  - Write the convention block for `stars-digital-measurement`.
  - Add five `##` headings, matching Task 4's outline, each with one placeholder paragraph and one `<Cite n={1} />`.

- [ ] **Step 8: Verify it renders**

Run: `npm test && npm run dev`. Then:
```bash
curl -s localhost:3000/reference/papers/stars-digital-measurement | grep -c 'source-1'
```
Expected: all 13 tests pass, and the count is 2 or more (the citation link and the source list item).

- [ ] **Step 9: Typecheck, lint, commit**

Run: `npm run typecheck && npm run lint`. Expected: the bars in Global Constraints.

```bash
git add -A && git commit -m "papers: MDX pipeline, PaperLayout, citations, offer ending, print rule"
```

---

### Task 3: Papers index, shelf on /reference, sitemap, and claims check for MDX

**Files:**
- Create: `src/app/reference/papers/page.tsx`
- Modify: `src/app/reference/page.tsx` (add the shelf section between the hero and the first track)
- Modify: `src/app/sitemap.ts`
- Modify: `scripts/check-claims.mjs`

**Interfaces:**
- Consumes (Task 1): `papersNewestFirst`, `formatPaperDate`, `AREA_LABELS`.

- [ ] **Step 1: Write the papers index page**

`/reference/papers` is a server component using Nav, Footer, `PageAnalytics page="papers"`, and the existing SHELL and grid pattern from `/reference`.
- Hero: label "Papers", h1 "Papers", and one sentence: "Free, sourced and written from practice. No sign-up."
- Then one row per paper, from `papersNewestFirst()`: area label, title linked to the paper, date, and abstract.
- Metadata: title "Papers", plus a description.

- [ ] **Step 2: Add the shelf to /reference**

Add a section labelled `00 / Papers` above `01 / Agents`. It shows the newest three papers using the existing `Card` component (`kind`: area label) and a link to "All papers". Edit the hero line "No signup, no gate." only if it no longer reads correctly; it should still hold.

- [ ] **Step 3: Update the sitemap**

Add `/reference/papers` (priority 0.8, monthly). Add each paper (priority 0.8, monthly) with `lastModified: new Date(paper.checked)`.

- [ ] **Step 4: Extend the claims check**
  - Change the file filter in `scripts/check-claims.mjs` to `/\.(tsx?|mjs|js|mdx)$/`.
  - Add the rule `[/\bSOW ?\d+\b|prepared (by [^.]* )?for NCQA/i, 'Client deliverable; papers use public sources only']`.

- [ ] **Step 5: Verify**

Run: `npm run check:claims && npm test && npm run typecheck && npm run lint`.
Expected: `check-claims: ok`, all tests pass, and the bars in Global Constraints.

Then:
```bash
curl -s localhost:3000/reference | grep -c 'stars-digital-measurement'
curl -s localhost:3000/sitemap.xml | grep -c 'reference/papers'
```
Expected: 1 or more, and 2 or more.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "papers: index, /reference shelf, sitemap, claims check covers MDX"
```

---

### Task 4: Write the Stars paper from public sources

**Files:**
- Modify: `src/app/reference/papers/stars-digital-measurement/page.mdx`
- Modify: `src/lib/papers.ts` (the paper's final title, subtitle, abstract, dates and sources)

**Interfaces:**
- Consumes (Tasks 1–2): the page convention, `<Cite n />`, and the registry `sources` array (numbers must match the citations).

**Reader:** a health plan quality or Stars lead.

**Length:** about 2,500–3,500 words.

**Working title** (refine, keep the substance): "Star Ratings and the move to digital measurement: what a health plan can check before the numbers are final".

- [ ] **Step 1: Collect the sources.** Fetch each source and record title, publisher, URL and access date. Use the current year's edition and name the year in the text.
  - CMS Medicare Part C and D Star Ratings Technical Notes (measure list, weights, cut-point method).
  - CMS Star Ratings data and fact sheet for the current year.
  - The CY2027 Advance Notice and the CY2027 Rate Announcement (Star Ratings sections). A public copy of the Advance Notice is at `~/Documents/Areas/FHIR-Healthcare/Advanced_Notice_CY27_January_2026_1769610587.pdf`. Cite the cms.gov URL, not the local file.
  - NCQA's public pages on digital HEDIS and ECDS reporting (timeline and what moves to digital).
  - CMS/eCQI public material on digital quality measures and FHIR.
  - `openquality.us` (for what Open Quality ships: CMS eCQM packages, not HEDIS).

  Any figure that cannot be traced to one of these, or to another primary public source, stays out of the paper.

- [ ] **Step 2: Write the paper to this outline.** Each `##` is one section.
  1. **What a Star Rating is built from.** The measure sources (HEDIS, CAHPS, HOS, Part D, administrative), how weights and cut points work, and what changed this year. All of it is cited.
  2. **What is changing in how the measures are produced.** NCQA's move to digital HEDIS and ECDS, and the FHIR and CQL basis. Give the dates as the sources state them.
  3. **Where plan numbers go wrong.** Data source coverage, supplemental data, value set versions, measurement period and attribution. Facts are cited. Judgment is clearly first person ("In my experience…"), with no invented percentages.
  4. **What a plan can check in its own data now.** A concrete checklist a quality team can run before submission.
  5. **Where this leaves a quality team.** A short close.

  The `measure-review` ending renders after the text from the registry. Do not write a sales paragraph in the body.

- [ ] **Step 3: Update the registry.** Set the final title, subtitle, abstract and `sources` (numbered in order of first citation). Set `published` and `checked` to the writing date.

- [ ] **Step 4: Check the prose.** Invoke the `anti-slop-writing` skill and run its linter on the MDX text. Fix every flagged item. Confirm there are no em dashes:
  ```bash
  grep -c '—' src/app/reference/papers/stars-digital-measurement/page.mdx
  ```
  Expected: 0.

- [ ] **Step 5: Check the links.**
  ```bash
  node --experimental-strip-types -e "import('./src/lib/papers.ts').then(m=>m.PAPERS.flatMap(p=>p.sources).forEach(s=>console.log(s.url)))" | while read u; do echo "$(curl -sL -o /dev/null -w '%{http_code}' "$u") $u"; done
  ```
  Expected: every line starts with `200`. Then, for each cited figure, open its source and confirm the figure appears there.

- [ ] **Step 6: Verify and commit**

Run: `npm test && npm run check:claims && npm run typecheck && npm run lint`. Expected: all pass, at the bars in Global Constraints.

```bash
git add -A && git commit -m "papers: Star Ratings and digital measurement, from public sources"
```

---

### Task 5: Verify end to end, update CLAUDE.md, open the PR

**Files:**
- Modify: `CLAUDE.md`. In Commands, add `npm test` (Node's built-in runner; the registry tests) and replace the "There is no test runner" sentence to match. Add a short "Papers" subsection under Positioning covering:
  - where papers live and the page convention;
  - that the registry is the source of truth;
  - the public-sources and no-client-material rules;
  - that Gene approves each paper's text before merge.

- [ ] **Step 1: Check the content is in the server HTML.** With the dev server running:
  ```bash
  curl -s localhost:3000/reference/papers/stars-digital-measurement | grep -o '<h2[^>]*>[^<]*' | wc -l
  ```
  Expected: 5 or more (the five sections), and the sources list present. Search for `id="source-`.

- [ ] **Step 2: Check it on screen.** Use the Chrome tools (`mcp__claude-in-chrome__*`; Playwright MCP was down on 2026-12-14). Take screenshots of the paper at 1280px and 375px width, and of `/reference/papers` and `/reference`.

  Expected:
  - no horizontal page scroll at 375px;
  - tables scroll inside their own box;
  - no blank sections;
  - `Book a call` and the email link visible at the end.

- [ ] **Step 3: Check print.**
  ```bash
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-pdf-header-footer --print-to-pdf="$SCRATCH/paper.pdf" http://localhost:3000/reference/papers/stars-digital-measurement
  pdftotext "$SCRATCH/paper.pdf" - | grep -c 'https://'
  pdftoppm -png -r 50 -f 1 -l 1 "$SCRATCH/paper.pdf" "$SCRATCH/p1"
  ```
  `$SCRATCH` is the session scratchpad.

  Expected:
  - the URL count is at least the number of sources;
  - the first-page PNG shows dark text on white;
  - no nav chip and no footer.

- [ ] **Step 4: Check the booking page.** Open `PERSON.bookingUrl` with the Chrome tools and read the page text. Expected: at least one bookable time is listed. If it says "No available times", stop and tell Gene before release.

- [ ] **Step 5: Run the production build.** Stop the dev server first, because the build clobbers `.next`.

  Run: `npm run build`. Expected: the build succeeds and lists `/reference/papers` and `/reference/papers/stars-digital-measurement` as static routes.

- [ ] **Step 6: Commit, push, open the PR**
  ```bash
  git add CLAUDE.md && git commit -m "docs: papers rules and test command in CLAUDE.md"
  git push -u origin papers/phase-1
  gh pr create --title "Papers, phase 1: template, index and the Stars paper" --body "<summary; link the spec and plan; list sources; note Gene must approve the paper text before merge>"
  ```
  Expected: the PR URL is printed, and the Vercel preview passes.

- [ ] **Step 7: Gene reviews the paper on the preview URL.** Do not merge until Gene approves the text and says to merge.
