import { motion, useTransform } from 'framer-motion';
import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, useSectionProgress, Parallax, WordReveal } from './motionPrimitives';

const TEAM_IMAGE =
  'https://images.pexels.com/photos/9909066/pexels-photo-9909066.jpeg?auto=compress&cs=tinysrgb&w=1200';

const MARQUEE_ITEMS = [
  'Focus blocks',
  'Shared timelines',
  'Instant digests',
  'Zero meetings',
  'Warm by design',
];

function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="overflow-hidden border-y border-cream-200/10 bg-espresso-900 py-5">
      <motion.div
        className="flex w-max items-center gap-10 pr-10"
        animate={{ x: ['0%', '-33.333%'] }}
        transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
      >
        {items.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10">
            <span className="font-display text-sm font-bold uppercase tracking-[0.3em] text-cream-200/70">
              {item}
            </span>
            <span className="h-2 w-2 rounded-full bg-ember-500" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / 1400, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(eased * value));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className="font-display text-4xl font-black text-amberheat-300 md:text-6xl">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function SplitSections() {
  const first = useSectionProgress();
  const second = useSectionProgress();

  return (
    <>
      <Marquee />

      <section id="feature-split" className="bg-espresso-950 py-20 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-ember-400">
              01 — The statement
            </p>
            <h2 className="mt-6 font-display text-5xl font-black uppercase leading-[0.95] tracking-tightest text-cream-50 md:text-7xl">
              <WordReveal text="Less noise." />{' '}
              <span className="text-outline text-cream-200/60">
                <WordReveal text="More signal." delay={0.15} />
              </span>
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-cream-200/75 md:text-lg">
              apptime strips the dashboard clutter down to a single daily front
              page. Every task, note, and deadline reads like a headline —
              scannable in seconds, impossible to dread.
            </p>
            <a
              href="#cta"
              className="group mt-10 inline-flex items-center gap-2 border-b-2 border-ember-500 pb-1 font-display text-sm font-bold uppercase tracking-[0.2em] text-ember-400 transition-colors duration-300 hover:border-amberheat-300 hover:text-amberheat-300"
            >
              See how it reads
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>

          <div ref={first.ref} className="relative">
            <Parallax progress={first.scrollYProgress} distance={36}>
              <div className="overflow-hidden rounded-3xl border border-cream-200/10">
                <img
                  src={TEAM_IMAGE}
                  alt="Creative professionals discussing a project in a workspace"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </Parallax>
            <motion.div
              style={{ y: useTransform(first.scrollYProgress, [0, 1], [-30, 30]) }}
              className="absolute -bottom-6 -left-4 rounded-2xl bg-amberheat-300 px-6 py-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] md:-left-10"
            >
              <p className="font-display text-3xl font-black text-espresso-950">−38%</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-espresso-700">
                Time lost to status meetings
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-espresso-950 pb-20 md:pb-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-10 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 relative lg:order-1">
            <div ref={second.ref} className="relative">
              <Parallax progress={second.scrollYProgress} distance={-36}>
                <div className="overflow-hidden rounded-3xl border-4 border-ember-600/40">
                  <img
                    src="https://images.pexels.com/photos/38320225/pexels-photo-38320225.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Abstract orange architectural walls in daylight"
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </Parallax>
            </div>
          </div>

          <Reveal className="order-1 lg:order-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-ember-400">
              02 — The ritual
            </p>
            <h2 className="mt-6 font-display text-5xl font-black uppercase leading-[0.95] tracking-tightest text-cream-50 md:text-7xl">
              <WordReveal text="Read your day like a paper." />
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-cream-200/75 md:text-lg">
              Every morning, apptime folds your calendar, threads, and tasks
              into one warm digest — laid out like a masthead, delivered before
              your first coffee.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">
              <Reveal delay={0.1}>
                <div className="rounded-2xl border border-cream-200/10 bg-espresso-800 p-6 transition-colors duration-300 hover:border-amberheat-300/40">
                  <Counter value={12} suffix="k+" />
                  <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-cream-200/60">
                    Daily digests sent
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="rounded-2xl border border-cream-200/10 bg-espresso-800 p-6 transition-colors duration-300 hover:border-amberheat-300/40">
                  <Counter value={98} suffix="%" />
                  <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-cream-200/60">
                    Keep the habit by week two
                  </p>
                </div>
              </Reveal>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
