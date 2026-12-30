import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { SITE_INFO } from '../data/site';
import {
  buildMailtoUrl,
  hasValidationErrors,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/contact';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  topic: 'App Support',
  message: '',
};

const TOPIC_OPTIONS = ['App Support', 'Bug Report', 'Privacy or Data Deletion', 'General Inquiry'];

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);

    if (hasValidationErrors(nextErrors)) {
      setPreparedMailto(null);
      return;
    }

    const url = buildMailtoUrl(SITE_INFO.supportEmail, values);
    setPreparedMailto(url);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.supportEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
              Contact &amp; support
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Questions about an app, a bug report, or a privacy request? Reach out directly using
              the details below or draft your message in the form.
            </p>

            <dl className="mt-8 space-y-6 border-t border-slate-200 pt-8 text-sm">
              <div>
                <dt className="font-medium text-slate-500">Organization Name</dt>
                <dd className="mt-1 font-semibold text-slate-900">{SITE_INFO.legalName}</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500">Support Email</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${SITE_INFO.supportEmail}`}
                    className="font-semibold text-blue-700 hover:underline underline-offset-4"
                  >
                    {SITE_INFO.supportEmail}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy email
                      </>
                    )}
                  </button>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500">Registered Address</dt>
                <dd className="mt-1 leading-relaxed text-slate-700">
                  {SITE_INFO.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500">Response Time</dt>
                <dd className="mt-1 text-slate-700">{SITE_INFO.responseTime}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-slate-200 bg-slate-50 p-6 md:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, name: event.target.value }));
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                    placeholder="Full name"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, email: event.target.value }));
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-topic" className="block text-sm font-medium text-slate-800">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={values.topic}
                  onChange={(event) => setValues((prev) => ({ ...prev, topic: event.target.value }))}
                  className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                >
                  {TOPIC_OPTIONS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-800"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(event) => {
                    setValues((prev) => ({ ...prev, message: event.target.value }));
                    setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  placeholder="Share the app name and how we can help..."
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  Prepare Email Message
                </button>
                <span className="text-xs text-slate-500">
                  Opens your mail app with the drafted message.
                </span>
              </div>

              {preparedMailto && (
                <div
                  role="status"
                  className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
                >
                  <p className="font-semibold">Your message draft is ready.</p>
                  <p className="mt-1 text-emerald-900">
                    Click below to open your email app addressed to {SITE_INFO.supportEmail}, or
                    copy our address directly.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={preparedMailto}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-emerald-800 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-900"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Open Email Draft
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setValues(INITIAL_VALUES);
                        setPreparedMailto(null);
                      }}
                      className="inline-flex min-h-[40px] items-center px-2 text-xs font-semibold text-emerald-900 underline underline-offset-4 hover:text-emerald-950"
                    >
                      Reset form
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
