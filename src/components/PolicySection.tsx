import { useState } from 'react';
import { POLICY_DOCUMENTS, SITE_INFO } from '../data/site';

type PolicyId = (typeof POLICY_DOCUMENTS)[number]['id'];

export function PolicySection() {
  const [activeId, setActiveId] = useState<PolicyId>('privacy');
  const activeDoc = POLICY_DOCUMENTS.find((doc) => doc.id === activeId) ?? POLICY_DOCUMENTS[0];

  return (
    <section id="privacy" className="scroll-mt-20 border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
              Policies &amp; transparency
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Clear documentation covering data handling, deletion requests, and standard terms for
              all Android apps and games published by {SITE_INFO.legalName}.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Legal and policy documents"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
          >
            {POLICY_DOCUMENTS.map((doc) => {
              const isSelected = doc.id === activeId;
              return (
                <button
                  key={doc.id}
                  id={`tab-${doc.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`panel-${doc.id}`}
                  onClick={() => setActiveId(doc.id)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {doc.label}
                </button>
              );
            })}
          </div>
        </div>

        <article
          id={`panel-${activeDoc.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeDoc.id}`}
          className="mt-10 rounded-xl border border-slate-200 bg-white p-6 md:p-10"
        >
          <div className="border-b border-slate-200 pb-6">
            <h3 className="text-2xl font-bold tracking-tight text-slate-900">{activeDoc.title}</h3>
            <p className="mt-1.5 text-sm text-slate-500">
              Effective Date: {activeDoc.effectiveDate}
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              {SITE_INFO.legalName}
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
              {activeDoc.intro}
            </p>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {activeDoc.sections.map((section) => (
              <div key={section.heading}>
                <h4 className="text-base font-semibold text-slate-900">{section.heading}</h4>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-2 text-sm leading-relaxed text-slate-600">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
