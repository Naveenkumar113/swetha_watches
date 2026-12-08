import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  HERO_MECHANICAL_BACKDROP,
  SHOWROOM_INFO,
  getWhatsAppUrl,
} from '../data/showroomData';

export default function Hero() {
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const gearY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const gearScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.15]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative isolate overflow-hidden border-b border-sky-100 bg-white"
    >
      {/* Full-bleed Mechanical Watch Movement Backdrop with Scroll-Linked Parallax */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: gearY, scale: gearScale }}
        className="pointer-events-none absolute -inset-6 -z-20"
        aria-hidden="true"
      >
        <img
          src={HERO_MECHANICAL_BACKDROP.image}
          alt={HERO_MECHANICAL_BACKDROP.alt}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Balanced Translucent Frosted Veil keeping ~60% of golden/steel gears visible */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white/40 via-sky-50/45 to-slate-50/85 backdrop-blur-[2px]"
        aria-hidden="true"
      />
      {/* Directional readability aura solely behind left editorial copy */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-white/75 via-white/35 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-midnight shadow-sm backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-cobalt" aria-hidden="true" />
            <span>{SHOWROOM_INFO.landmark} · Thanjavur District</span>
          </div>

          <p className="mt-5 font-tamil text-sm font-bold tracking-wide text-cobalt sm:text-base">
            {SHOWROOM_INFO.tamilLocationTag}
          </p>

          <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-midnight sm:text-5xl lg:leading-[1.1]">
            Swetha Watches — Precision Timepieces &amp; Watch Care.
          </h1>

          <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-midnight/85 sm:text-lg">
            Your neighborhood retail watch showroom and in-house repair center at Thirukattupalli
            Bus Stand—trusted across Thanjavur District for classic wristwatches, original battery
            replacements, strap sizing, and careful movement servicing.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={getWhatsAppUrl('Showroom Timepieces & Watch Care')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cobalt px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-blue-800"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp {SHOWROOM_INFO.phoneRaw}</span>
            </a>

            <a
              href={SHOWROOM_INFO.telHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-midnight/20 bg-white/90 px-6 py-3.5 text-sm font-semibold text-midnight shadow-sm backdrop-blur-sm transition-colors duration-200 hover:border-cobalt/50 hover:bg-glacier"
            >
              <Phone className="h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
              <span>Call {SHOWROOM_INFO.phoneDisplay}</span>
            </a>

            <a
              href="#showcase"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-semibold text-cobalt transition-colors hover:text-midnight"
            >
              <span>Explore 3D Watch Stage</span>
              <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        <dl className="mt-12 grid grid-cols-1 gap-4 rounded-2xl border border-white/80 bg-white/75 p-5 shadow-sm backdrop-blur-md sm:grid-cols-3 sm:gap-6">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-cobalt">
              Showroom Focus
            </dt>
            <dd className="mt-1 text-sm font-semibold text-midnight">
              Chronographs, Everyday &amp; Roman Dress Watches
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-cobalt">
              In-House Bench
            </dt>
            <dd className="mt-1 text-sm font-semibold text-midnight">
              Original Cells, Straps &amp; Movement Repair
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-cobalt">
              Showroom Hours
            </dt>
            <dd className="mt-1 text-sm font-semibold text-midnight">{SHOWROOM_INFO.hours}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
