import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Loader2, AlertCircle } from 'lucide-react';
import { Reveal, WordReveal } from './motionPrimitives';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'loading' | 'success' | 'duplicate' | 'error';

export default function CtaBanner() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('loading');
    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert({ email: trimmed });

    if (!error) {
      setStatus('success');
      return;
    }
    if (error.code === '23505') {
      setStatus('duplicate');
    } else {
      setStatus('error');
    }
  }

  return (
    <section id="cta" className="relative overflow-hidden bg-ember-500 py-24 md:py-36">
      <motion.div
        aria-hidden
        initial={{ rotate: 0 }}
        whileInView={{ rotate: 24 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-[3rem] bg-amberheat-300/40 blur-2xl md:h-96 md:w-96"
      />
      <motion.div
        aria-hidden
        initial={{ rotate: 0 }}
        whileInView={{ rotate: -18 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full border-[3rem] border-espresso-950/10 md:h-[28rem] md:w-[28rem]"
      />

      <div className="relative mx-auto max-w-5xl px-5 text-center md:px-10">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-espresso-950/70">
            Limited early access
          </p>
        </Reveal>
        <h2 className="mt-6 font-display text-5xl font-black uppercase leading-[0.95] tracking-tightest text-espresso-950 md:text-8xl">
          <WordReveal text="Read tomorrow," />{' '}
          <span className="text-cream-50">
            <WordReveal text="tonight." delay={0.2} />
          </span>
        </h2>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-espresso-900/85 md:text-lg">
            Join the early list and get the first issue of apptime the moment
            it ships. No spam, one email a week, cancel anytime.
          </p>
        </Reveal>

        <Reveal delay={0.25}>
          <form onSubmit={handleSubmit} className="mx-auto mt-10 flex max-w-xl flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder="you@studio.com"
              className="min-w-0 flex-1 rounded-full border-2 border-espresso-950/20 bg-cream-50 px-6 py-4 text-sm font-medium text-espresso-900 placeholder:text-espresso-700/50 focus:border-espresso-950 focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-espresso-950 px-8 py-4 text-sm font-bold uppercase tracking-widest text-cream-50 transition-all duration-300 hover:bg-espresso-800 disabled:opacity-60"
            >
              {status === 'loading' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : status === 'success' ? (
                <Check className="h-4 w-4" />
              ) : (
                <>
                  Get the first issue
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>
        </Reveal>

        <div className="mx-auto mt-5 min-h-[1.5rem] max-w-xl" aria-live="polite">
          {status === 'success' && (
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-espresso-950">
              <Check className="h-4 w-4" /> You're on the list — issue 01 lands soon.
            </p>
          )}
          {status === 'duplicate' && (
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-espresso-950">
              <Check className="h-4 w-4" /> You're already subscribed. See you in the morning.
            </p>
          )}
          {status === 'error' && (
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-espresso-950">
              <AlertCircle className="h-4 w-4" />
              That didn't work — check the address and try again.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
