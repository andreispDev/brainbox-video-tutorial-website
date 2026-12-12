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

export const IconBook = make(
  <>
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
    <path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" />
    <path d="M8 7h8" />
  </>,
);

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
export const IconArrowLeft = make(<path d="M19 12H5m6-6-6 6 6 6" />);

export const IconSheet = make(
  <>
    <path d="M6 3h9l4 4v14H6z" />
    <path d="M15 3v4h4M9 12h7M9 16h5" />
  </>,
);

export const IconTrash = make(
  <>
    <path d="M4 7h16M10 11v6M14 11v6" />
    <path d="M6 7l1 13h10l1-13M9 7V4h6v3" />
  </>,
);

export const IconLamp = make(
  <>
    <path d="M5 10h14l-2.5-5h-9z" />
    <path d="M12 10v8M8 21h8M12 18v3" />
  </>,
);

export const IconMoon = make(
  <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />,
);

export const IconCard = make(
  <>
    <rect x="3" y="5" width="18" height="14" rx="1.5" />
    <path d="M7 9h10M7 13h6" />
  </>,
);

export const IconFilter = make(<path d="M4 6h16M7 12h10M10 18h4" />);

export const IconGlasses = make(
  <>
    <circle cx="6.5" cy="13" r="3.8" />
    <circle cx="17.5" cy="13" r="3.8" />
    <path d="M10.3 13c1-.9 2.4-.9 3.4 0M2.7 12 2 9M21.3 12 22 9" />
  </>,
);

export const IconBookmark = make(<path d="M7 3h10v18l-5-4-5 4z" />);

export const IconLinkedIn = make(
  <>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M8 10.5V17M8 7.5v.01M12 17v-6.5M12 13.5c0-1.7 1.2-3 2.7-3s2.3 1 2.3 2.8V17" />
  </>,
);

export const IconGitHub = make(
  <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />,
);

export const IconMail = make(
  <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 6.5 8.5 6 8.5-6" />
  </>,
);

export const IconPlay = make(<path d="M8 5.5v13l11-6.5z" fill="currentColor" />);

export const IconVideo = make(
  <>
    <rect x="3" y="6" width="13" height="12" rx="2" />
    <path d="m16 10 5-3v10l-5-3" />
  </>,
);
