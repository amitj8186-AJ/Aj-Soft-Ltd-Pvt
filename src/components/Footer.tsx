import { SITE_INFO } from '../data/site';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <p className="font-[family-name:var(--font-display)] text-sm font-bold text-slate-900">
            {SITE_INFO.legalName}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {SITE_INFO.locationShort} · © 2026 {SITE_INFO.brandName}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
          <a href="#about" className="hover:text-slate-900">
            About
          </a>
          <a href="#apps" className="hover:text-slate-900">
            Apps
          </a>
          <a href="#privacy" className="hover:text-slate-900">
            Privacy Policy
          </a>
          <a href="#contact" className="hover:text-slate-900">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
