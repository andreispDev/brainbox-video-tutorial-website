import { Container } from "../ui";
import { IconBolt, IconLayers, IconTag, IconUser } from "../icons";
import { Reveal, Stagger, StaggerItem, Tile3D } from "../motion";

const FACTS = [
  [IconTag, "Price", "Free, always"],
  [IconUser, "Account", "None needed"],
  [IconLayers, "Subjects", "All five CSE parts"],
  [IconBolt, "New classes", "Added on their own"],
];

/** What reView is, with four quick facts. The #about link lands here. */
export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-16 sm:py-20 border-t" style={{ borderColor: "var(--line)" }} aria-labelledby="about-title">
      <Container className="grid gap-10 grid-cols-[minmax(0,1fr)] lg:grid-cols-2 items-start">
        <Reveal>
          <h2 id="about-title" className="text-[1.6rem] sm:text-[2rem] font-extrabold leading-tight">
            Learning material, not a course
          </h2>
          <div className="mt-4 space-y-4 text-[17px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
            <p>
              BrainBox Tutorial and Review Center streams free classes for the Civil Service Exam, Professional and
              Sub-Professional, on its YouTube channel. reView keeps all of them in one place.
            </p>
            <p>
              There's nothing to enroll in and nothing to pay. Each class is filed under its subject and the exam it
              prepares for, with topic notes that say what it covered.
            </p>
          </div>
        </Reveal>
        <Stagger as="dl" className="grid grid-cols-2 gap-4">
          {FACTS.map(([Icon, k, v]) => (
            <StaggerItem as="div" key={k} className="group card p-5">
              <Tile3D size={40} tone="light">
                <Icon size={19} />
              </Tile3D>
              <dt className="mt-4 text-[13px]" style={{ color: "var(--muted)" }}>
                {k}
              </dt>
              <dd className="mt-1 font-display text-[18px] font-bold">{v}</dd>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
