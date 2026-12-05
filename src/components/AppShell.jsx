import { LogOut, UserRound } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';

export function AppShell({ children, onSignOut }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-20 border-b border-ink/10 bg-paper/90 backdrop-blur-xl">
        <div className="page-width flex h-[76px] items-center justify-between">
          <a href="#directory" aria-label="YouBloom home" className="transition-opacity hover:opacity-75">
            <BrandMark compact />
          </a>
          <div className="flex items-center gap-3 sm:gap-6">
            <div className="hidden items-center gap-2 text-sm text-muted sm:flex">
              <UserRound size={16} />
              <span>Member space</span>
            </div>
            <button type="button" onClick={onSignOut} className="button-ghost group">
              <LogOut size={16} className="transition-transform group-hover:-translate-x-0.5" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
