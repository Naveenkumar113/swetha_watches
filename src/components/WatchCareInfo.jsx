import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { SHOWROOM_INFO, WATCH_CARE_ITEMS, getWhatsAppUrl } from '../data/showroomData';

export default function WatchCareInfo() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="watch-care"
      className="scroll-mt-16 border-y border-sky-200/70 bg-glacier/50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-cobalt">
            Watch Care Strip
          </p>
          <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-midnight sm:text-3xl">
            In-House Repair &amp; Maintenance at Thirukattupalli Bus Stand
          </h2>
          <p className="mt-3 text-base leading-relaxed text-coolslate">
            Transparent counter care for everyday quartz pieces and cherished mechanical watches—no
            appointment needed during showroom hours.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-sky-200 pt-8 md:grid-cols-3">
          {WATCH_CARE_ITEMS.map((item, index) => (
            <motion.article
              key={item.code}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: shouldReduceMotion ? 0 : index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col"
            >
              <span className="font-mono text-xs font-bold text-cobalt">{item.code}</span>
              <h3 className="mt-2 font-heading text-lg font-bold text-midnight">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-coolslate">{item.detail}</p>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-sky-200 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm font-medium text-midnight">
            Questions about battery sizing, strap fitting, or repair timing?
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={getWhatsAppUrl('Watch Care & Service Enquiry')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-cobalt px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp {SHOWROOM_INFO.phoneRaw}</span>
            </a>
            <a
              href={SHOWROOM_INFO.telHref}
              className="inline-flex items-center gap-2 rounded-full border border-midnight/15 bg-white px-5 py-2.5 text-xs font-semibold text-midnight transition-colors hover:bg-glacier sm:text-sm"
            >
              <Phone className="h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
              <span>Call {SHOWROOM_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
