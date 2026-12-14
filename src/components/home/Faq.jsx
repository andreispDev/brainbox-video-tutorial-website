import { Container } from "../ui";
import { Reveal } from "../motion";

const FAQS = [
  ["Is reView free?", "Yes. Every class is free to watch, and you don't need an account or a YouTube login."],
  [
    "Are these courses?",
    "No. There's nothing to enroll in or pay for. reView is a library of BrainBox's free review classes, sorted so you can find the one you need and watch it again.",
  ],
  [
    "Who teaches the classes?",
    "BrainBox Tutorial and Review Center. The classes are streamed on the BrainBox YouTube channel; reView only collects them in one place.",
  ],
  [
    "How soon do new classes show up?",
    "Usually within 30 minutes after a stream ends. Older classes and topic notes are added by the site admin.",
  ],
  ["Can I watch on my phone?", "Yes. Classes play right inside reView on any phone or computer."],
  ["Can I download the classes?", "No. Classes stream from YouTube, so you need an internet connection to watch."],
  [
    "Is reView connected to the Civil Service Commission?",
    "No. reView is a study aid. Check csc.gov.ph for official exam dates and announcements.",
  ],
];

/** Common questions. Opening one closes the others. The #faq link lands here. */
export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 py-16 sm:py-20 border-t" style={{ borderColor: "var(--line)" }} aria-labelledby="faq-title">
      <Container className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          <h2 id="faq-title" className="text-[1.6rem] sm:text-[2rem] font-extrabold leading-tight">
            Questions, answered
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="card divide-y" style={{ borderColor: "var(--line)" }}>
          {FAQS.map(([q, a]) => (
            <details key={q} name="faq" className="faq px-5 sm:px-6 py-4" style={{ borderColor: "var(--line)" }}>
              <summary className="flex items-center gap-4 font-display text-[17px] font-bold">{q}</summary>
              <p className="mt-2 text-[16px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                {a}
              </p>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
