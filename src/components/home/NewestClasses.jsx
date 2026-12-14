import { Container, SectionHeading } from "../ui";
import { IconArrowRight } from "../icons";
import { Reveal, Stagger, StaggerItem } from "../motion";
import { VideoCard } from "../VideoCard";

/** The six newest classes. Hidden until there are at least two. */
export function NewestClasses({ videos, onPlay, onSeeLessons }) {
  if (videos.length < 2) return null;
  return (
    <section className="py-16 sm:py-20 border-y" style={{ borderColor: "var(--line)", backgroundColor: "var(--surface)" }} aria-labelledby="newest">
      <Container>
        <Reveal>
        <SectionHeading
          id="newest"
          title="Newest classes"
          description="Straight from BrainBox's live streams."
          action={
            <button type="button" onClick={onSeeLessons} className="btn btn-secondary btn-sm">
              All {videos.length} classes <span className="arrow-nudge inline-flex"><IconArrowRight size={16} /></span>
            </button>
          }
        />
        </Reveal>
        <Stagger as="div" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {videos.slice(0, 6).map((v) => (
            <StaggerItem as="div" key={v.id}>
              <VideoCard video={v} onPlay={onPlay} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
