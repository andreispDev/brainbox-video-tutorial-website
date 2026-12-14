import { videoThumb, watchUrlOf } from "../lib/youtube";
import { StepNav, UpNext, VideoFrame } from "./Watch";
import { CloseButton, Dialog } from "./ui";

/** Plays a class inside the app, with the rest of the list beside it like a course outline. */
export function VideoPlayer({ video, onClose, list = [], onChange }) {
  const index = video ? list.findIndex((v) => v.youtube_id === video.youtube_id) : -1;

  return (
    <Dialog open={!!video} onClose={onClose} labelledBy="video-title">
      {video && (
        <div className="grid lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0">
            <VideoFrame id={video.youtube_id} title={video.title} />
            <div className="p-5 sm:p-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="min-w-0 flex-1">
                  {video.subject && <span className="badge mb-2">{video.subject}</span>}
                  <h2 id="video-title" className="text-[1.5rem] sm:text-[1.75rem] font-extrabold leading-tight" style={{ color: "var(--ink)" }}>
                    {video.title}
                  </h2>
                  <p className="mt-1 text-[14px]" style={{ color: "var(--muted)" }}>
                    {video.channel || "BrainBox"}
                  </p>
                </div>
                <CloseButton onClick={onClose} label="Close video" />
              </div>
              {index >= 0 && onChange && (
                <StepNav
                  index={index}
                  total={list.length}
                  onPrev={() => onChange(list[index - 1])}
                  onNext={() => onChange(list[index + 1])}
                />
              )}
              {video.description && (
                <details className="card faq px-4 py-3">
                  <summary className="flex items-center gap-3 font-semibold text-[15px]">About this class</summary>
                  <p className="mt-2 text-[15px] leading-relaxed whitespace-pre-line" style={{ color: "var(--ink-soft)" }}>
                    {video.description}
                  </p>
                </details>
              )}
              <p className="text-[13px]" style={{ color: "var(--muted)" }}>
                Video won't play?{" "}
                <a href={watchUrlOf(video.youtube_id)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  Open it on YouTube
                </a>
              </p>
            </div>
          </div>
          {index >= 0 && onChange && list.length > 1 && (
            <aside className="p-5 sm:p-6 lg:border-s border-t lg:border-t-0" style={{ borderColor: "var(--line)" }}>
              <UpNext
                list={list}
                index={index}
                onPick={onChange}
                titleOf={(v) => v.title}
                thumbOf={videoThumb}
                metaOf={(v) => v.subject || ""}
              />
            </aside>
          )}
        </div>
      )}
    </Dialog>
  );
}
