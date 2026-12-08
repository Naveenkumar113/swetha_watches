import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { SHOWROOM_INFO, STAGE_WATCHES, getWhatsAppUrl } from '../data/showroomData';

const STEP_SWING_VARIANTS = {
  enter: (direction) => ({
    rotateY: direction >= 0 ? 45 : -45,
    rotateX: direction >= 0 ? 10 : -10,
    z: -160,
    scale: 0.8,
    opacity: 0,
  }),
  center: {
    rotateY: 0,
    rotateX: 0,
    z: 0,
    scale: 1,
    opacity: 1,
  },
  exit: (direction) => ({
    rotateY: direction >= 0 ? -45 : 45,
    rotateX: direction >= 0 ? -8 : 8,
    z: -220,
    scale: 0.78,
    opacity: 0,
  }),
};

const TEXT_STEP_VARIANTS = {
  enter: (direction) => ({
    y: direction >= 0 ? 20 : -20,
    opacity: 0,
  }),
  center: {
    y: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    y: direction >= 0 ? -16 : 16,
    opacity: 0,
  }),
};

function WatchBezelRing({ dialRotate, shouldReduceMotion }) {
  const ticks = Array.from({ length: 60 }, (_, idx) => idx);

  return (
    <motion.div
      aria-hidden="true"
      style={
        shouldReduceMotion
          ? { transform: 'translateZ(-70px)' }
          : {
              z: -70,
              rotate: dialRotate,
              transformStyle: 'preserve-3d',
            }
      }
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <svg
        viewBox="0 0 360 360"
        className="h-[235px] w-[235px] text-cobalt/25 sm:h-[340px] sm:w-[340px] lg:h-[400px] lg:w-[400px]"
        fill="none"
      >
        <circle
          cx="180"
          cy="180"
          r="170"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="3 6"
        />
        <circle cx="180" cy="180" r="150" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="180" cy="180" r="120" stroke="#0F172A" strokeOpacity="0.1" strokeWidth="1" />
        {ticks.map((tick) => {
          const isMajor = tick % 5 === 0;
          const angle = (tick * 6 * Math.PI) / 180;
          const outerR = 166;
          const innerR = isMajor ? 151 : 158;
          return (
            <line
              key={tick}
              x1={180 + Math.cos(angle) * innerR}
              y1={180 + Math.sin(angle) * innerR}
              x2={180 + Math.cos(angle) * outerR}
              y2={180 + Math.sin(angle) * outerR}
              stroke="currentColor"
              strokeWidth={isMajor ? '2.2' : '1'}
              strokeOpacity={isMajor ? '0.6' : '0.3'}
              strokeLinecap="round"
            />
          );
        })}
      </svg>
    </motion.div>
  );
}

export default function ScrollShowcase() {
  const runwayRef = useRef(null);
  const frameRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const [[activeIndex, direction], setStepState] = useState([0, 1]);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.6,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextIndex = Math.min(
      STAGE_WATCHES.length - 1,
      Math.max(0, Math.floor(latest * STAGE_WATCHES.length))
    );
    setStepState(([prevIndex]) => {
      if (prevIndex === nextIndex) return [prevIndex, 1];
      return [nextIndex, nextIndex > prevIndex ? 1 : -1];
    });
  });

  const dialRotate = useTransform(smoothProgress, [0, 1], [0, 360]);
  const scrollTiltY = useTransform(
    smoothProgress,
    [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1],
    [4, 0, -4, 0, 4, 0, -4, 0, 3]
  );

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 160, damping: 22, mass: 0.55 });
  const smoothY = useSpring(pointerY, { stiffness: 160, damping: 22, mass: 0.55 });

  const pointerRotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const pointerRotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const combinedRotateY = useTransform([pointerRotateY, scrollTiltY], ([pY, sY]) => pY + sY);

  const sheenX = useTransform(smoothX, [-0.5, 0.5], [15, 85]);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], [15, 85]);
  const crystalSheen = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.26) 0%, rgba(224, 242, 254, 0.1) 32%, transparent 64%)`;

  function updateTilt(clientX, clientY) {
    if (shouldReduceMotion || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    pointerX.set((clientX - rect.left) / rect.width - 0.5);
    pointerY.set((clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerMove(event) {
    updateTilt(event.clientX, event.clientY);
  }

  function handleTouchMove(event) {
    if (event.touches.length > 0) {
      updateTilt(event.touches[0].clientX, event.touches[0].clientY);
    }
  }

  function resetTilt() {
    pointerX.set(0);
    pointerY.set(0);
  }

  function jumpToWatch(targetIndex) {
    setStepState(([prev]) => [targetIndex, targetIndex >= prev ? 1 : -1]);
    if (!runwayRef.current) return;
    const rect = runwayRef.current.getBoundingClientRect();
    const runwayTop = window.scrollY + rect.top;
    const scrollable = runwayRef.current.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const stepCenters = [0.06, 0.34, 0.62, 0.92];
    window.scrollTo({
      top: runwayTop + scrollable * stepCenters[targetIndex],
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  }

  const activeWatch = STAGE_WATCHES[activeIndex];

  return (
    <section
      id="watches"
      ref={runwayRef}
      className="relative h-[360vh] bg-gradient-to-b from-slate-50 via-glacier/45 to-white"
      aria-label="Featured watches"
    >
      <div className="sticky top-0 flex min-h-screen w-full items-center overflow-hidden pt-16">
        <div className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-6 sm:py-8 lg:px-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cobalt">
                Featured Watches
              </p>
              <h2 className="mt-0.5 font-heading text-xl font-extrabold tracking-tight text-midnight sm:text-3xl">
                Showroom Highlights
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-bold text-midnight sm:text-sm">
                {activeWatch.stepLabel}
              </span>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Watch selection">
                {STAGE_WATCHES.map((item, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={item.title}
                      onClick={() => jumpToWatch(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        isCurrent ? 'w-8 bg-cobalt' : 'w-2.5 bg-slate-300 hover:bg-cobalt/50'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
            {/* Watch Visual Frame */}
            <div className="lg:col-span-6">
              <div
                ref={frameRef}
                onMouseMove={handlePointerMove}
                onMouseLeave={resetTilt}
                onTouchMove={handleTouchMove}
                onTouchEnd={resetTilt}
                style={{ perspective: 1400, transformStyle: 'preserve-3d' }}
                className="relative mx-auto flex h-56 w-full max-w-[480px] items-center justify-center sm:h-80 lg:h-[400px]"
              >
                <motion.div
                  style={
                    shouldReduceMotion
                      ? { transformStyle: 'preserve-3d' }
                      : {
                          rotateX: pointerRotateX,
                          rotateY: combinedRotateY,
                          transformStyle: 'preserve-3d',
                        }
                  }
                  className="relative flex h-full w-full items-center justify-center"
                >
                  <WatchBezelRing
                    dialRotate={dialRotate}
                    shouldReduceMotion={shouldReduceMotion}
                  />

                  <AnimatePresence mode="sync" custom={direction} initial={false}>
                    <motion.div
                      key={activeWatch.id}
                      custom={direction}
                      variants={shouldReduceMotion ? undefined : STEP_SWING_VARIANTS}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{
                        duration: 0.55,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{ transformStyle: 'preserve-3d' }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="relative h-44 w-64 overflow-hidden rounded-[28px] bg-slate-900 shadow-[0_30px_65px_-16px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/15 sm:h-64 sm:w-[390px] lg:h-[310px] lg:w-[440px]">
                        <img
                          src={activeWatch.image}
                          alt={activeWatch.alt}
                          loading="eager"
                          decoding="async"
                          className="h-full w-full object-cover object-center"
                        />

                        {!shouldReduceMotion && (
                          <motion.div
                            aria-hidden="true"
                            style={{ background: crystalSheen }}
                            className="pointer-events-none absolute inset-0"
                          />
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </div>
            </div>

            {/* Customer-Focused Watch Details */}
            <div className="lg:col-span-6">
              <div className="mx-auto max-w-lg lg:mx-0">
                <AnimatePresence mode="wait" custom={direction} initial={false}>
                  <motion.div
                    key={activeWatch.id}
                    custom={direction}
                    variants={shouldReduceMotion ? undefined : TEXT_STEP_VARIANTS}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-cobalt">
                      {activeWatch.stepLabel} · {activeWatch.occasionTag}
                    </p>

                    <h3 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-midnight sm:text-3xl">
                      {activeWatch.title}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-coolslate">
                      {activeWatch.subtitle}
                    </p>

                    <p className="mt-3.5 text-sm leading-relaxed text-coolslate sm:text-base">
                      {activeWatch.description}
                    </p>

                    <p className="mt-3.5 border-l-2 border-cobalt pl-3 text-xs font-medium text-midnight sm:text-sm">
                      {activeWatch.counterNote}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={getWhatsAppUrl(`${activeWatch.title} (${activeWatch.filename})`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-cobalt px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-blue-800 sm:text-sm"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Enquire on WhatsApp</span>
                      </a>

                      <a
                        href={SHOWROOM_INFO.telHref}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-midnight transition-colors duration-200 hover:border-cobalt/50 hover:bg-glacier/60 sm:text-sm"
                      >
                        <Phone className="h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                        <span>Call {SHOWROOM_INFO.phoneDisplay}</span>
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-4 px-1 sm:mt-8">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200">
              <motion.div
                style={{ scaleX: smoothProgress }}
                className="h-full origin-left bg-cobalt"
              />
            </div>
            <span className="shrink-0 font-mono text-xs font-medium text-coolslate">
              {activeWatch.stepLabel}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
