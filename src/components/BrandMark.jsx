import { Sparkles } from 'lucide-react';

export function BrandMark({ compact = false }) {
  return (
    <div className={`flex items-center gap-3 ${compact ? 'gap-2' : ''}`}>
      <span className={`brand-mark ${compact ? 'brand-mark--small' : ''}`} aria-hidden="true">
        <Sparkles size={compact ? 15 : 18} strokeWidth={2.4} />
      </span>
      <span className={`font-display font-semibold tracking-[-0.04em] text-ink ${compact ? 'text-xl' : 'text-2xl'}`}>
        youbloom<span className="text-coral">.</span>
      </span>
    </div>
  );
}
