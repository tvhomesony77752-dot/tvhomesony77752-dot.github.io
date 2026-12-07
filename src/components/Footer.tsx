import { Aperture, Instagram, Twitter, Youtube } from 'lucide-react';

const LINK_GROUPS = [
  {
    heading: 'Product',
    links: ['Digest', 'Focus blocks', 'Timelines', 'Pricing'],
  },
  {
    heading: 'Studio',
    links: ['About', 'Journal', 'Careers', 'Press kit'],
  },
  {
    heading: 'Support',
    links: ['Help center', 'Privacy', 'Terms', 'Status'],
  },
];

const SOCIALS = [
  { icon: Twitter, label: 'apptime on Twitter' },
  { icon: Instagram, label: 'apptime on Instagram' },
  { icon: Youtube, label: 'apptime on YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-espresso-950 pt-20 pb-10 md:pt-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ember-500 text-espresso-950">
                <Aperture className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-black uppercase tracking-tight text-cream-50">
                apptime
              </span>
            </a>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream-200/60">
              The editorial work os. One warm front page for everything your
              team is doing — read it with your morning coffee.
            </p>
            <div className="mt-8 flex gap-3">
              {SOCIALS.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#top"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-200/20 text-cream-200/70 transition-colors duration-300 hover:border-amberheat-300 hover:text-amberheat-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {LINK_GROUPS.map((group) => (
              <div key={group.heading}>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-ember-400">
                  {group.heading}
                </h3>
                <ul className="mt-5 space-y-3">
                  {group.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#top"
                        className="text-sm text-cream-200/70 transition-colors duration-200 hover:text-cream-50"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 select-none overflow-hidden">
          <p className="text-outline whitespace-nowrap font-display text-[18vw] font-black uppercase leading-none text-cream-200/25 lg:text-[13rem]">
            apptime
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-cream-200/10 pt-8 text-xs text-cream-200/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} apptime studio. All rights reserved.</p>
          <p className="uppercase tracking-[0.25em]">Made warm, on purpose.</p>
        </div>
      </div>
    </footer>
  );
}
