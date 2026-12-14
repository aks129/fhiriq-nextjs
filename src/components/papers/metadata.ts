import type { Metadata } from 'next';
import { getPaper } from '@/lib/papers';
import { PERSON } from '@/lib/profile';

export function paperMetadata(slug: string): Metadata {
  const paper = getPaper(slug);
  if (!paper) throw new Error(`Unknown paper: ${slug}`);
  return {
    title: paper.title,
    description: paper.abstract,
    alternates: { canonical: `/reference/papers/${slug}` },
    openGraph: {
      type: 'article',
      publishedTime: paper.published,
      authors: [PERSON.name],
    },
  };
}
