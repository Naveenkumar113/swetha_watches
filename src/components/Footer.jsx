import { MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { SHOWROOM_INFO, getWhatsAppUrl } from '../data/showroomData';
import WatchEmblem from './WatchEmblem';

export default function Footer() {
  return (
    <footer className="bg-midnight pb-16 pt-14 text-slate-300 sm:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="sr-only">Swetha Watches Footer Information</h2>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-white"
                aria-hidden="true"
              >
                <WatchEmblem className="h-5 w-5" />
              </span>
              <div>
                <p className="font-heading text-base font-bold text-white">
                  {SHOWROOM_INFO.brandName}
                </p>
                <p className="font-tamil text-xs font-medium text-sky-300">
                  {SHOWROOM_INFO.tamilLocationTag}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Retail watch showroom and precision repair counter at Thirukattupalli Bus Stand,
              serving Thirukattupalli, Thanjavur, Budalur, and Trichy.
            </p>

            <p className="mt-4 text-xs font-medium text-slate-400">{SHOWROOM_INFO.hours}</p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#hero" className="transition-colors hover:text-sky-300">
                  Home
                </a>
              </li>
              <li>
                <a href="#showcase" className="transition-colors hover:text-sky-300">
                  3D Watch Stage
                </a>
              </li>
              <li>
                <a href="#watch-care" className="transition-colors hover:text-sky-300">
                  Watch Care
                </a>
              </li>
              <li>
                <a href="#showroom" className="transition-colors hover:text-sky-300">
                  Showroom Directions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="lg:col-span-4">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-wider text-white">
              Showroom &amp; Contact
            </h3>
            <div className="mt-4 space-y-3.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <address className="not-italic leading-relaxed text-slate-300">
                  {SHOWROOM_INFO.fullAddress}
                </address>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <a
                  href={SHOWROOM_INFO.telHref}
                  className="font-semibold text-white transition-colors hover:text-sky-300"
                >
                  {SHOWROOM_INFO.phoneDisplay}
                </a>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href={getWhatsAppUrl('Swetha Watches Showroom Enquiry')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-cobalt px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={SHOWROOM_INFO.telHref}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-sky-400"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Call</span>
                </a>

                <a
                  href={SHOWROOM_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400"
                >
                  <Navigation className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Swetha Watches, Thirukattupalli. All rights reserved.</p>
          <p>Thirukattupalli Bus Stand · Thanjavur District, Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
}
