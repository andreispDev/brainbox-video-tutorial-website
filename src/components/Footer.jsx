import { IconGitHub, IconLinkedIn, IconMail, IconShelf } from "./icons";

// Fill in a link to show it. Empty links stay hidden.
const LINKS = [
  { label: "LinkedIn", href: "", Icon: IconLinkedIn },
  { label: "GitHub", href: "https://github.com/andreispDev", Icon: IconGitHub },
  { label: "Email", href: "", Icon: IconMail },
];

export function Footer() {
  const links = LINKS.filter((l) => l.href);
  return (
    <footer style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)", borderTop: "4px solid var(--accent-2)" }}>
      <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col sm:flex-row sm:items-center gap-5 sm:justify-between">
        <div className="flex items-center gap-3">
          <IconShelf size={22} />
          <div>
            <p className="font-book text-lg font-bold leading-tight">BrainBox Reviewer</p>
            <p className="text-[15px] opacity-80">
              Made by Andrei Portugal for Civil Service Exam takers.
            </p>
          </div>
        </div>
        <ul className="flex items-center gap-2" aria-label="Contact and profiles">
          {links.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="h-10 px-4 rounded-full flex items-center gap-2 text-[15px] font-medium transition-colors"
                style={{ border: "1px solid color-mix(in srgb, var(--accent-ink) 35%, transparent)" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "color-mix(in srgb, var(--accent-ink) 12%, transparent)")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
              >
                <Icon size={17} />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="max-w-6xl mx-auto px-5 pb-6 text-[13px] opacity-70">
        © {new Date().getFullYear()} Andrei Portugal. Study topics by BrainBox Tutorial and Review Center.
      </p>
    </footer>
  );
}
