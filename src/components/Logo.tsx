export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <rect width="64" height="64" rx="18" fill="#938BF3" />
      <path d="M16 44V22l10 13 10-13v22" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="47" cy="42" r="4.5" fill="#FFB27E" />
    </svg>
  );
}

export function Logo({ subtitle = true }: { subtitle?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <LogoMark />
      <div className="leading-tight">
        <div className="h-display text-lg font-semibold text-ink-800">
          MIA <span className="text-lav-500">IELTS</span>
        </div>
        {subtitle && <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mute-400">Vocabulary</div>}
      </div>
    </div>
  );
}
