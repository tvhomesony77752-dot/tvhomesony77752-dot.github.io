import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDown, Play, Star } from 'lucide-react';
import { EASE } from './motionPrimitives';

const HERO_IMAGE =
  'https://images.pexels.com/photos/11918132/pexels-photo-11918132.jpeg?auto=compress&cs=tinysrgb&w=1600';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const showcaseY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const showcaseRotate = useTransform(scrollYProgress, [0, 1], [4, -6]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.6], [0.5, 0]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-espresso-950 pb-10 pt-28 md:pt-36">
      <motion.div
        aria-hidden
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute -top-40 left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-ember-600/30 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.35em] text-amberheat-300"
        >
          <span className="h-2 w-2 rounded-full bg-amberheat-400" />
          The editorial work os — issue 01
        </motion.p>

        <motion.h1
          style={{ y: headlineY }}
          className="font-display text-[13.5vw] font-black uppercase leading-[0.92] tracking-tightest sm:text-[12vw] lg:text-[9.5rem]"
        >
          {['Every hour,', 'worth keeping.'].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <motion.span
                className={`block ${i === 1 ? 'text-ember-500' : 'text-cream-50'}`}
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.1 + i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <div className="mt-10 flex flex-col gap-10 md:mt-14 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.4 }}
            className="max-w-md text-base leading-relaxed text-cream-200/80 md:text-lg"
          >
            apptime turns scattered tasks, notes, and deadlines into one warm,
            readable front page — so your team spends less time digging and more
            time doing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#cta"
              className="group inline-flex items-center gap-3 rounded-full bg-ember-500 px-7 py-4 text-sm font-bold uppercase tracking-widest text-espresso-950 transition-colors duration-300 hover:bg-amberheat-300"
            >
              Start free
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
            </a>
            <a
              href="#feature-split"
              className="group inline-flex items-center gap-3 rounded-full border border-cream-200/25 px-7 py-4 text-sm font-bold uppercase tracking-widest text-cream-50 transition-colors duration-300 hover:border-amberheat-300 hover:text-amberheat-300"
            >
              <Play className="h-4 w-4 fill-current" />
              Watch tour
            </a>
          </motion.div>
        </div>
      </div>

      <div className="relative mx-auto mt-16 max-w-5xl px-5 md:mt-24 md:px-10">
        <motion.div
          style={{ y: showcaseY, rotate: showcaseRotate }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.55 }}
          className="relative overflow-hidden rounded-3xl border border-cream-200/10 bg-espresso-800 shadow-[0_60px_120px_-40px_rgba(0,0,0,0.8)]"
        >
          <div className="flex items-center gap-2 border-b border-cream-200/10 bg-espresso-900 px-5 py-3.5">
            <span className="h-3 w-3 rounded-full bg-ember-500" />
            <span className="h-3 w-3 rounded-full bg-amberheat-400" />
            <span className="h-3 w-3 rounded-full bg-cream-200/30" />
            <span className="ml-4 font-display text-xs font-bold uppercase tracking-[0.25em] text-cream-200/50">
              apptime — today
            </span>
          </div>

          <div className="grid gap-0 sm:grid-cols-[1.2fr_1fr]">
            <div className="p-6 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-amberheat-300">
                Monday digest
              </p>
              <div className="mt-5 space-y-4">
                {[
                  { label: 'Launch landing page', pct: '82%', w: '82%' },
                  { label: 'Editorial review — issue 01', pct: '45%', w: '45%' },
                  { label: 'Ship mobile typography pass', pct: '94%', w: '94%' },
                ].map((row, i) => (
                  <motion.div
                    key={row.label}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.9 + i * 0.12 }}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="truncate text-sm font-medium text-cream-100">{row.label}</span>
                      <span className="font-display text-xs font-bold text-ember-400">{row.pct}</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-cream-200/10">
                      <motion.div
                        className="h-full rounded-full bg-ember-500"
                        initial={{ width: 0 }}
                        animate={{ width: row.w }}
                        transition={{ duration: 0.9, ease: EASE, delay: 1 + i * 0.12 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative min-h-[220px] sm:min-h-0">
              <img
                src={HERO_IMAGE}
                alt="Warm orange wall with a square window"
                className="absolute inset-0 h-full w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/70 via-transparent" />
            </div>
          </div>
        </motion.div>

        <motion.div
          style={{ rotate: badgeRotate }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: EASE, delay: 1.1 }}
          className="absolute -right-2 -top-10 hidden h-28 w-28 items-center justify-center rounded-full bg-amberheat-300 text-espresso-950 md:flex lg:-right-10"
        >
          <div className="flex flex-col items-center text-center">
            <Star className="h-5 w-5 fill-espresso-950" />
            <span className="mt-1 font-display text-[10px] font-black uppercase leading-tight tracking-widest">
              4.9 rated by 12k makers
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
