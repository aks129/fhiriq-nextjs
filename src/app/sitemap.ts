import { MetadataRoute } from 'next';
import { SITE_URL as BASE } from '@/lib/profile';
import { PAPERS } from '@/lib/papers';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE,                          changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${BASE}/podcast`,             changeFrequency: 'daily',   priority: 0.9 },
    { url: `${BASE}/blog`,                changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/about`,               changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/lab`,                 changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/media-kit`,           changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/workshop`,            changeFrequency: 'weekly',  priority: 0.7 },
    { url: `${BASE}/builders`,            changeFrequency: 'weekly',  priority: 0.7 },
    // The reference desk is the discovery surface competitors do not have,
    // so it and the agent guide are ranked with the primary content.
    { url: `${BASE}/reference`,           changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/reference/papers`,    changeFrequency: 'monthly', priority: 0.8 },
    ...PAPERS.map((p) => ({
      url: `${BASE}/reference/papers/${p.slug}`,
      lastModified: new Date(p.checked),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${BASE}/agentguide`,          changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/consulting`,          changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/architectures`,       changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/cqlguide`,            changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/mappingguide`,        changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/profilingguide`,      changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/contact`,             changeFrequency: 'yearly',  priority: 0.4 },
    { url: `${BASE}/privacy`,             changeFrequency: 'yearly',  priority: 0.2 },
  ];
}
