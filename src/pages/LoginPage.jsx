import { ArrowRight, Check, LockKeyhole, Phone, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { BrandMark } from '@/components/BrandMark';
import { DEMO_PHONE, validatePhone } from '@/utils/phoneValidation';

export function LoginPage({ onLogin }) {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const validationError = validatePhone(phone);
    setError(validationError ?? '');

    if (validationError) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      window.localStorage.setItem('youbloom-authenticated', 'true');
      onLogin();
    }, 420);
  }

  return (
    <main className="min-h-screen bg-paper">
      <div className="grid min-h-screen lg:grid-cols-[minmax(0,1.08fr)_minmax(420px,0.92fr)]">
        <section className="relative hidden overflow-hidden bg-forest px-12 py-12 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
          <div className="absolute -right-32 top-16 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-48 -left-32 h-[34rem] w-[34rem] rounded-full border border-white/10" />
          <div className="absolute left-1/3 top-1/2 h-36 w-36 rounded-full bg-coral/80 blur-3xl" />
          <div className="relative z-10"><BrandMark /></div>
          <div className="relative z-10 max-w-xl pb-12">
            <div className="mb-10 flex items-center gap-3 text-sm font-medium text-sage"><span className="h-px w-10 bg-sage/70" />A warmer way to stay connected</div>
            <h1 className="max-w-lg font-display text-5xl font-semibold leading-[1.05] tracking-[-0.05em] xl:text-7xl">Find your people. <span className="text-sage">Make room to bloom.</span></h1>
            <p className="mt-7 max-w-md text-base leading-7 text-white/65">A calm, considered directory for the people and communities that make life richer.</p>
          </div>
          <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-5 text-xs text-white/50"><span>Private by design</span><span>Est. 2024</span></div>
        </section>

        <section className="flex min-h-screen flex-col px-6 py-8 sm:px-12 lg:px-16 xl:px-24">
          <div className="flex items-center justify-between lg:hidden"><BrandMark compact /><span className="text-xs font-medium uppercase tracking-[0.18em] text-muted">Member space</span></div>
          <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-14">
            <div className="mb-10"><span className="eyebrow">Welcome back</span><h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.05em] text-ink sm:text-5xl">Your people are here.</h2><p className="mt-4 max-w-sm text-base leading-7 text-muted">Enter your phone number to open your YouBloom directory.</p></div>
            <form onSubmit={handleSubmit} noValidate>
              <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-ink">Mobile number</label>
              <div className={`input-wrap ${error ? 'input-wrap--error' : ''}`}><Phone size={18} className="shrink-0 text-muted" /><input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+254 712 345 678" value={phone} onChange={(event) => { setPhone(event.target.value); if (error) setError(''); }} aria-invalid={Boolean(error)} aria-describedby={error ? 'phone-error' : 'phone-help'} /></div>
              {error ? <p id="phone-error" className="mt-2 text-sm font-medium text-error" role="alert">{error}</p> : <p id="phone-help" className="mt-2 text-sm text-muted">Use the +254 country code.</p>}
              <button type="submit" disabled={isSubmitting} className="button-primary mt-8 w-full">{isSubmitting ? 'Opening your space…' : 'Continue'}{!isSubmitting && <ArrowRight size={18} />}</button>
            </form>
            <div className="mt-8 rounded-2xl border border-ink/10 bg-white/70 p-4"><div className="flex items-start gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage/20 text-forest"><Sparkles size={15} /></span><div><p className="text-sm font-semibold text-ink">Demo access</p><p className="mt-1 text-sm leading-6 text-muted">Try <button type="button" className="font-semibold text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest" onClick={() => setPhone(DEMO_PHONE)}>{DEMO_PHONE}</button> to explore the directory.</p></div></div></div>
            <div className="mt-8 flex items-center gap-2 text-xs text-muted"><LockKeyhole size={14} />Your number is only used for this demo sign-in.</div>
          </div>
          <div className="mx-auto flex w-full max-w-md items-center justify-between border-t border-ink/10 pt-5 text-xs text-muted"><span>© 2024 YouBloom</span><span className="flex items-center gap-1.5"><Check size={13} className="text-forest" /> A gentle space</span></div>
        </section>
      </div>
    </main>
  );
}
