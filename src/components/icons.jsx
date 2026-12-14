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

export const IconRepeat = make(
  <>
    <path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7" />
    <path d="M20 4v4.7h-4.7" />
    <path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.3" />
    <path d="M4 20v-4.7h4.7" />
  </>,
);

export const IconTag = make(
  <>
    <path d="M3.5 12.6V4.5a1 1 0 0 1 1-1h8.1l8 8a1.4 1.4 0 0 1 0 2l-7.1 7.1a1.4 1.4 0 0 1-2 0z" />
    <circle cx="8.5" cy="8.5" r="1.4" />
  </>,
);

export const IconUser = make(
  <>
    <circle cx="12" cy="8" r="3.8" />
    <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
  </>,
);

export const IconLayers = make(
  <>
    <path d="m12 3.5 8.5 4.5-8.5 4.5L3.5 8z" />
    <path d="m3.5 12 8.5 4.5 8.5-4.5" />
    <path d="m3.5 16 8.5 4.5 8.5-4.5" />
  </>,
);

export const IconBolt = make(<path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z" />);

// One icon per part of the Civil Service Exam.
export const IconVerbal = make(
  <>
    <path d="M4 5.5h16v10.5H10l-4.5 3.5V16H4z" />
    <path d="M8 9.5h8M8 12.5h5" />
  </>,
);
export const IconAnalytical = make(
  <>
    <path d="M4 4h6.5v2.6a1.9 1.9 0 1 0 3 0V4H20v6.5h-2.6a1.9 1.9 0 1 0 0 3H20V20h-6.5v-2.6a1.9 1.9 0 1 0-3 0V20H4v-6.5h2.6a1.9 1.9 0 1 0 0-3H4z" />
  </>,
);
export const IconClerical = make(
  <>
    <path d="M3.5 7V18.5a1 1 0 0 0 1 1h15a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H11L9 5.5H4.5a1 1 0 0 0-1 1z" />
    <path d="M7.5 12.5h9M7.5 15.5h6" />
  </>,
);
export const IconNumerical = make(
  <>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M8 7h8" />
    <path d="M8.5 11.5h1M11.5 11.5h1M14.5 11.5h1M8.5 14.5h1M11.5 14.5h1M14.5 14.5h1M8.5 17.5h1M11.5 17.5h4" />
  </>,
);
export const IconGeneral = make(
  <>
    <path d="M3.5 9 12 4l8.5 5z" />
    <path d="M5.5 9.5v8M9.5 9.5v8M14.5 9.5v8M18.5 9.5v8" />
    <path d="M3.5 20h17" />
  </>,
);
