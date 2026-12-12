import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { IconCard, IconClose } from "./icons";
import { Honeypot } from "./Honeypot";
import { safeUrl, useSpamGuard } from "../lib/guard";

export function ReviewForm({ onAdd, open, onClose }) {
  const [form, setForm] = useState({
    day_name: "",
    title: "",
    link: "",
    topic: "",
  });
  const [loading, setLoading] = useState(false);
  const [trap, setTrap] = useState("");
  const guard = useSpamGuard("topic");

  useEffect(() => {
    if (open) guard.start();
  }, [open, guard]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const resetForm = () =>
    setForm({ day_name: "", title: "", link: "", topic: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const blocked = guard.check(trap);
    if (blocked) return toast.error(blocked);
    if (!form.title) return toast.error("Pick a subject for this topic.");
    if (!form.topic.trim()) return toast.error("Write what to review for this topic.");
    if (form.topic.length > 2000) return toast.error("Keep the topic under 2,000 characters.");
    if (form.day_name.length > 20) return toast.error("Write the day as a single word, like Monday.");
    if (form.link && !safeUrl(form.link)) return toast.error("The link must start with https://");
    try {
      setLoading(true);
      await onAdd({
        ...form,
        day_name: form.day_name.trim(),
        topic: form.topic.trim(),
        link: safeUrl(form.link) || "",
      });
      guard.sent();
      toast.success("Topic added");
      resetForm();
      onClose();
    } catch {
      toast.error("Couldn\u2019t add the topic. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center px-4 pb-6 sm:pb-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "var(--shade)" }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="relative w-full max-w-md z-10 rounded-2xl p-5 sm:p-6"
            style={{
              backgroundColor: "var(--bg)",
              border: "1px solid var(--line)",
            }}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0"
                  style={{ backgroundColor: "var(--accent)" }}
                >
                  <span style={{ color: "var(--accent-ink)" }}><IconCard size={18} /></span>
                </div>
                <div>
                  <h2
                    className="text-sm font-semibold leading-tight"
                    style={{ color: "var(--ink)" }}
                  >
                    Add a review topic
                  </h2>
                  <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                    Fill in the topic details below
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-lg text-base leading-none transition-colors"
                style={{
                  border: "1px solid var(--line)",
                  color: "var(--muted)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <IconClose size={14} />
              </button>
            </div>

            <div
              className="mb-4"
              style={{ height: "1px", backgroundColor: "var(--tint)" }}
            />

            <Honeypot value={trap} onChange={setTrap} />

            {/* Fields */}
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    className="text-xs font-semibold"
                    style={{ color: "var(--muted)" }}
                  >
                    Day
                  </label>
                  <input
                    name="day_name"
                    maxLength={20}
                    placeholder="e.g. Monday"
                    value={form.day_name}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 text-sm rounded-xl outline-none transition-colors"
                    style={{
                      backgroundColor: "var(--surface)",
                      border: "1px solid var(--line)",
                      color: "var(--ink)",
                    }}
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    className="text-xs font-semibold"
                    style={{ color: "var(--muted)" }}
                  >
                    Subject <span style={{ color: "var(--accent-2)" }}>*</span>
                  </label>
                  <select
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 text-sm rounded-xl outline-none transition-colors appearance-none"
                    style={{
                      backgroundColor: "var(--surface)",
                      border: "1px solid var(--line)",
                      color: form.title ? "var(--ink)" : "var(--muted)",
                    }}
                  >
                    <option value="" disabled>
                      Pick subject…
                    </option>
                    <option value="Analytical">Analytical</option>
                    <option value="General Info">General Info</option>
                    <option value="Verbal Ability & Numerical Ability">
                      Verbal Ability & Numerical Ability
                    </option>
                    <option value="Verbal Ability">Verbal Ability Only</option>
                    <option value="Numerical Ability">
                      Numerical Ability Only
                    </option>
                    <option value="Clerical Ability">Clerical Ability</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  className="text-xs font-semibold"
                  style={{ color: "var(--muted)" }}
                >
                  Link
                </label>
                <input
                  name="link"
                  type="url"
                  inputMode="url"
                  placeholder="https://"
                  value={form.link}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 text-sm rounded-xl outline-none transition-colors"
                  style={{
                    backgroundColor: "var(--surface)",
                    border: "1px solid var(--line)",
                    color: "var(--ink)",
                  }}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  className="text-xs font-semibold"
                  style={{ color: "var(--muted)" }}
                >
                  Topic <span style={{ color: "var(--accent-2)" }}>*</span>
                </label>
                <textarea
                  name="topic"
                  maxLength={2000}
                  placeholder={"One item per line, e.g.\nRatio and proportion\nWord problems on percent"}
                  value={form.topic}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-3 py-2.5 text-sm rounded-xl outline-none transition-colors resize-none"
                  style={{
                    backgroundColor: "var(--surface)",
                    border: "1px solid var(--line)",
                    color: "var(--ink)",
                  }}
                />
              </div>
            </div>

            <div
              className="mt-4 mb-4"
              style={{ height: "1px", backgroundColor: "var(--tint)" }}
            />

            {/* Actions */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 sm:flex-none px-4 py-2.5 text-sm font-medium rounded-xl border transition-colors"
                style={{
                  borderColor: "var(--line)",
                  color: "var(--ink-soft)",
                  backgroundColor: "var(--surface)",
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-4 py-2.5 text-sm font-semibold rounded-xl transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-ink)",
                }}
              >
                {loading ? "Adding…" : "Add topic"}
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
