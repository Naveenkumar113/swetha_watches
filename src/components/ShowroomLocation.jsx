import { motion, useReducedMotion } from 'framer-motion';
import { Clock, ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { SHOWROOM_INFO, getWhatsAppUrl } from '../data/showroomData';

export default function ShowroomLocation() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="showroom" className="scroll-mt-16 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-10 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-cobalt">
              Showroom Directions
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-midnight sm:text-3xl">
              Visit Swetha Watches at Thirukattupalli Bus Stand
            </h2>
            <p className="mt-2 font-tamil text-sm font-semibold text-cobalt">
              {SHOWROOM_INFO.tamilLocationTag}
            </p>

            <div className="mt-7 space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-glacier text-cobalt">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-coolslate">
                    Address
                  </p>
                  <address className="mt-1 not-italic text-base font-medium leading-relaxed text-midnight">
                    {SHOWROOM_INFO.fullAddress}
                  </address>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-glacier text-cobalt">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-coolslate">
                    Visiting Hours
                  </p>
                  <p className="mt-1 text-base font-medium text-midnight">{SHOWROOM_INFO.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-glacier text-cobalt">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-coolslate">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={SHOWROOM_INFO.telHref}
                    className="mt-1 inline-block font-heading text-base font-bold text-midnight transition-colors hover:text-cobalt"
                  >
                    {SHOWROOM_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={SHOWROOM_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-midnight px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-cobalt"
              >
                <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
              </a>

              <a
                href={getWhatsAppUrl('Directions & Showroom Visit')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cobalt px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-blue-800"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a
                href={SHOWROOM_INFO.telHref}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-midnight transition-colors duration-200 hover:border-cobalt/50 hover:bg-glacier/50"
              >
                <Phone className="h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-sky-200 bg-glacier/55 p-6 sm:p-7 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-cobalt">
              Central Bus Stand Landmark
            </p>
            <h3 className="mt-2 font-heading text-lg font-bold text-midnight">
              Easy Walk-In Access Across Thanjavur District
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-coolslate">
              Located directly at Thirukattupalli Bus Stand so daily travellers and local
              families can easily stop by for wristwatch selection, strap resizing, or battery
              replacement.
            </p>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-coolslate">
                Towns &amp; Corridors Served
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SHOWROOM_INFO.areaServed.map((town) => (
                  <span
                    key={town}
                    className="rounded-full border border-sky-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-midnight"
                  >
                    {town}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
