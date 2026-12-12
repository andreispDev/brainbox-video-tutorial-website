/**
 * The Boxset mark: a box set of class "volumes" with a play button. The same
 * drawing is public/favicon.svg, so the tab icon and the logo always match.
 */
export function Logo({ size = 32 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" className="shrink-0">
      <rect width="64" height="64" rx="15" fill="#7b1113" />
      <rect x="12" y="15" width="40" height="36" rx="4" fill="#fbf7ef" />
      <rect x="16" y="19" width="8" height="28" rx="1.5" fill="#1f3a8a" />
      <rect x="26" y="19" width="8" height="28" rx="1.5" fill="#7b1113" />
      <rect x="36" y="19" width="8" height="28" rx="1.5" fill="#f2b233" />
      <path d="M18 23h4M28 23h4M38 23h4" stroke="#fbf7ef" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="47" cy="45" r="10" fill="#f2b233" stroke="#7b1113" strokeWidth="3" />
      <path d="M44.5 40.5v9l7.5-4.5z" fill="#7b1113" />
    </svg>
  );
}

/** Logo plus the name, for headers. */
export function Brand({ size = 30, showName = true }) {
  return (
    <span className="flex items-center gap-2.5">
      <Logo size={size} />
      {showName && (
        <span className="font-book text-xl font-bold tracking-tight" style={{ color: "var(--ink)" }}>
          Boxset
        </span>
      )}
    </span>
  );
}
