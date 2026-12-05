import { ArrowLeft, Building2, Globe2, Mail, MapPin, Phone, Quote } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { fetchUsers } from '@/services/users';

function initials(name) { return name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase(); }

export function ProfilePage({ id, onBack, onSignOut }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isCurrent = true;
    fetchUsers().then((users) => {
      const selectedUser = users.find((item) => item.id === id);
      if (!selectedUser) throw new Error('We could not find that member.');
      if (isCurrent) setUser(selectedUser);
    }).catch((fetchError) => {
      if (isCurrent) setError(fetchError instanceof Error ? fetchError.message : 'Something went wrong while loading this profile.');
    }).finally(() => {
      if (isCurrent) setIsLoading(false);
    });

    return () => { isCurrent = false; };
  }, [id]);

  return (
    <AppShell onSignOut={onSignOut}>
      <div className="page-width py-10 sm:py-14"><button type="button" onClick={onBack} className="button-ghost -ml-3"><ArrowLeft size={17} /> Back to directory</button>
        {isLoading && <div className="mt-10 h-[500px] animate-pulse rounded-[2rem] bg-white/60" />}
        {error && <div className="mt-10 rounded-3xl border border-error/20 bg-error/5 p-10 text-center"><p className="font-display text-2xl font-semibold">{error}</p><button type="button" onClick={onBack} className="button-secondary mt-6">Return to directory</button></div>}
        {user && <article className="mt-10 overflow-hidden rounded-[2rem] border border-ink/10 bg-white/70 shadow-card"><div className="relative overflow-hidden bg-forest px-6 py-10 text-white sm:px-12 sm:py-14"><div className="absolute -right-8 -top-24 h-64 w-64 rounded-full border border-white/10" /><div className="absolute bottom-[-110px] left-1/2 h-64 w-64 rounded-full bg-coral/30 blur-3xl" /><div className="relative z-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"><div><div className={`avatar avatar-${(user.id % 4) + 1} mb-6 border-4 border-white/20 text-lg`}>{initials(user.name)}</div><span className="eyebrow eyebrow--light">Member profile</span><h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">{user.name}</h1><p className="mt-2 text-base text-white/65">@{user.username}</p></div><div className="flex items-center gap-2 text-sm text-sage"><span className="h-2 w-2 rounded-full bg-sage" />Available to connect</div></div></div>
          <div className="grid gap-10 p-6 sm:p-12 lg:grid-cols-[1fr_0.85fr]"><div><span className="eyebrow">A little more about {user.name.split(' ')[0]}</span><p className="mt-4 max-w-xl font-display text-2xl leading-snug tracking-[-0.03em] text-ink sm:text-3xl">“{user.company.catchPhrase}”</p><div className="mt-4 flex items-start gap-3 text-sm leading-6 text-muted"><Quote size={17} className="mt-1 shrink-0 text-coral" /> Building thoughtful things at the intersection of people, ideas, and everyday progress.</div><div className="mt-10 grid gap-4 sm:grid-cols-2"><InfoItem icon={<Mail size={17} />} label="Email" value={user.email} /><InfoItem icon={<Phone size={17} />} label="Phone" value={user.phone} /><InfoItem icon={<Globe2 size={17} />} label="Website" value={user.website} /><InfoItem icon={<MapPin size={17} />} label="Based in" value={`${user.address.city}, ${user.address.zipcode}`} /></div></div><div className="rounded-3xl bg-sand p-6 sm:p-8"><div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-forest"><Building2 size={18} /></div><p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Works with</p><h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] text-ink">{user.company.name}</h2><p className="mt-3 text-sm leading-6 text-muted">{user.company.bs}.</p><div className="mt-8 border-t border-ink/10 pt-5 text-sm text-muted"><span className="font-semibold text-ink">{user.address.street}</span><br />{user.address.suite}, {user.address.city}</div></div></div>
        </article>}
      </div>
    </AppShell>
  );
}

function InfoItem({ icon, label, value }) { return <div className="flex min-w-0 items-start gap-3 rounded-2xl border border-ink/10 bg-white/50 p-4"><span className="text-coral">{icon}</span><div className="min-w-0"><p className="text-xs font-semibold uppercase tracking-[0.13em] text-muted">{label}</p><p className="mt-1 truncate text-sm font-medium text-ink">{value}</p></div></div>; }
