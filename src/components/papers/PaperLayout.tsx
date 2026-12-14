import type { ReactNode } from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import PageAnalytics from '@/components/PageAnalytics';
import PaperEnding from './PaperEnding';
import { AREA_LABELS, formatPaperDate, getPaper } from '@/lib/papers';
import { PERSON } from '@/lib/profile';

const SHELL = 'mx-auto max-w-[84rem] px-4 sm:px-6';

export default function PaperLayout({ slug, children }: { slug: string; children: ReactNode }) {
  const paper = getPaper(slug);
  if (!paper) throw new Error(`Unknown paper: ${slug}`);

  return (
    <div className="min-h-screen bg-bg">
      <PageAnalytics page={`paper:${slug}`} />
      <div className="print:hidden">
        <Nav />
      </div>

      <header className={`${SHELL} pb-10 pt-14 md:pt-20`}>
        <div className="grid min-w-0 gap-8 md:grid-cols-[8.5rem_minmax(0,1fr)] md:gap-12">
          <p className="label label-bright md:pt-3">{AREA_LABELS[paper.area]}</p>
          <div className="min-w-0">
            <h1 className="max-w-[52rem] text-display tracking-tight text-fg">{paper.title}</h1>
            <p className="measure mt-5 text-lg leading-relaxed text-fg-2">{paper.subtitle}</p>
            <p className="label mt-6">
              By {PERSON.name} · Published {formatPaperDate(paper.published)} · Sources checked{' '}
              {formatPaperDate(paper.checked)}
            </p>
            <div className="chip measure mt-8 p-5">
              <p className="text-base leading-relaxed text-fg-2">{paper.abstract}</p>
            </div>
          </div>
        </div>
      </header>

      <div className={`${SHELL} pb-20`}>
        <div className="grid min-w-0 gap-8 md:grid-cols-[8.5rem_minmax(0,1fr)] md:gap-12">
          <div aria-hidden="true" className="hidden md:block" />
          <div className="min-w-0">
            <article className="paper min-w-0">{children}</article>

            <section className="paper-sources mt-16 min-w-0 border-t border-line pt-8">
              <h2 className="text-2xl font-medium tracking-tight text-fg">Sources</h2>
              <ol className="mt-5 min-w-0 space-y-4 text-sm leading-relaxed text-fg-2">
                {paper.sources.map((s) => (
                  <li key={s.n} id={`source-${s.n}`} className="min-w-0 scroll-mt-24">
                    [{s.n}] {s.title}. {s.publisher}.{' '}
                    <a
                      href={s.url}
                      rel="noopener noreferrer"
                      className="break-all text-fg underline decoration-line-3 underline-offset-4 hover:decoration-fg"
                    >
                      {s.url}
                    </a>
                    , accessed {formatPaperDate(s.accessed)}.
                  </li>
                ))}
              </ol>
            </section>

            <PaperEnding paper={paper} />
          </div>
        </div>
      </div>

      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
