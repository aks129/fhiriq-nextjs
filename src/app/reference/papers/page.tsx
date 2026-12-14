import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import PageAnalytics from '@/components/PageAnalytics';
import { papersNewestFirst, formatPaperDate, AREA_LABELS } from '@/lib/papers';

export const metadata: Metadata = {
  title: 'Papers',
  description:
    'Free, sourced papers on FHIR, digital quality measurement and health plan data, written from practice. No sign-up.',
};

const SHELL = 'mx-auto max-w-[84rem] px-4 sm:px-6';

export default function PapersIndexPage() {
  const papers = papersNewestFirst();
  return (
    <div className="min-h-screen bg-bg">
      <PageAnalytics page="papers" />
      <Nav />

      <section className={`${SHELL} pb-14 pt-14 md:pb-20 md:pt-20`}>
        <div className="grid min-w-0 gap-8 md:grid-cols-[8.5rem_minmax(0,1fr)] md:gap-12">
          <p className="label label-bright md:pt-3">Papers</p>
          <div className="min-w-0">
            <h1 className="max-w-[52rem] text-display tracking-tight text-fg">
              Papers
            </h1>
            <p className="measure mt-6 text-lg leading-relaxed text-fg-2">
              Free, sourced and written from practice. No sign-up.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className={`${SHELL} py-16 md:py-24`}>
          <ul className="min-w-0">
            {papers.map((p) => (
              <li
                key={p.slug}
                className="grid min-w-0 gap-4 border-b border-line py-8 first:pt-0 md:grid-cols-[8.5rem_minmax(0,1fr)] md:gap-12"
              >
                <div className="min-w-0">
                  <p className="label label-bright">{AREA_LABELS[p.area]}</p>
                  <p className="label mt-2">{formatPaperDate(p.published)}</p>
                </div>
                <div className="min-w-0">
                  <h2 className="text-title tracking-tight text-fg">
                    <Link
                      href={`/reference/papers/${p.slug}`}
                      className="transition-colors hover:text-fg-2"
                    >
                      {p.title}
                    </Link>
                  </h2>
                  <p className="measure-tight mt-3 text-base leading-relaxed text-fg-2">
                    {p.abstract}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Footer />
    </div>
  );
}
