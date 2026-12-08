import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { SHOWROOM_INFO } from '../data/showroomData';
import WatchEmblem from './WatchEmblem';

const NAV_LINKS = [
  { label: 'Horology Stage', href: '#showcase' },
  { label: 'Watch Care', href: '#watch-care' },
  { label: 'Showroom', href: '#showroom' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          className="flex min-w-0 items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
          aria-label="Swetha Watches Home"
        >
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-midnight text-white shadow-sm"
            aria-hidden="true"
          >
            <WatchEmblem className="h-5 w-5" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-heading text-base font-bold tracking-tight text-midnight sm:text-lg">
              {SHOWROOM_INFO.brandName}
            </span>
            <span className="block truncate font-tamil text-[11px] font-medium text-cobalt">
              {SHOWROOM_INFO.tamilName}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-coolslate transition-colors duration-200 hover:text-cobalt"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={SHOWROOM_INFO.telHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-cobalt px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-blue-800 sm:px-4 sm:text-sm"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{SHOWROOM_INFO.phoneDisplay}</span>
            <span className="sm:hidden">Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-midnight transition-colors hover:border-cobalt/40 hover:bg-glacier/50 md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-midnight transition-colors hover:bg-glacier/60 hover:text-cobalt"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
