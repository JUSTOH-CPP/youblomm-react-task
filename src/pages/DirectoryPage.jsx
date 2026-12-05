import { ArrowUpRight, Building2, Search, UsersRound } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { fetchUsers } from '@/services/users';

function initials(name) {
  return name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase();
}

export function DirectoryPage({ onOpenProfile, onSignOut }) {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isCurrent = true;
    fetchUsers().then((data) => {
      if (isCurrent) setUsers(data);
    }).catch((fetchError) => {
      if (isCurrent) setError(fetchError instanceof Error ? fetchError.message : 'Something went wrong while loading the directory.');
    }).finally(() => {
      if (isCurrent) setIsLoading(false);
    });

    return () => { isCurrent = false; };
  }, []);

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return users;
    return users.filter((user) => [user.name, user.username, user.email, user.company.name].some((value) => value.toLowerCase().includes(query)));
  }, [search, users]);

  return (
    <AppShell onSignOut={onSignOut}>
      <div className="page-width py-12 sm:py-16 lg:py-20">
        <div className="flex flex-col justify-between gap-8 border-b border-ink/10 pb-10 md:flex-row md:items-end"><div><span className="eyebrow">Your directory</span><h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-[-0.05em] text-ink sm:text-5xl lg:text-6xl">The people who make your world feel bigger.</h1><p className="mt-5 max-w-xl text-base leading-7 text-muted">Browse your member circle, discover what they do, and find an easy reason to reach out.</p></div><div className="flex items-center gap-3 self-start rounded-full border border-ink/10 bg-white/60 px-4 py-2 text-sm text-muted md:self-auto"><UsersRound size={16} className="text-coral" /><span><strong className="text-ink">{users.length || '—'}</strong> members</span></div></div>
        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div className="search-wrap max-w-xl flex-1"><Search size={19} className="text-muted" /><input type="search" placeholder="Search by name, role, or email…" aria-label="Search the member directory" value={search} onChange={(event) => setSearch(event.target.value)} />{search && <span className="text-xs text-muted">{filteredUsers.length} found</span>}</div><span className="text-sm text-muted">Updated just now</span></div>
        {isLoading && <DirectorySkeleton />}
        {error && <ErrorState message={error} onRetry={() => window.location.reload()} />}
        {!isLoading && !error && filteredUsers.length === 0 && <EmptyState search={search} />}
        {!isLoading && !error && filteredUsers.length > 0 && <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{filteredUsers.map((user, index) => <button type="button" key={user.id} onClick={() => onOpenProfile(user.id)} className="member-card text-left" style={{ animationDelay: `${index * 45}ms` }}><div className="flex items-start justify-between gap-4"><div className={`avatar avatar-${(user.id % 4) + 1}`}>{initials(user.name)}</div><span className="card-arrow"><ArrowUpRight size={17} /></span></div><div className="mt-7"><h2 className="font-display text-2xl font-semibold tracking-[-0.04em] text-ink">{user.name}</h2><p className="mt-1 text-sm font-medium text-coral">@{user.username}</p></div><div className="mt-7 flex items-center gap-2 border-t border-ink/10 pt-4 text-sm text-muted"><Building2 size={15} /><span className="truncate">{user.company.name}</span></div></button>)}</div>}
      </div>
      <footer className="page-width flex flex-col gap-2 border-t border-ink/10 py-7 text-xs text-muted sm:flex-row sm:items-center sm:justify-between"><span>Small circles. Big possibilities.</span><span>Made for meaningful connections.</span></footer>
    </AppShell>
  );
}

function DirectorySkeleton() { return <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-label="Loading members">{[1, 2, 3, 4, 5, 6].map((item) => <div key={item} className="h-64 animate-pulse rounded-3xl border border-ink/5 bg-white/60" />)}</div>; }
function ErrorState({ message, onRetry }) { return <div className="mt-8 rounded-3xl border border-error/20 bg-error/5 p-8 text-center"><p className="font-display text-2xl font-semibold text-ink">The directory is taking a breather.</p><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">{message}</p><button type="button" onClick={onRetry} className="button-secondary mt-6">Try again</button></div>; }
function EmptyState({ search }) { return <div className="mt-8 rounded-3xl border border-ink/10 bg-white/60 p-12 text-center"><p className="font-display text-2xl font-semibold text-ink">No matches for “{search}”</p><p className="mt-2 text-sm text-muted">Try a different name, company, or email.</p></div>; }
