import { ArrowDownRight } from 'lucide-react';
import { SITE_INFO } from '../data/site';
import { MediaFrame } from './MediaFrame';

export function HeroSection() {
  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 pt-10 pb-14 md:py-20 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-blue-700">
              Android Apps &amp; Mobile Games · India
            </p>
            <h1 className="mt-4 max-w-lg text-[clamp(2.1rem,3.4vw,3.05rem)] font-bold leading-[1.1] tracking-tight text-slate-900 [text-wrap:balance]">
              Reliable Android apps and casual games built for everyday play.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-600 md:text-lg">
              AJ SOFT SOLUTIONS develops and publishes lightweight Android utilities and puzzle
              games on Google Play, backed by transparent privacy practices and direct user support.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#apps"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Explore Our Apps
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#privacy"
                className="inline-flex min-h-[44px] items-center text-sm font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors duration-150 hover:text-slate-900 hover:decoration-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
              >
                Read Privacy Policy
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <MediaFrame
              src={SITE_INFO.heroImage}
              alt="AJ Soft Solutions software development desk with laptop and Android smartphone"
              aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px]"
              priority
            />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium text-slate-500">Registered Organization</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{SITE_INFO.legalName}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Location</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">{SITE_INFO.locationShort}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Direct Support</p>
            <a
              href={`mailto:${SITE_INFO.supportEmail}`}
              className="mt-1 block text-sm font-semibold text-blue-700 hover:underline underline-offset-4"
            >
              {SITE_INFO.supportEmail}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
