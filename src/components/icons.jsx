// Single-color line icons. They inherit color from `currentColor`.
const base = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const make = (paths) =>
  function Icon({ size = 18, ...props }) {
    return (
      <svg {...base} width={size} height={size} {...props}>
        {paths}
      </svg>
    );
  };

export const IconShelf = make(
  <>
    <path d="M3 21h18" />
    <path d="M5 21V6h3v15" />
    <path d="M10 21V4h3v17" />
    <path d="m15.5 7.2 2.9-.8 3 13.8-2.9.8z" />
  </>,
);

export const IconSearch = make(
  <>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.2-4.2" />
  </>,
);

export const IconPlus = make(<path d="M12 5v14M5 12h14" />);

export const IconClose = make(<path d="M6 6l12 12M18 6 6 18" />);

export const IconLink = make(
  <>
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
    <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </>,
);

export const IconExternal = make(
  <>
    <path d="M14 4h6v6" />
    <path d="M20 4 11 13" />
    <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </>,
);

export const IconClock = make(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </>,
);

export const IconCalendar = make(
  <>
    <rect x="3.5" y="5" width="17" height="15" rx="1.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </>,
);

export const IconChevronLeft = make(<path d="m15 6-6 6 6 6" />);
export const IconChevronRight = make(<path d="m9 6 6 6-6 6" />);

export const IconCard = make(
  <>
    <rect x="3" y="5" width="18" height="14" rx="1.5" />
    <path d="M7 9h10M7 13h6" />
  </>,
);

export const IconPlay = make(<path d="M8 5.5v13l11-6.5z" fill="currentColor" />);

export const IconVideo = make(
  <>
    <rect x="3" y="6" width="13" height="12" rx="2" />
    <path d="m16 10 5-3v10l-5-3" />
  </>,
);

export const IconGrid = make(
  <>
    <rect x="4" y="4" width="7" height="7" rx="1" />
    <rect x="13" y="4" width="7" height="7" rx="1" />
    <rect x="4" y="13" width="7" height="7" rx="1" />
    <rect x="13" y="13" width="7" height="7" rx="1" />
  </>,
);

export const IconList = make(
  <>
    <rect x="4" y="5" width="5" height="4" rx="1" />
    <rect x="4" y="15" width="5" height="4" rx="1" />
    <path d="M12 7h8M12 17h8" />
  </>,
);

export const IconBookOpen = make(
  <>
    <path d="M12 7c-2-1.4-4.8-2-8-1.6v12c3.2-.4 6 .2 8 1.6 2-1.4 4.8-2 8-1.6v-12C16.8 5 14 5.6 12 7z" />
    <path d="M12 7v12" />
  </>,
);

export const IconArrowRight = make(<path d="M5 12h14M13 6l6 6-6 6" />);
