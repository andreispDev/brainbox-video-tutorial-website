import { useMemo, useState } from "react";
import { CSE_SUBJECTS } from "../lib/topics";
import { seasonsFrom } from "../lib/seasons";
import { VideoCard } from "./VideoCard";
import { EmptyState, PageHeader, Container } from "./ui";
import { IconSearch, IconVideo } from "./icons";
import { SubjectIcon } from "./SubjectIcon";
import { Stagger, StaggerItem } from "./motion";

export function LessonsPage({ videos, loading, onPlay }) {
  const [subject, setSubject] = useState("All");
  const [query, setQuery] = useState("");

  const subjects = useMemo(() => {
    const used = new Set(videos.map((v) => v.subject).filter(Boolean));
    return ["All", ...CSE_SUBJECTS.filter((s) => used.has(s)), ...[...used].filter((s) => !CSE_SUBJECTS.includes(s))];
  }, [videos]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return videos.filter(
      (v) => (subject === "All" || v.subject === subject) && (!q || `${v.title} ${v.subject || ""}`.toLowerCase().includes(q)),
    );
  }, [videos, subject, query]);
  const seasons = useMemo(() => seasonsFrom(shown), [shown]);
  const count = (s) => (s === "All" ? videos.length : videos.filter((v) => v.subject === s).length);

  return (
    <main id="main" className="flex-1">
      <PageHeader
        title="Classes"
        description="Every class BrainBox has streamed for the Civil Service Exam, grouped by the exam it prepares for. New streams appear on their own."
      >
        <search>
          <form onSubmit={(e) => e.preventDefault()} className="grid gap-3">
            <div className="relative max-w-[640px]">
              <label htmlFor="class-search" className="sr-only">
                Search classes
              </label>
              <span className="absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--muted)" }}>
                <IconSearch size={18} />
              </span>
              <input
                id="class-search"
                name="q"
                type="search"
                enterKeyHint="search"
                autoComplete="off"
                placeholder="Search classes"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="input ps-11"
              />
            </div>
            {subjects.length > 2 && (
              <div className="flex flex-wrap gap-2" role="group" aria-label="Subject">
                {subjects.map((s) => (
                  <button key={s} type="button" onClick={() => setSubject(s)} aria-pressed={s === subject} className="chip">
                    {s !== "All" && <SubjectIcon subject={s} size={16} />}
                    {s === "All" ? "All subjects" : s}
                    <span className="count">{count(s)}</span>
                  </button>
                ))}
              </div>
            )}
          </form>
        </search>
      </PageHeader>

      <Container className="py-10">
        {loading ? (
          <p className="text-[15px]" style={{ color: "var(--muted)" }} aria-live="polite">
            Loading classes…
          </p>
        ) : shown.length ? (
          <div className="space-y-14">
            {seasons.map((season) => {
              const id = `season-${season.exam ?? "next"}`;
              return (
                <section key={id} aria-labelledby={id} className="cv-auto">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-5">
                    <h2 id={id} className="text-[1.5rem] font-extrabold" style={{ color: "var(--ink)" }}>
                      {season.label}
                    </h2>
                    <span className={`badge ${season.status === "Upcoming" ? "badge-accent" : ""}`}>{season.status}</span>
                    <span className="text-[14px] ms-auto" style={{ color: "var(--muted)" }}>
                      {season.videos.length} {season.videos.length === 1 ? "class" : "classes"}
                    </span>
                  </div>
                  <Stagger as="div" key={`${subject}|${query}`} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {season.videos.map((v) => (
                      <StaggerItem as="div" key={v.id}>
                        <VideoCard video={v} onPlay={onPlay} />
                      </StaggerItem>
                    ))}
                  </Stagger>
                </section>
              );
            })}
          </div>
        ) : (
          <EmptyState
            icon={<IconVideo size={22} />}
            title={query || subject !== "All" ? "No classes match" : "No classes yet"}
            action={
              (query || subject !== "All") && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setQuery("");
                    setSubject("All");
                  }}
                >
                  Show all classes
                </button>
              )
            }
          >
            {query || subject !== "All"
              ? "Try another word or subject."
              : "New classes from the BrainBox YouTube channel will show up here."}
          </EmptyState>
        )}
      </Container>
    </main>
  );
}
