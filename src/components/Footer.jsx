import { Brand } from "./Logo";
import { Container } from "./ui";

const COLUMNS = [
  ["Learn", [["/#lessons", "Classes"], ["/#library", "Topics"]]],
  ["reView", [["/#about", "About"], ["/#faq", "FAQs"]]],
  ["Legal", [["/#privacy", "Privacy"], ["/#terms", "Terms"]]],
];

export function Footer() {
  return (
    <footer className="mt-auto border-t" style={{ borderColor: "var(--line)", backgroundColor: "var(--surface)" }}>
      <Container className="py-12 grid gap-10 md:grid-cols-[1.4fr_2fr]">
        <div>
          <a href="/#" aria-label="reView home" className="inline-flex rounded-md">
            <Brand height={28} />
          </a>
          <p className="mt-4 text-[15px] leading-relaxed max-w-[38ch]" style={{ color: "var(--muted)" }}>
            Free replays of BrainBox's Civil Service Exam classes, sorted by subject and exam.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-3 gap-6">
          {COLUMNS.map(([title, links]) => (
            <div key={title}>
              <h2 className="font-display text-[15px] font-bold" style={{ color: "var(--ink)" }}>
                {title}
              </h2>
              <ul className="mt-3 space-y-2 text-[15px]" style={{ color: "var(--ink-soft)" }}>
                {links.map(([href, label]) => (
                  <li key={href}>
                    <a href={href} className="underline-offset-4 hover:underline">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </Container>
      <div className="border-t" style={{ borderColor: "var(--line)" }}>
        <Container className="py-5 text-[13px]" >
          <p style={{ color: "var(--muted)" }}>
            Classes by BrainBox Tutorial and Review Center, from the{" "}
            <a
              href="https://www.youtube.com/@BrainboxYoutubeChannel/streams"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              BrainBox YouTube channel
            </a>
            . reView is a study aid and isn't connected to the Civil Service Commission.
          </p>
        </Container>
      </div>
    </footer>
  );
}
