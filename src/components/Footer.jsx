import { Logo } from "./Logo";

const LINKS = [
  ["/#library", "Library"],
  ["/#lessons", "Lessons"],
  ["/#privacy", "Privacy"],
  ["/#terms", "Terms"],
];

export function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)", borderTop: "4px solid var(--accent-2)" }}>
      <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col sm:flex-row sm:items-center gap-5 sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="rounded-[11px] p-[2px]" style={{ backgroundColor: "var(--accent-ink)" }}>
            <Logo size={34} animate={false} />
          </span>
          <div>
            <p className="font-book text-lg font-bold leading-tight">Eligibook</p>
            <p className="text-[15px] opacity-90">Review topics and lessons for the Civil Service Exam.</p>
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
            {LINKS.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="underline-offset-4 hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
