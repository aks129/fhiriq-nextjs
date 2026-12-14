// Registry of white papers. No runtime imports: Node runs this file directly
// with type stripping in tests/papers.test.mjs.

export type PaperArea =
  | 'stars'
  | 'ai-on-fhir'
  | 'interoperability'
  | 'provider-data'
  | 'pharmacy'
  | 'consumer-gaps';

export const AREA_LABELS: Record<PaperArea, string> = {
  stars: 'Health plan quality and Stars',
  'ai-on-fhir': 'AI on FHIR data',
  interoperability: 'Interoperability assessments',
  'provider-data': 'Provider data and credentialing',
  pharmacy: 'Pharmacy data and analytics',
  'consumer-gaps': 'Consumer gaps in care',
};

export type PaperSource = {
  n: number;
  title: string;
  publisher: string;
  url: string;
  /** YYYY-MM-DD */
  accessed: string;
};

export type PaperEnding = { kind: 'offer'; engagementId: string };

export type Paper = {
  slug: string;
  title: string;
  subtitle: string;
  area: PaperArea;
  /** YYYY-MM-DD */
  published: string;
  /** YYYY-MM-DD, last date the sources were checked */
  checked: string;
  abstract: string;
  ending: PaperEnding;
  sources: PaperSource[];
};

export const PAPERS: Paper[] = [
  {
    slug: 'stars-digital-measurement',
    title: 'Star Ratings and the move to digital measurement: what a health plan can check before the numbers are final',
    subtitle:
      'How CMS built the 2027 Star Ratings, what NCQA\'s move to ECDS and digital HEDIS changes, and what a quality team can check before submitting measurement year 2026 data.',
    area: 'stars',
    published: '2026-12-14',
    checked: '2026-12-14',
    abstract:
      'Two weight-3 Star measures, Controlling Blood Pressure and Blood Sugar Controlled, rest on HEDIS measures that NCQA proposes to move to ECDS-only reporting in measurement year 2029. I explain what that changes and what a plan can check now.',
    ending: { kind: 'offer', engagementId: 'measure-review' },
    sources: [
      {
        n: 1,
        title: '2027 Medicare Advantage and Part D Star Ratings (fact sheet, October 8, 2026)',
        publisher: 'Centers for Medicare & Medicaid Services',
        url: 'https://www.cms.gov/files/document/2027-star-ratings-fact-sheet.pdf',
        accessed: '2026-12-14',
      },
      {
        n: 2,
        title: 'Medicare 2027 Part C & D Star Ratings Technical Notes (last updated November 4, 2026)',
        publisher: 'Centers for Medicare & Medicaid Services',
        url: 'https://www.cms.gov/files/document/2027-star-ratings-technical-notes.pdf',
        accessed: '2026-12-14',
      },
      {
        n: 3,
        title: 'Advance Notice of Methodological Changes for Calendar Year (CY) 2027 for Medicare Advantage Capitation Rates and Part C and Part D Payment Policies (January 26, 2026), Attachment VI',
        publisher: 'Centers for Medicare & Medicaid Services',
        url: 'https://www.cms.gov/files/document/2027-advance-notice.pdf',
        accessed: '2026-12-14',
      },
      {
        n: 4,
        title: 'Announcement of Calendar Year (CY) 2027 Medicare Advantage Capitation Rates and Part C and Part D Payment Policies (April 6, 2026), Attachment VI',
        publisher: 'Centers for Medicare & Medicaid Services',
        url: 'https://www.cms.gov/files/document/2027-announcement.pdf',
        accessed: '2026-12-14',
      },
      {
        n: 5,
        title: 'HEDIS Electronic Clinical Data Systems (ECDS) Reporting',
        publisher: 'National Committee for Quality Assurance',
        url: 'https://www.ncqa.org/resources/hedis-electronic-clinical-data-systems-ecds-reporting/',
        accessed: '2026-12-14',
      },
      {
        n: 6,
        title: 'ECDS Webpage Frequently Asked Questions',
        publisher: 'National Committee for Quality Assurance',
        url: 'https://www.ncqa.org/hedis/ecds-frequently-asked-questions/',
        accessed: '2026-12-14',
      },
      {
        n: 7,
        title: 'Digital HEDIS',
        publisher: 'National Committee for Quality Assurance',
        url: 'https://www.ncqa.org/programs/data-and-information-technology/digital-hedis/',
        accessed: '2026-12-14',
      },
      {
        n: 8,
        title: 'dQMs: About dQMs',
        publisher: 'eCQI Resource Center',
        url: 'https://ecqi.healthit.gov/dqm/about-dqms',
        accessed: '2026-12-14',
      },
      {
        n: 9,
        title: 'FHIR: About',
        publisher: 'eCQI Resource Center',
        url: 'https://ecqi.healthit.gov/fhir/about',
        accessed: '2026-12-14',
      },
      {
        n: 10,
        title: 'Open Quality: an open corpus of healthcare quality measures',
        publisher: 'FHIR IQ',
        url: 'https://openquality.us/',
        accessed: '2026-12-14',
      },
      {
        n: 11,
        title: 'HEDIS MY 2026 Volume 2 Technical Update, introductory letter (March 31, 2026)',
        publisher: 'National Committee for Quality Assurance',
        url: 'https://wpcdn.ncqa.org/www-prod/wp-content/uploads/HEDIS-MY-2026-Volume_2_Technical-Update-Intro-Letter.pdf',
        accessed: '2026-12-14',
      },
      {
        n: 12,
        title: 'HEDIS 2026 Data Submission Timeline (MY 2026)',
        publisher: 'National Committee for Quality Assurance',
        url: 'https://www.ncqa.org/hedis/data-submission/hedis-data-submission-timeline/',
        accessed: '2026-12-14',
      },
      {
        n: 13,
        title: 'HEDIS MY 2026 Audit Timeline',
        publisher: 'National Committee for Quality Assurance',
        url: 'https://wpcdn.ncqa.org/www-prod/wp-content/uploads/HEDIS-MY2026-Audit-Timeline.pdf',
        accessed: '2026-12-14',
      },
    ],
  },
];

export function getPaper(slug: string): Paper | undefined {
  return PAPERS.find((p) => p.slug === slug);
}

export function papersNewestFirst(): Paper[] {
  return [...PAPERS].sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : 0));
}

export function formatPaperDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export function paperProblems(papers: Paper[], engagementIds: string[]): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const p of papers) {
    const id = p.slug;
    if (!SLUG_RE.test(p.slug)) out.push(`${id}: slug must be lowercase words joined by hyphens`);
    if (seen.has(p.slug)) out.push(`${id}: duplicate slug`);
    seen.add(p.slug);
    for (const f of ['title', 'subtitle', 'abstract'] as const) {
      if (!p[f] || !p[f].trim()) out.push(`${id}: ${f} is empty`);
    }
    if (!DATE_RE.test(p.published)) out.push(`${id}: published must be YYYY-MM-DD`);
    if (!DATE_RE.test(p.checked)) out.push(`${id}: checked must be YYYY-MM-DD`);
    if (DATE_RE.test(p.published) && DATE_RE.test(p.checked) && p.checked < p.published) {
      out.push(`${id}: checked is before published`);
    }
    if (p.sources.length === 0) out.push(`${id}: needs at least one source`);
    p.sources.forEach((s, i) => {
      if (s.n !== i + 1) out.push(`${id}: source numbers must run 1..${p.sources.length} in order (got ${s.n} at position ${i + 1})`);
      if (!s.url.startsWith('https://')) out.push(`${id}: source ${s.n} url must start with https://`);
      if (!DATE_RE.test(s.accessed)) out.push(`${id}: source ${s.n} accessed must be YYYY-MM-DD`);
    });
    if (p.ending.kind === 'offer' && !engagementIds.includes(p.ending.engagementId)) {
      out.push(`${id}: unknown engagement "${p.ending.engagementId}"`);
    }
  }
  return out;
}

const CITE_RE = /<Cite\s+n=\{(\d+)\}\s*\/>/g;

/** Checks a paper's MDX: every <Cite n={k} /> is well formed and in 1..sourceCount, and every source is cited. */
export function citeProblems(mdx: string, sourceCount: number): string[] {
  const out: string[] = [];
  const cited = new Set<number>();
  for (const m of mdx.matchAll(CITE_RE)) cited.add(Number(m[1]));
  const strict = [...mdx.matchAll(CITE_RE)].length;
  const loose = (mdx.match(/<Cite\b/g) ?? []).length;
  if (loose !== strict) out.push(`${loose - strict} <Cite> tag(s) not in the form <Cite n={k} />`);
  for (const k of cited) {
    if (k < 1 || k > sourceCount) out.push(`cites [${k}], but sources run 1..${sourceCount}`);
  }
  for (let n = 1; n <= sourceCount; n++) {
    if (!cited.has(n)) out.push(`source ${n} is never cited`);
  }
  return out;
}
