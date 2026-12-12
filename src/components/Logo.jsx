/**
 * The Boxset mark: an open book with a play button across its pages. No tile,
 * no border. public/favicon.svg is the same drawing.
 */
export function Logo({ size = 32 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" className="shrink-0">
      <BookPlay />
    </svg>
  );
}

function BookPlay() {
  return (
    <>
      <path d="M30.5 17.5C23 12.2 12.5 11.2 4 13.8v35.6c8.5-2.4 19-1.4 26.5 4.2z" fill="#7b1113" />
      <path d="M33.5 17.5C41 12.2 51.5 11.2 60 13.8v35.6c-8.5-2.4-19-1.4-26.5 4.2z" fill="#7b1113" />
      <path
        d="M24 25.3c0-2.6 2.8-4.2 5.1-2.9l14.6 8.4c2.3 1.3 2.3 4.6 0 5.9l-14.6 8.4c-2.3 1.3-5.1-.3-5.1-2.9z"
        fill="#f2b233"
      />
    </>
  );
}

/**
 * The full logo: the mark with the name laid over its right page. The name gets
 * a thin outline in the color behind it (`on`), so it reads cleanly where the
 * two overlap. Set in Manrope.
 */
export function Brand({ height = 34, on = "var(--bg)", ink = "var(--ink)", label = "Boxset" }) {
  return (
    <svg viewBox="0 0 196 64" height={height} width={(height * 196) / 64} role="img" aria-label={label} className="shrink-0 overflow-visible">
      <BookPlay />
      <text
        x="55"
        y="45"
        fontFamily="Manrope, system-ui, sans-serif"
        fontWeight="800"
        fontSize="33"
        letterSpacing="-1.5"
        fill={ink}
        stroke={on}
        strokeWidth="6"
        strokeLinejoin="round"
        paintOrder="stroke"
      >
        Boxset
      </text>
    </svg>
  );
}
