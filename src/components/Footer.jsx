import { Brand } from "./Logo";

const LINKS = [
  ["/#lessons", "Classes"],
  ["/#library", "Topics"],
  ["/#about", "About"],
  ["/#faq", "FAQs"],
];

export function Footer() {
  return (
    <footer className="border-t" style={{ borderColor: "var(--line)" }}>
      <div className="max-w-6xl mx-auto px-5 pt-10 pb-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:justify-between">
          <a href="/#" aria-label="Boxset home">
            <Brand height={30} />
          </a>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]" style={{ color: "var(--ink-soft)" }}>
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
        <div
          className="mt-8 pt-6 border-t flex flex-col sm:flex-row gap-3 sm:justify-between text-[14px]"
          style={{ borderColor: "var(--line)", color: "var(--muted)" }}
        >
          <p>Classes by BrainBox Tutorial and Review Center, from the BrainBox YouTube channel.</p>
          <p className="flex gap-5">
            <a href="/#privacy" className="underline-offset-4 hover:underline">
              Privacy
            </a>
            <a href="/#terms" className="underline-offset-4 hover:underline">
              Terms
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
