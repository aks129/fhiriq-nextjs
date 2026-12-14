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
    title: 'Working title: Stars and digital quality measurement',
    subtitle: 'Working subtitle, replaced when the paper is written',
    area: 'stars',
    published: '2026-12-14',
    checked: '2026-12-14',
    abstract: 'Working abstract, replaced when the paper is written.',
    ending: { kind: 'offer', engagementId: 'measure-review' },
    sources: [
      {
        n: 1,
        title: 'Part C and D Performance Data',
        publisher: 'Centers for Medicare & Medicaid Services',
        url: 'https://www.cms.gov/medicare/health-drug-plans/part-c-d-performance-data',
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
