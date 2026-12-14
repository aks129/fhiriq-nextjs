import type { Metadata } from 'next';
import { getPaper } from '@/lib/papers';
import { PERSON } from '@/lib/profile';

// Next merges metadata shallowly: a page-level openGraph or twitter object
// replaces the root one, so every field the root layout sets is repeated here.
const OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'FHIR IQ: free implementation reference for AI agents on FHIR and digital quality measures',
};

export function paperMetadata(slug: string): Metadata {
  const paper = getPaper(slug);
  if (!paper) throw new Error(`Unknown paper: ${slug}`);
  const url = `/reference/papers/${slug}`;
  return {
    title: paper.title,
    description: paper.abstract,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      locale: 'en_US',
      url,
      siteName: 'FHIR IQ',
      title: paper.title,
      description: paper.abstract,
      publishedTime: paper.published,
      authors: [PERSON.name],
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: paper.title,
      description: paper.abstract,
      images: [OG_IMAGE.url],
    },
  };
}
