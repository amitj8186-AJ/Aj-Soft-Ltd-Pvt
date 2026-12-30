import { ArrowUpRight } from 'lucide-react';
import { FEATURED_APP, SITE_INFO } from '../data/site';
import { MediaFrame } from './MediaFrame';

export function AppsSection() {
  return (
    <section id="apps" className="scroll-mt-20 border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
            Apps &amp; games on Google Play
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Explore featured work published under {SITE_INFO.legalName} and reach our team anytime
            for bug reports, compatibility notes, or feature feedback.
          </p>
        </div>

        <article className="mt-12 grid items-stretch gap-8 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-6 md:grid-cols-12 md:gap-10 md:p-8">
          <div className="md:col-span-6">
            <MediaFrame
              src={SITE_INFO.featuredAppImage}
              alt="Miniature colorful vehicles arranged on a sunlit city intersection parking puzzle board"
              aspectClassName="aspect-[4/3] md:h-full"
            />
          </div>

          <div className="flex flex-col justify-center md:col-span-6">
            <p className="text-xs font-medium text-slate-500">
              {FEATURED_APP.category}
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              {FEATURED_APP.platform}
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {FEATURED_APP.name}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-slate-600">{FEATURED_APP.summary}</p>

            <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200 text-sm leading-relaxed text-slate-700">
              {FEATURED_APP.highlights.map((highlight) => (
                <li key={highlight} className="py-2.5">
                  {highlight}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={`mailto:${SITE_INFO.supportEmail}?subject=${encodeURIComponent(
                  `Support Inquiry: ${FEATURED_APP.name}`,
                )}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors duration-150 hover:bg-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                App Support &amp; Feedback
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
