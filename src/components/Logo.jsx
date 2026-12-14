/**
 * reView logo. The V is turned on its side into a play button: a solid maroon
 * play triangle with the V's notch cut into its flat side. Letters are Bricolage
 * Grotesque ExtraBold converted to outlines, so the logo never waits on a font.
 * No background, no border. public/favicon.svg is the same shape.
 */
const LETTERS = "M36 660V373V132H176V342H184Q190 258 207.5 209.5Q225 161 251.5 140.5Q278 120 311 120Q329 120 348.5 125Q368 130 387 141L379 321Q357 308 336 301.5Q315 295 296 295Q264 295 242 313Q220 331 208.5 366Q197 401 197 451V660Z M675 674Q600 674 549.5 652.5Q499 631 468 593.5Q437 556 423.5 508Q410 460 410 407Q410 350 424.5 298Q439 246 469.5 205.5Q500 165 548.5 141.5Q597 118 665 118Q733 118 781.5 141.5Q830 165 859 207Q888 249 896.5 304Q905 359 894 423L511 429V341L770 336L749 387Q755 341 747.5 309.5Q740 278 720 261.5Q700 245 665 245Q628 245 606 264Q584 283 575 317.5Q566 352 566 399Q566 480 593 517Q620 554 676 554Q700 554 716 548Q732 542 742 530.5Q752 519 756 502.5Q760 486 759 465L907 473Q910 506 900.5 541Q891 576 865 606Q839 636 792.5 655Q746 674 675 674Z M1577 660V132H1739V660ZM1657 94Q1611 94 1586.5 74.5Q1562 55 1562 18Q1562 -20 1586.5 -39.5Q1611 -59 1657 -59Q1704 -59 1728.5 -39Q1753 -19 1753 18Q1753 54 1728.5 74Q1704 94 1657 94Z M2050 674Q1975 674 1924.5 652.5Q1874 631 1843 593.5Q1812 556 1798.5 508Q1785 460 1785 407Q1785 350 1799.5 298Q1814 246 1844.5 205.5Q1875 165 1923.5 141.5Q1972 118 2040 118Q2108 118 2156.5 141.5Q2205 165 2234 207Q2263 249 2271.5 304Q2280 359 2269 423L1886 429V341L2145 336L2124 387Q2130 341 2122.5 309.5Q2115 278 2095 261.5Q2075 245 2040 245Q2003 245 1981 264Q1959 283 1950 317.5Q1941 352 1941 399Q1941 480 1968 517Q1995 554 2051 554Q2075 554 2091 548Q2107 542 2117 530.5Q2127 519 2131 502.5Q2135 486 2134 465L2282 473Q2285 506 2275.5 541Q2266 576 2240 606Q2214 636 2167.5 655Q2121 674 2050 674Z M2421 660 2296 132H2468L2529 524H2534L2602 132H2781L2847 524H2852L2918 132H3079L2956 660H2745L2691 304H2686L2630 660Z";
const V = "M58.9 31.4L524.5 280.3A70 70 0 0 1 524.5 403.7L58.9 652.6A40 40 0 0 1 0.0 617.3L0.0 440.0A10 10 0 0 1 5.3 431.2L129.3 364.9A26 26 0 0 0 129.3 319.1L5.3 252.8A10 10 0 0 1 0.0 244.0L0.0 66.7A40 40 0 0 1 58.9 31.4Z";

/** The play-V on its own. Framed a little right of center so it looks centered. */
export function Logo({ size = 32, color = "var(--accent)", className = "" }) {
  return (
    <svg viewBox="-55 -8 700 700" width={size} height={size} aria-hidden="true" className={`shrink-0 ${className}`}>
      <path fill={color} d={V} />
    </svg>
  );
}

/** The wordmark. Letters take `ink`, the play-V takes `accent` and nudges forward on hover. */
export function Brand({ height = 28, ink = "var(--ink)", accent = "var(--accent)", label = "reView" }) {
  return (
    <svg
      viewBox="0 -62 3087 752"
      height={height}
      width={Math.round((height * 3087) / 752)}
      role="img"
      aria-label={label}
      className="brand shrink-0 overflow-visible"
    >
      <path fill={ink} d={LETTERS} />
      <g transform="translate(927 0)">
        <path className="brand-play" fill={accent} d={V} />
      </g>
    </svg>
  );
}
