import { useState } from 'react';
import { Aperture } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Statement', href: '#feature-split' },
  { label: 'Features', href: '#gallery' },
  { label: 'Early access', href: '#cta' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10 md:py-6">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ember-500 text-espresso-950">
            <Aperture className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-black uppercase tracking-tight text-cream-50">
            apptime
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-[0.25em] text-cream-200/70 transition-colors duration-300 hover:text-amberheat-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#cta"
            className="rounded-full bg-cream-50 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-espresso-950 transition-colors duration-300 hover:bg-amberheat-300"
          >
            Join the list
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-cream-200/20 md:hidden"
        >
          <span className={`h-0.5 w-4 bg-cream-50 transition-transform duration-300 ${open ? 'translate-y-1 rotate-45' : ''}`} />
          <span className={`h-0.5 w-4 bg-cream-50 transition-transform duration-300 ${open ? '-translate-y-1 -rotate-45' : ''}`} />
        </button>
      </div>

      {open && (
        <div className="border-t border-cream-200/10 bg-espresso-950/95 px-5 py-6 backdrop-blur md:hidden">
          <nav className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-2xl font-black uppercase tracking-wide text-cream-50 transition-colors hover:text-amberheat-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#cta"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex w-fit rounded-full bg-ember-500 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-espresso-950"
            >
              Join the list
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
