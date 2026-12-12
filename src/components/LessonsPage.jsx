import { useMemo, useState } from "react";
import { CSE_SUBJECTS } from "../lib/topics";
import { seasonsFrom } from "../lib/seasons";
import { VideoCard } from "./VideoCard";
import { IconVideo } from "./icons";

export function LessonsPage({ videos, loading, onPlay }) {
  const [subject, setSubject] = useState("All");

  const subjects = useMemo(() => {
    const used = new Set(videos.map((v) => v.subject).filter(Boolean));
    return ["All", ...CSE_SUBJECTS.filter((s) => used.has(s)), ...[...used].filter((s) => !CSE_SUBJECTS.includes(s))];
  }, [videos]);

  const shown = subject === "All" ? videos : videos.filter((v) => v.subject === subject);
  const seasons = useMemo(() => seasonsFrom(shown), [shown]);

  return (
    <main className="w-full flex-1 max-w-6xl mx-auto px-5 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-book text-3xl font-bold" style={{ color: "var(--ink)" }}>
            Lessons
          </h1>
          <p className="mt-1 text-[16px] max-w-[60ch]" style={{ color: "var(--muted)" }}>
            Recorded classes and live streams from the{" "}
            <a
              href="https://www.youtube.com/@BrainboxYoutubeChannel/streams"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
              style={{ color: "var(--accent)" }}
            >
              BrainBox YouTube channel
            </a>
            . New streams show up here on their own. Watch them as many times as you need.
          </p>
        </div>
      </div>

      {subjects.length > 2 && (
        <div className="mt-5 flex gap-1.5 overflow-x-auto [scrollbar-width:none] -mx-5 px-5" role="tablist" aria-label="Filter by subject">
          {subjects.map((s) => {
            const on = s === subject;
            return (
              <button
                key={s}
                role="tab"
                aria-selected={on}
                onClick={() => setSubject(s)}
                className="shrink-0 h-9 px-3.5 rounded-full text-[14px] whitespace-nowrap"
                style={
                  on
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-ink)", fontWeight: 700 }
                    : { border: "1px solid var(--line)", color: "var(--ink-soft)" }
                }
              >
                {s === "All" ? "All subjects" : s}
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-6">
        {loading ? (
          <p className="text-[15px]" style={{ color: "var(--muted)" }}>
            Loading lessons…
          </p>
        ) : shown.length ? (
          <div className="space-y-10">
            {seasons.map((season) => {
              const upcoming = season.status === "Upcoming";
              return (
                <section key={season.exam ?? "next"} aria-labelledby={`season-${season.exam ?? "next"}`}>
                  <div
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pb-3 mb-4 border-b"
                    style={{ borderColor: upcoming ? "var(--accent)" : "var(--line)" }}
                  >
                    <h2 id={`season-${season.exam ?? "next"}`} className="font-book text-2xl font-bold" style={{ color: "var(--ink)" }}>
                      {season.label}
                    </h2>
                    <p className="text-[14px]" style={{ color: "var(--muted)" }}>
                      <span
                        className="inline-block mr-2 px-2.5 py-0.5 rounded-full text-[13px] font-bold"
                        style={
                          upcoming
                            ? { backgroundColor: "var(--accent)", color: "var(--accent-ink)" }
                            : { backgroundColor: "var(--tint)", color: "var(--ink-soft)" }
                        }
                      >
                        {season.status}
                      </span>
                      {season.videos.length} {season.videos.length === 1 ? "lesson" : "lessons"}
                    </p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {season.videos.map((v) => (
                      <VideoCard key={v.id} video={v} onPlay={onPlay} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl py-14 px-6 text-center" style={{ border: "1px dashed var(--line-strong)" }}>
            <span className="inline-block" style={{ color: "var(--muted)" }}>
              <IconVideo size={32} />
            </span>
            <p className="font-book text-lg mt-2" style={{ color: "var(--ink)" }}>
              No lessons yet
            </p>
            <p className="text-[15px] mt-1 max-w-[46ch] mx-auto" style={{ color: "var(--muted)" }}>
              New classes from the BrainBox YouTube channel will show up here.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
