import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { IconClose } from "./icons";
import { safeUrl } from "../lib/guard";

const TYPES = ["Quiz", "Exercise", "Practice Test", "Drill", "Other"];

export function WorksheetForm({ open, onClose, onAdd }) {
  const [form, setForm] = useState({
    title: "",
    type: "Quiz",
    subject: "",
    instructions: "",
    link: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const resetForm = () =>
    setForm({
      title: "",
      type: "Quiz",
      subject: "",
      instructions: "",
      link: "",
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return toast.error("Give the worksheet a title.");
    if (form.link && !safeUrl(form.link)) return toast.error("The link must start with https://");
    try {
      setLoading(true);
      await onAdd({ ...form, title: form.title.trim(), link: safeUrl(form.link) || "" });
      toast.success("Worksheet added");
      resetForm();
      onClose();
    } catch {
      toast.error("Couldn\u2019t add the worksheet. Try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const input = `w-full h-[38px] border border-[var(--line)] rounded-xl px-3 text-sm
    bg-[var(--bg)] outline-none transition-colors
    focus:border-[var(--line-strong)] focus:bg-[var(--surface)]`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center px-4 pb-4 sm:pb-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/30" onClick={onClose} />

          <motion.form
            onSubmit={handleSubmit}
            initial={{ scale: 0.98, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.98, opacity: 0, y: 12 }}
            transition={{ duration: 0.15 }}
            className="relative w-full max-w-md rounded-2xl p-5 sm:p-6 z-10 text-sm"
            style={{ backgroundColor: "var(--surface)", border: "1px solid var(--line)" }}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h2
                  className="text-[15px] font-semibold"
                  style={{ color: "var(--ink)" }}
                >
                  New worksheet
                </h2>
                <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                  Fill in the worksheet details
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 w-7 h-7 flex items-center justify-center rounded-lg border text-base leading-none transition-colors"
                style={{ borderColor: "var(--tint)", color: "var(--muted)" }}
              >
                <IconClose size={14} />
              </button>
            </div>

            <div className="h-px mb-4" style={{ backgroundColor: "var(--tint)" }} />

            {/* Fields */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    className="text-xs font-medium"
                    style={{ color: "var(--ink-soft)" }}
                  >
                    Title <span className="text-red-400">*</span>
                  </label>
                  <input
                    name="title"
                    placeholder="Worksheet title"
                    value={form.title}
                    onChange={handleChange}
                    className={input}
                    style={{ color: "var(--ink)" }}
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    className="text-xs font-medium"
                    style={{ color: "var(--ink-soft)" }}
                  >
                    Type
                  </label>
                  <select
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                    className={`${input} appearance-none cursor-pointer`}
                    style={{ color: "var(--ink)" }}
                  >
                    {TYPES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  className="text-xs font-medium"
                  style={{ color: "var(--ink-soft)" }}
                >
                  Subject
                </label>
                <input
                  name="subject"
                  placeholder="e.g. Analytical, Verbal…"
                  value={form.subject}
                  onChange={handleChange}
                  className={input}
                  style={{ color: "var(--ink)" }}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  className="text-xs font-medium"
                  style={{ color: "var(--ink-soft)" }}
                >
                  Link
                </label>
                <input
                  name="link"
                  placeholder="https://"
                  value={form.link}
                  onChange={handleChange}
                  className={input}
                  style={{ color: "var(--ink)" }}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  className="text-xs font-medium"
                  style={{ color: "var(--ink-soft)" }}
                >
                  Instructions
                </label>
                <textarea
                  name="instructions"
                  placeholder="Any instructions or notes…"
                  value={form.instructions}
                  onChange={handleChange}
                  className={`${input} !h-20 py-2 resize-none`}
                  style={{ color: "var(--ink)" }}
                />
              </div>
            </div>

            <div className="h-px my-4" style={{ backgroundColor: "var(--tint)" }} />

            {/* Actions */}
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto h-[38px] px-4 text-xs rounded-xl border transition-colors"
                style={{ borderColor: "var(--tint)", color: "var(--ink-soft)" }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto h-[38px] px-4 text-xs rounded-xl font-medium transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)" }}
              >
                {loading ? "Adding…" : "Add worksheet"}
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
