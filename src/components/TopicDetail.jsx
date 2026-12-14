import { hostOf, scheduleOf, subjectOf, thumbOf, topicHeadline, topicLines } from "../lib/topics";
import { safeUrl } from "../lib/guard";
import { watchUrlOf, youtubeIdFrom } from "../lib/youtube";
import { StepNav, UpNext, VideoFrame } from "./Watch";
import { CloseButton, Dialog } from "./ui";
import { IconCalendar, IconExternal, IconShelf } from "./icons";

/** A topic with its class video playing inside the app. `list` lets the viewer step through topics. */
export function TopicDetail({ item, onClose, onOpenShelf, list = [], onChange }) {
  const lines = item ? topicLines(item.topic) : [];
  const link = item ? safeUrl(item.link) : null;
  const videoId = link ? youtubeIdFrom(link) : null;
  const index = item ? list.findIndex((r) => r.id === item.id) : -1;
  const outline = index >= 0 && onChange && list.length > 1;

  return (
    <Dialog open={!!item} onClose={onClose} labelledBy="topic-title" narrow={!videoId && !outline}>
      {item && (
        <div className={outline ? "grid lg:grid-cols-[minmax(0,1fr)_320px]" : ""}>
          <div className="min-w-0">
            {videoId && <VideoFrame id={videoId} title={lines[0] || "Class video"} />}
            <div className="p-5 sm:p-6 space-y-6">
              <div className="flex items-start gap-4">
                <div className="min-w-0 flex-1">
                  <span className="badge mb-2">{subjectOf(item)}</span>
                  <h2 id="topic-title" className="text-[1.5rem] sm:text-[1.75rem] font-extrabold leading-tight" style={{ color: "var(--ink)" }}>
                    {lines[0] || "Untitled topic"}
                  </h2>
                </div>
                <CloseButton onClick={onClose} />
              </div>

              {outline && (
                <StepNav
                  index={index}
                  total={list.length}
                  onPrev={() => onChange(list[index - 1])}
                  onNext={() => onChange(list[index + 1])}
                  noun="topic"
                />
              )}

              <section className="card p-5" aria-labelledby="review-points">
                <h3 id="review-points" className="text-[17px] font-bold" style={{ color: "var(--ink)" }}>
                  What to review
                </h3>
                {lines.length ? (
                  <ul className="mt-3 space-y-2">
                    {lines.map((l, i) => (
                      <li key={i} className="text-[16px] leading-relaxed flex gap-3" style={{ color: "var(--ink-soft)" }}>
                        <span className="mt-[0.6em] w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: "var(--accent)" }} />
                        {l}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-[15px]" style={{ color: "var(--muted)" }}>
                    No details were written for this topic yet.
                  </p>
                )}
              </section>

              <dl className="grid sm:grid-cols-2 gap-3">
                <div className="card p-4 flex gap-3">
                  <span style={{ color: "var(--accent)" }}>
                    <IconShelf size={18} />
                  </span>
                  <div>
                    <dt className="text-[13px]" style={{ color: "var(--muted)" }}>
                      Subject
                    </dt>
                    <dd>
                      <button
                        type="button"
                        onClick={() => {
                          onOpenShelf(subjectOf(item));
                          onClose();
                        }}
                        className="font-semibold underline-offset-2 hover:underline"
                      >
                        {subjectOf(item)}
                      </button>
                    </dd>
                  </div>
                </div>
                <div className="card p-4 flex gap-3">
                  <span style={{ color: "var(--accent)" }}>
                    <IconCalendar size={18} />
                  </span>
                  <div>
                    <dt className="text-[13px]" style={{ color: "var(--muted)" }}>
                      Scheduled for
                    </dt>
                    <dd className="font-semibold">{scheduleOf(item) || "No date set"}</dd>
                  </div>
                </div>
              </dl>

              {videoId ? (
                <p className="text-[13px]" style={{ color: "var(--muted)" }}>
                  Video won't play?{" "}
                  <a href={watchUrlOf(videoId)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                    Open it on YouTube
                  </a>
                </p>
              ) : link ? (
                <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
                  Open study material on {hostOf(link)}
                  <IconExternal size={16} />
                </a>
              ) : (
                <p className="text-[15px]" style={{ color: "var(--muted)" }}>
                  This topic has no study link.
                </p>
              )}
            </div>
          </div>
          {outline && (
            <aside className="p-5 sm:p-6 lg:border-s border-t lg:border-t-0" style={{ borderColor: "var(--line)" }}>
              <UpNext
                list={list}
                index={index}
                onPick={onChange}
                titleOf={topicHeadline}
                thumbOf={(t) => thumbOf(t)}
                metaOf={(t) => scheduleOf(t) || subjectOf(t)}
              />
            </aside>
          )}
        </div>
      )}
    </Dialog>
  );
}
