import { useRef } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, CalendarClock, Inbox, Layers, Zap } from 'lucide-react';
import { Reveal, EASE, useSectionProgress } from './motionPrimitives';
import type { MotionValue } from 'framer-motion';

const GALLERY = [
  {
    title: 'Instant digests',
    body: 'One front page every morning. No dashboards to babysit.',
    icon: Inbox,
    img: 'https://images.pexels.com/photos/36352156/pexels-photo-36352156.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    title: 'Focus blocks',
    body: 'Deep-work windows carved straight from your calendar.',
    icon: CalendarClock,
    img: 'https://images.pexels.com/photos/11814046/pexels-photo-11814046.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    title: 'Shared timelines',
    body: 'Everyone reads the same story — no version chaos.',
    icon: Layers,
    img: 'https://images.pexels.com/photos/8483666/pexels-photo-8483666.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    title: 'Zero meetings',
    body: 'Status updates write themselves while you work.',
    icon: Zap,
    img: 'https://images.pexels.com/photos/16500506/pexels-photo-16500506.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
];

function TiltCard({
  item,
  index,
  progress,
}: {
  item: (typeof GALLERY)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const y = useSpring(
    useTransform(progress, [0, 1], [(index % 2 === 0 ? 1 : -1) * 24, (index % 2 === 0 ? -1 : 1) * 24]),
    { stiffness: 80, damping: 26 },
  );
  const Icon = item.icon;

  return (
    <motion.article
      style={{ y }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: EASE }}
      className="group relative overflow-hidden rounded-2xl border border-cream-200/10 bg-espresso-800 transition-colors duration-300 hover:border-amberheat-300/50"
    >
      <div className="relative h-44 overflow-hidden sm:h-52">
        <img
          src={item.img}
          alt=""
          aria-hidden
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-800 via-espresso-900/20 to-transparent" />
        <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-amberheat-300 text-espresso-950">
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <div className="flex items-start justify-between gap-4 p-6">
        <div>
          <h3 className="font-display text-lg font-black uppercase tracking-wide text-cream-50">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-cream-200/70">{item.body}</p>
        </div>
        <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-ember-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-amberheat-300" />
      </div>
    </motion.article>
  );
}

export default function Gallery() {
  const { ref, scrollYProgress } = useSectionProgress();

  return (
    <section className="bg-espresso-950 pb-24 md:pb-36">
      <div ref={ref} className="mx-auto max-w-7xl px-5 md:px-10">
        <Reveal className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tightest text-cream-50 md:text-7xl">
            The <span className="text-ember-500">front page</span> features
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-cream-200/70">
            Four moves, one ritual. Everything apptime does fits on a single
            spread — and every spread ships in your palette.
          </p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 xl:gap-5">
          {GALLERY.map((item, i) => (
            <TiltCard key={item.title} item={item} index={i} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
