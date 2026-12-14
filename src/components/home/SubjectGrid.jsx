import { shelvesFrom } from "../../lib/topics";
import { Container, SectionHeading } from "../ui";
import { IconArrowRight } from "../icons";
import { SubjectIcon } from "../SubjectIcon";
import { Reveal, Stagger, StaggerItem, Tile3D } from "../motion";

// What each part of the exam covers, for the subject cards.
const ABOUT_SUBJECT = {
  "Verbal Ability": "Vocabulary, grammar, analogies and reading comprehension.",
  "Analytical Ability": "Word and number patterns, logic and data interpretation.",
  "Clerical Ability": "Filing, alphabetizing, spelling and clerical operations.",
  "Numerical Ability": "Arithmetic, fractions, percentages and word problems.",
  "General Information": "The Constitution, RA 6713, peace and human rights, environment.",
};

/** One card per subject, with its topic and class counts. */
export function SubjectGrid({ reviews, videos, onStart, onOpenShelf }) {
  const shelves = shelvesFrom(reviews);
  const classCount = (subject) => videos.filter((v) => v.subject === subject).length;
  return (
    <section className="py-16 sm:py-20" aria-labelledby="subjects">
      <Container>
        <Reveal>
        <SectionHeading
          id="subjects"
          title="Browse by subject"
          description="The five parts of the Civil Service Exam, each with its classes and topic notes."
          action={
            <button type="button" onClick={onStart} className="btn btn-secondary btn-sm">
              All topics <span className="arrow-nudge inline-flex"><IconArrowRight size={16} /></span>
            </button>
          }
        />
        </Reveal>
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shelves
            .filter((s) => ABOUT_SUBJECT[s.name] || s.items.length)
            .map((s) => (
              <StaggerItem key={s.name}>
                <button
                  type="button"
                  onClick={() => onOpenShelf(s.name)}
                  className="group card card-link lift w-full h-full text-left p-6 flex flex-col gap-4"
                >
                  <span className="flex items-start justify-between">
                    <Tile3D size={52}>
                      <SubjectIcon subject={s.name} size={24} />
                    </Tile3D>
                    <span className="arrow-nudge" style={{ color: "var(--accent)" }}>
                      <IconArrowRight size={20} />
                    </span>
                  </span>
                  <span>
                    <span className="block font-display text-[20px] font-bold" style={{ color: "var(--ink)" }}>
                      {s.name}
                    </span>
                    <span className="block mt-1.5 text-[15px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                      {ABOUT_SUBJECT[s.name] || "Extra topics from BrainBox."}
                    </span>
                  </span>
                  <span className="mt-auto flex flex-wrap gap-2">
                    <span className="badge">
                      {s.items.length} {s.items.length === 1 ? "topic" : "topics"}
                    </span>
                    {classCount(s.name) > 0 && (
                      <span className="badge">
                        {classCount(s.name)} {classCount(s.name) === 1 ? "class" : "classes"}
                      </span>
                    )}
                  </span>
                </button>
              </StaggerItem>
            ))}
        </Stagger>
      </Container>
    </section>
  );
}
