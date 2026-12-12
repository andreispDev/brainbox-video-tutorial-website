import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import { lookupVideo, thumbnailOf, youtubeIdFrom } from "../lib/youtube";
import { CSE_SUBJECTS } from "../lib/topics";
import { IconClose, IconVideo } from "./icons";
import { Honeypot } from "./Honeypot";
import { useSpamGuard } from "../lib/guard";

const field = "w-full px-3.5 py-2.5 text-[15px] rounded-xl outline-none";
const fieldStyle = { backgroundColor: "var(--bg)", border: "1px solid var(--line)" };

export function AddVideoForm({ open, onClose, onAdd }) {
  const [link, setLink] = useState("");
  const [title, setTitle] = useState("");
  const [channel, setChannel] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("idle"); // idle | looking | found | missing
  const [saving, setSaving] = useState(false);
  const [trap, setTrap] = useState("");
  const guard = useSpamGuard("video");

  useEffect(() => {
    if (open) guard.start();
  }, [open, guard]);

  const id = youtubeIdFrom(link);

  // Fill in the title as soon as a valid link is pasted.
  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    lookupVideo(id).then((info) => {
      if (cancelled) return;
      if (info) {
        setTitle((t) => t || info.title);
        setChannel(info.channel || "");
        setStatus("found");
      } else {
        setStatus("missing");
      }
    });
    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  function reset() {
    setLink("");
    setTitle("");
    setChannel("");
    setSubject("");
    setDescription("");
    setStatus("idle");
  }

  async function submit(e) {
    e.preventDefault();
    const blocked = guard.check(trap);
    if (blocked) return toast.error(blocked);
    if (!id) return toast.error("Paste a YouTube link, like youtu.be/…");
    if (!title.trim()) return toast.error("Add a title for this video.");
    try {
      setSaving(true);
      await onAdd({
        youtube_id: id,
        title: title.trim(),
        channel: channel || null,
        subject: subject || null,
        description: description.trim() || null,
      });
      guard.sent();
      toast.success("Video added");
      reset();
      onClose();
    } catch (err) {
      toast.error(
        err?.code === "23505"
          ? "That video is already in the lessons."
          : err?.code === "42P01" || /schema cache/.test(err?.message || "")
            ? "The videos table isn't set up yet. Run supabase/videos.sql in Supabase first."
            : "Couldn't add the video. Check your connection and try again.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0" style={{ backgroundColor: "var(--shade)" }} onClick={onClose} />
          <motion.form
            onSubmit={submit}
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 28, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative z-10 w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl p-6"
            style={{ backgroundColor: "var(--surface)", border: "1px solid var(--line)" }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)" }}
                >
                  <IconVideo size={20} />
                </span>
                <div>
                  <h2 className="font-book text-xl font-bold" style={{ color: "var(--ink)" }}>
                    Add a lesson video
                  </h2>
                  <p className="text-[14px]" style={{ color: "var(--muted)" }}>
                    Paste a YouTube link. Unlisted videos work, private ones won't play.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center"
                style={{ border: "1px solid var(--line)", color: "var(--muted)" }}
              >
                <IconClose size={16} />
              </button>
            </div>

            <Honeypot value={trap} onChange={setTrap} />

            <div className="mt-5 space-y-4">
              <label className="block">
                <span className="text-[14px] font-medium" style={{ color: "var(--ink-soft)" }}>
                  YouTube link
                </span>
                <input
                  autoFocus
                  value={link}
                  onChange={(e) => {
                    setLink(e.target.value);
                    setStatus(youtubeIdFrom(e.target.value) ? "looking" : "idle");
                  }}
                  placeholder="https://youtu.be/…"
                  className={`${field} mt-1.5`}
                  style={fieldStyle}
                />
                {link && !id && (
                  <span className="block mt-1.5 text-[13px]" style={{ color: "var(--accent-2)" }}>
                    That doesn't look like a YouTube video link.
                  </span>
                )}
                {status === "missing" && (
                  <span className="block mt-1.5 text-[13px]" style={{ color: "var(--accent-2)" }}>
                    YouTube didn't share this video's details. It may be private, so set it to Unlisted
                    on YouTube or it won't play here.
                  </span>
                )}
              </label>

              {id && (
                <img
                  src={thumbnailOf(id)}
                  alt={title ? `Thumbnail for ${title}` : "Thumbnail of the pasted video"}
                  className="w-full aspect-video object-cover rounded-xl"
                  style={{ border: "1px solid var(--line)" }}
                />
              )}

              <label className="block">
                <span className="text-[14px] font-medium" style={{ color: "var(--ink-soft)" }}>
                  Title {status === "looking" && <span style={{ color: "var(--muted)" }}>(looking it up…)</span>}
                </span>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={200}
                  className={`${field} mt-1.5`}
                  style={fieldStyle}
                />
              </label>

              <label className="block">
                <span className="text-[14px] font-medium" style={{ color: "var(--ink-soft)" }}>
                  Subject
                </span>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className={`${field} mt-1.5 cursor-pointer`}
                  style={fieldStyle}
                >
                  <option value="">No subject</option>
                  {CSE_SUBJECTS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-[14px] font-medium" style={{ color: "var(--ink-soft)" }}>
                  What it covers <span style={{ color: "var(--muted)" }}>(optional)</span>
                </span>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  maxLength={4000}
                  placeholder="e.g. Shortcuts for ratio and proportion problems"
                  className={`${field} mt-1.5 resize-none`}
                  style={fieldStyle}
                />
              </label>
            </div>

            <div className="mt-6 flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="h-11 px-5 rounded-full text-[15px] font-medium"
                style={{ border: "1px solid var(--line)", color: "var(--ink-soft)" }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="flex-1 h-11 rounded-full text-[15px] font-bold disabled:opacity-50"
                style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)" }}
              >
                {saving ? "Adding…" : "Add video"}
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
