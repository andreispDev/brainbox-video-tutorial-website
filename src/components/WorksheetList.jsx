import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { IconSheet, IconClose } from "./icons";
import { safeUrl } from "../lib/guard";

const PLAIN = { bg: "var(--tint)", text: "var(--ink-soft)", border: "var(--line)" };
const TYPE_COLORS = {
  Quiz: PLAIN,
  Exercise: PLAIN,
  "Practice Test": PLAIN,
  Drill: PLAIN,
  Other: PLAIN,
};

export function WorksheetList({ worksheets = [], onDelete }) {
  const [selected, setSelected] = useState(null);

  const handleDelete = (id) => {
    onDelete(id);
    toast.success("Worksheet deleted");
    if (selected?.id === id) setSelected(null);
  };

  if (worksheets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3">
        <span style={{ color: "var(--muted)" }}><IconSheet size={36} /></span>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          No worksheets yet
        </p>
        <p className="text-xs" style={{ color: "var(--muted)" }}>
          Click "New worksheet" to get started
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-2">
        <AnimatePresence>
          {worksheets.map((item) => {
            const colors = TYPE_COLORS[item.type] ?? TYPE_COLORS.Other;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.15 }}
                onClick={() => setSelected(item)}
                className="flex items-center gap-3 p-3.5 rounded-2xl cursor-pointer transition-all active:scale-[0.99]"
                style={{
                  backgroundColor: "var(--surface)",
                  border: "1px solid var(--line)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "var(--line-strong)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "var(--tint)")
                }
              >
                {/* Icon */}
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-base"
                  style={{
                    backgroundColor: colors.bg,
                    border: `1px solid ${colors.border}`,
                  }}
                >
                  <span style={{ color: colors.text }}><IconSheet size={18} /></span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-medium truncate"
                    style={{ color: "var(--ink)" }}
                  >
                    {item.title}
                  </p>
                  <p
                    className="text-xs truncate mt-0.5"
                    style={{ color: "var(--muted)" }}
                  >
                    {item.subject || "No subject"} ·{" "}
                    {new Date(item.createdAt).toLocaleDateString()}
                  </p>
                </div>

                {/* Type badge */}
                <span
                  className="flex-shrink-0 text-xs font-medium px-2.5 py-0.5 rounded-full border"
                  style={{
                    backgroundColor: colors.bg,
                    color: colors.text,
                    borderColor: colors.border,
                  }}
                >
                  {item.type}
                </span>

                {/* Chevron */}
                <svg
                  className="w-4 h-4 flex-shrink-0"
                  fill="none"
                  stroke="var(--line-strong)"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center px-4 pb-4 sm:pb-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/30"
              onClick={() => setSelected(null)}
            />

            <motion.div
              initial={{ scale: 0.98, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.98, opacity: 0, y: 12 }}
              transition={{ duration: 0.15 }}
              className="relative w-full max-w-md rounded-2xl p-5 sm:p-6 z-10 text-sm"
              style={{ backgroundColor: "var(--surface)", border: "1px solid var(--line)" }}
            >
              {/* Modal header */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="min-w-0">
                  <h2
                    className="text-[15px] font-semibold truncate"
                    style={{ color: "var(--ink)" }}
                  >
                    {selected.title}
                  </h2>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    {(() => {
                      const colors =
                        TYPE_COLORS[selected.type] ?? TYPE_COLORS.Other;
                      return (
                        <span
                          className="text-xs font-medium px-2.5 py-0.5 rounded-full border"
                          style={{
                            backgroundColor: colors.bg,
                            color: colors.text,
                            borderColor: colors.border,
                          }}
                        >
                          {selected.type}
                        </span>
                      );
                    })()}
                    {selected.subject && (
                      <span className="text-xs" style={{ color: "var(--muted)" }}>
                        {selected.subject}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="shrink-0 w-7 h-7 flex items-center justify-center rounded-lg border text-base leading-none transition-colors"
                  style={{ borderColor: "var(--tint)", color: "var(--muted)" }}
                >
                  <IconClose size={14} />
                </button>
              </div>

              <div
                className="h-px mb-4"
                style={{ backgroundColor: "var(--tint)" }}
              />

              <div className="space-y-3">
                {selected.instructions && (
                  <div>
                    <p
                      className="text-xs font-medium mb-1"
                      style={{ color: "var(--muted)" }}
                    >
                      Instructions
                    </p>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--accent)" }}
                    >
                      {selected.instructions}
                    </p>
                  </div>
                )}
                {safeUrl(selected.link) && (
                  <div>
                    <p
                      className="text-xs font-medium mb-1"
                      style={{ color: "var(--muted)" }}
                    >
                      Link
                    </p>
                    <a
                      href={safeUrl(selected.link)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs underline underline-offset-2 break-all transition-opacity hover:opacity-70"
                      style={{ color: "var(--accent)" }}
                    >
                      {selected.link}
                    </a>
                  </div>
                )}
                <div>
                  <p
                    className="text-xs font-medium mb-1"
                    style={{ color: "var(--muted)" }}
                  >
                    Added
                  </p>
                  <p className="text-xs" style={{ color: "var(--ink-soft)" }}>
                    {new Date(selected.createdAt).toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <div
                className="h-px my-4"
                style={{ backgroundColor: "var(--tint)" }}
              />

              <div className="flex justify-between items-center">
                <button
                  onClick={() => handleDelete(selected.id)}
                  className="h-[34px] px-3.5 text-xs rounded-xl border transition-colors"
                  style={{
                    borderColor: "var(--line)",
                    color: "#a33a2e",
                    backgroundColor: "transparent",
                  }}
                >
                  Delete
                </button>
                <button
                  onClick={() => setSelected(null)}
                  className="h-[34px] px-3.5 text-xs rounded-xl border transition-colors"
                  style={{ borderColor: "var(--tint)", color: "var(--ink-soft)" }}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
