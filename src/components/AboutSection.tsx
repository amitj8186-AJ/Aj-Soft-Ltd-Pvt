import { CAPABILITIES, SITE_INFO } from '../data/site';
import { MediaFrame } from './MediaFrame';

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24 lg:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
                Independent studio focused on clarity and reliability
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                We believe good mobile software should open quickly, respect your device storage,
                and stay honest about how it handles data. Every release from {SITE_INFO.brandName}{' '}
                is tested for day-to-day Android stability before reaching Google Play.
              </p>
            </div>

            <MediaFrame
              src={SITE_INFO.studioImage}
              alt="Android smartphones and design notebook arranged on a stone studio desk"
              aspectClassName="aspect-[4/3]"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {CAPABILITIES.map((item) => (
                <article key={item.number} className="py-8 first:pt-6 last:pb-6">
                  <div className="grid gap-3 sm:grid-cols-12 sm:gap-6">
                    <span className="font-mono text-sm font-medium tabular-nums text-blue-700 sm:col-span-2">
                      {item.number}.
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-base leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
