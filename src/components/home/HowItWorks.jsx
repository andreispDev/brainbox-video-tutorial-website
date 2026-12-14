import { Container, SectionHeading } from "../ui";
import { IconPlay, IconRepeat, IconShelf } from "../icons";
import { Reveal, Stagger, StaggerItem, Tile3D } from "../motion";

const STEPS = [
  [IconShelf, "Pick a subject", "Start from the part of the exam you find hardest, or from the newest class."],
  [IconPlay, "Watch the class", "Every class plays here, with the rest of its list beside it."],
  [IconRepeat, "Rewatch before the exam", "Come back to the hard parts as often as you need. Nothing to sign up for."],
];

/** Three steps from picking a subject to rewatching before the exam. */
export function HowItWorks() {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="how">
      <Container>
        <Reveal>
          <SectionHeading id="how" title="How reView works" />
        </Reveal>
        <Stagger as="ol" className="grid gap-4 md:grid-cols-3">
          {STEPS.map(([Icon, t, d], i) => (
            <StaggerItem key={t} className="group card p-6">
              <span className="flex items-center justify-between">
                <Tile3D size={52}>
                  <Icon size={24} />
                </Tile3D>
                <span className="font-display text-[2.5rem] font-extrabold leading-none" style={{ color: "var(--line-strong)" }}>
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-5 text-[20px] font-bold" style={{ color: "var(--ink)" }}>
                {t}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                {d}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
