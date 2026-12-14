import Link from 'next/link';
import ContactCTA from '@/components/ContactCTA';
import { OTHER, REVIEWS } from '@/lib/engagements';
import type { Paper } from '@/lib/papers';
import { PERSON, SITE_URL } from '@/lib/profile';

export default function PaperEnding({ paper }: { paper: Paper }) {
  const engagement = [...REVIEWS, ...OTHER].find((e) => e.id === paper.ending.engagementId);
  if (!engagement) {
    throw new Error(`Unknown engagement "${paper.ending.engagementId}" for paper ${paper.slug}`);
  }
  return (
    <section className="chip mt-16 min-w-0 p-6 md:p-8 print:break-inside-avoid">
      <p className="label label-bright">Work with me</p>
      <h2 className="mt-4 text-xl font-medium tracking-tight text-fg">{engagement.name}</h2>
      <p className="measure mt-3 text-base leading-relaxed text-fg-2">{engagement.forWho}</p>
      <p className="label mt-4">
        {engagement.duration} · {engagement.price}
      </p>
      <p className="mt-4 text-sm">
        <Link href={`/consulting#${engagement.id}`} className="text-fg underline decoration-line-3 underline-offset-4 hover:decoration-fg">
          Scope and deliverables
        </Link>
      </p>
      <div className="mt-6 print:hidden">
        <ContactCTA location={`paper:${paper.slug}`} />
      </div>
      <p className="mt-6 hidden text-sm print:block">
        Contact {PERSON.email}. This paper: {SITE_URL}/reference/papers/{paper.slug}
      </p>
    </section>
  );
}
