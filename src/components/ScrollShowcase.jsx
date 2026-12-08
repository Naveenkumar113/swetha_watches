import { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { MessageCircle, Phone, Sparkles } from 'lucide-react';
import { SHOWROOM_INFO, STAGE_WATCHES, getWhatsAppUrl } from '../data/showroomData';

const WATCH_SCROLL_CURVES = [
  {
    input: [0, 0.08, 0.22, 0.34],
    rotateY: [14, 0, -16, -30],
    rotateX: [4, 0, -4, -9],
    z: [0, 0, -90, -180],
    scale: [0.95, 1, 0.88, 0.78],
    opacity: [1, 1, 0.45, 0],
  },
  {
    input: [0.1, 0.24, 0.36, 0.5, 0.62],
    rotateY: [35, 16, 0, -16, -30],
    rotateX: [8, 4, 0, -4, -9],
    z: [-180, -70, 0, -90, -180],
    scale: [0.82, 0.92, 1, 0.88, 0.78],
    opacity: [0, 0.55, 1, 0.45, 0],
  },
  {
    input: [0.38, 0.52, 0.64, 0.76, 0.88],
    rotateY: [35, 16, 0, -16, -30],
    rotateX: [8, 4, 0, -4, -9],
    z: [-180, -70, 0, -90, -180],
    scale: [0.82, 0.92, 1, 0.88, 0.78],
    opacity: [0, 0.55, 1, 0.45, 0],
  },
  {
    input: [0.66, 0.79, 0.9, 1],
    rotateY: [35, 15, 0, -5],
    rotateX: [8, 3, 0, -2],
    z: [-180, -65, 0, 0],
    scale: [0.82, 0.92, 1, 0.98],
    opacity: [0, 0.55, 1, 1],
  },
];

function HorologyDialRing({ scrollYProgress, shouldReduceMotion }) {
  const dialRotate = useTransform(scrollYProgress, [0, 1], [0, 270]);
  const ticks = Array.from({ length: 60 }, (_, idx) => idx);

  return (
    <motion.div
      aria-hidden="true"
      style={
        shouldReduceMotion
          ? { transform: 'translateZ(-60px)' }
          : {
              z: -60,
              rotate: dialRotate,
              transformStyle: 'preserve-3d',
            }
      }
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <svg
        viewBox="0 0 360 360"
        className="h-[250px] w-[250px] text-cobalt/20 sm:h-[360px] sm:w-[360px] lg:h-[420px] lg:w-[420px]"
        fill="none"
      >
        <circle
          cx="180"
          cy="180"
          r="168"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeDasharray="4 6"
        />
        <circle cx="180" cy="180" r="146" stroke="currentColor" strokeWidth="1" />
        <circle cx="180" cy="180" r="118" stroke="#0F172A" strokeOpacity="0.08" strokeWidth="1" />
        {ticks.map((tick) => {
          const isHour = tick % 5 === 0;
          const angle = (tick * 6 * Math.PI) / 180;
          const outerR = 162;
          const innerR = isHour ? 148 : 155;
          const x1 = 180 + Math.cos(angle) * innerR;
          const y1 = 180 + Math.sin(angle) * innerR;
          const x2 = 180 + Math.cos(angle) * outerR;
          const y2 = 180 + Math.sin(angle) * outerR;
          return (
            <line
              key={tick}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth={isHour ? '2' : '1'}
              strokeOpacity={isHour ? '0.5' : '0.28'}
              strokeLinecap="round"
            />
          );
        })}
      </svg>
    </motion.div>
  );
}

function WatchStageLayer3D({
  watch,
  index,
  isActive,
  scrollYProgress,
  pointerRotateX,
  pointerRotateY,
  crystalSheen,
  shouldReduceMotion,
}) {
  const curve = WATCH_SCROLL_CURVES[index];

  const scrollRotateY = useTransform(scrollYProgress, curve.input, curve.rotateY);
  const scrollRotateX = useTransform(scrollYProgress, curve.input, curve.rotateX);
  const scrollZ = useTransform(scrollYProgress, curve.input, curve.z);
  const scrollScale = useTransform(scrollYProgress, curve.input, curve.scale);
  const scrollOpacity = useTransform(scrollYProgress, curve.input, curve.opacity);

  return (
    <motion.div
      style={
        shouldReduceMotion
          ? {
              opacity: isActive ? 1 : 0,
              zIndex: isActive ? 20 : 10,
              pointerEvents: isActive ? 'auto' : 'none',
            }
          : {
              rotateY: scrollRotateY,
              rotateX: scrollRotateX,
              z: scrollZ,
              scale: scrollScale,
              opacity: scrollOpacity,
              zIndex: isActive ? 20 : 10,
              pointerEvents: isActive ? 'auto' : 'none',
              transformStyle: 'preserve-3d',
            }
      }
      className="absolute inset-0 flex items-center justify-center"
    >
      <motion.div
        style={
          shouldReduceMotion || !isActive
            ? { transformStyle: 'preserve-3d' }
            : {
                rotateX: pointerRotateX,
                rotateY: pointerRotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="flex w-full flex-col items-center"
      >
        {/* Foreground 3D Floating Spec Badge (translateZ +40px, above frame, zero image overlap) */}
        <div
          style={{ transform: 'translateZ(40px)' }}
          className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/95 px-3 py-1 text-[11px] font-semibold text-midnight shadow-md backdrop-blur-md sm:mb-3 sm:px-3.5 sm:py-1.5 sm:text-xs"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-cobalt" aria-hidden="true" />
          <span className="font-mono text-cobalt">{watch.stepNumber}</span>
          <span className="text-slate-300" aria-hidden="true">
            |
          </span>
          <span>{watch.specLabel}</span>
        </div>

        {/* Midground Floating Glass Watch Stage (No flat white card box) */}
        <div className="relative h-44 w-full max-w-[320px] overflow-hidden rounded-3xl bg-slate-900 shadow-[0_28px_65px_-18px_rgba(15,23,42,0.34)] ring-1 ring-slate-900/15 sm:h-64 sm:max-w-[440px] lg:h-[330px] lg:max-w-[480px]">
          <img
            src={watch.image}
            alt={watch.alt}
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
    </motion.div>
  );
}

export default function ScrollShowcase() {
  const runwayRef = useRef(null);
  const stageRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    let next = 0;
    if (latest >= 0.77) next = 3;
    else if (latest >= 0.49) next = 2;
    else if (latest >= 0.21) next = 1;
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  // Interactive cursor / touch 3D tilt physics
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 170, damping: 22, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 170, damping: 22, mass: 0.6 });

  const pointerRotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const pointerRotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);

  const sheenX = useTransform(smoothX, [-0.5, 0.5], [15, 85]);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], [15, 85]);
  const crystalSheen = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.28) 0%, rgba(224, 242, 254, 0.1) 30%, transparent 62%)`;

  function updateTilt(clientX, clientY) {
    if (shouldReduceMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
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

  function scrollToWatch(index) {
    setActiveIndex(index);
    if (!runwayRef.current) return;
    const rect = runwayRef.current.getBoundingClientRect();
    const runwayTop = window.scrollY + rect.top;
    const scrollable = runwayRef.current.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const targetStops = [0.06, 0.36, 0.64, 0.92];
    window.scrollTo({
      top: runwayTop + scrollable * targetStops[index],
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  }

  const activeWatch = STAGE_WATCHES[activeIndex];

  return (
    <section
      id="showcase"
      ref={runwayRef}
      className="relative h-[340vh] bg-gradient-to-b from-slate-50 via-glacier/45 to-white"
      aria-label="3D Scroll-Driven Horology Stage"
    >
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden pt-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Top Stage Header + Step Controls */}
          <div className="mb-3 flex flex-wrap items-end justify-between gap-3 sm:mb-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cobalt">
                Interactive 3D Horology Stage
              </p>
              <h2 className="mt-0.5 font-heading text-xl font-extrabold tracking-tight text-midnight sm:mt-1 sm:text-3xl">
                Curated Watch Styles in 3D Depth
              </h2>
            </div>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Select 3D watch">
              {STAGE_WATCHES.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Jump to ${item.title}`}
                    onClick={() => scrollToWatch(idx)}
                    className={`rounded-full px-3 py-1 font-mono text-xs font-semibold transition-colors duration-200 ${
                      isSelected
                        ? 'bg-cobalt text-white shadow-sm'
                        : 'border border-sky-200 bg-white/80 text-coolslate hover:border-cobalt/50 hover:text-midnight'
                    }`}
                  >
                    {item.stepNumber}
                  </button>
                );
              })}
            </div>
          </div>

          {/* True 3D Spatial Layout */}
          <div className="grid items-center gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-12">
            {/* Left / Top: 3D Perspective Stage */}
            <div className="lg:col-span-6">
              <div
                ref={stageRef}
                onMouseMove={handlePointerMove}
                onMouseLeave={resetTilt}
                onTouchMove={handleTouchMove}
                onTouchEnd={resetTilt}
                style={{ perspective: 1200, transformStyle: 'preserve-3d' }}
                className="relative mx-auto h-56 w-full max-w-[520px] sm:h-80 lg:h-[420px]"
              >
                {/* Soft radial backdrop glow behind horology ring */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-6 rounded-full bg-glacier/70 blur-2xl"
                />

                {/* Background Plane (translateZ -60px) Rotating Horology Dial Ring */}
                <HorologyDialRing
                  scrollYProgress={scrollYProgress}
                  shouldReduceMotion={shouldReduceMotion}
                />

                {/* Midground + Foreground 3D Watch Layers */}
                {STAGE_WATCHES.map((watch, idx) => (
                  <WatchStageLayer3D
                    key={watch.id}
                    watch={watch}
                    index={idx}
                    isActive={idx === activeIndex}
                    scrollYProgress={scrollYProgress}
                    pointerRotateX={pointerRotateX}
                    pointerRotateY={pointerRotateY}
                    crystalSheen={crystalSheen}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                ))}
              </div>
            </div>

            {/* Right / Bottom: Crisp Synchronized Editorial Notes (Zero Overlap) */}
            <div className="lg:col-span-6">
              <div className="mx-auto max-w-lg lg:mx-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-glacier/80 px-3 py-1 text-xs font-semibold text-cobalt">
                  <span>{activeWatch.stepNumber} / 04</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeWatch.craftBadge}</span>
                </div>

                <h3 className="mt-2.5 font-heading text-xl font-extrabold tracking-tight text-midnight sm:mt-3 sm:text-3xl">
                  {activeWatch.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-coolslate sm:mt-2.5 sm:text-base">
                  {activeWatch.description}
                </p>

                <p className="mt-2.5 border-l-2 border-cobalt pl-3 text-xs font-medium text-midnight/85 sm:mt-3 sm:text-sm">
                  {activeWatch.counterNote}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-5 sm:gap-3">
                  <a
                    href={getWhatsAppUrl(`${activeWatch.title} (${activeWatch.filename})`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-cobalt px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-blue-800 sm:px-5 sm:py-2.5 sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>

                  <a
                    href={SHOWROOM_INFO.telHref}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-midnight transition-colors duration-200 hover:border-cobalt/50 hover:bg-glacier/60 sm:px-5 sm:py-2.5 sm:text-sm"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                    <span>Call Showroom</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Continuous Scroll Scrub Progress Hairline */}
          <div className="mt-4 flex items-center gap-4 px-1 sm:mt-7">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200">
              <motion.div
                style={{ scaleX: scrollYProgress }}
                className="h-full origin-left bg-cobalt"
              />
            </div>
            <span className="shrink-0 font-mono text-xs font-medium text-coolslate">
              Scroll 3D Stage · {activeWatch.stepNumber}/04
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
