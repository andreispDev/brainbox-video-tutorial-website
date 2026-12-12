import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

const TYPE_COLORS = {
  Quiz: { bg: "#EEF2FF", text: "#4338CA", border: "#C7D2FE" },
  Exercise: { bg: "#F0FDF4", text: "#15803D", border: "#BBF7D0" },
  "Practice Test": { bg: "#FFF7ED", text: "#C2410C", border: "#FED7AA" },
  Drill: { bg: "#FDF4FF", text: "#7E22CE", border: "#E9D5FF" },
  Other: { bg: "#EDE4D8", text: "#7A5C44", border: "#D9CABC" },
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
        <span className="text-4xl">📝</span>
        <p className="text-sm" style={{ color: "#B09880" }}>
          No worksheets yet
        </p>
        <p className="text-xs" style={{ color: "#C9B39E" }}>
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
                  backgroundColor: "#fff",
                  border: "1.5px solid #EDE4D8",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "#C9B39E")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "#EDE4D8")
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
                  {item.type === "Quiz" && "📋"}
                  {item.type === "Exercise" && "✏️"}
                  {item.type === "Practice Test" && "📄"}
                  {item.type === "Drill" && "🔁"}
                  {item.type === "Other" && "📎"}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-medium truncate"
                    style={{ color: "#2C1E14" }}
                  >
                    {item.title}
                  </p>
                  <p
                    className="text-xs truncate mt-0.5"
                    style={{ color: "#9C8270" }}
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
                  stroke="#C9B39E"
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
              style={{ backgroundColor: "#fff", border: "1.5px solid #DDD0C4" }}
            >
              {/* Modal header */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="min-w-0">
                  <h2
                    className="text-[15px] font-semibold truncate"
                    style={{ color: "#2C1E14" }}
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
                      <span className="text-xs" style={{ color: "#9C8270" }}>
                        {selected.subject}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="shrink-0 w-7 h-7 flex items-center justify-center rounded-lg border text-base leading-none transition-colors"
                  style={{ borderColor: "#EDE4D8", color: "#B09880" }}
                >
                  ×
                </button>
              </div>

              <div
                className="h-px mb-4"
                style={{ backgroundColor: "#EDE4D8" }}
              />

              <div className="space-y-3">
                {selected.instructions && (
                  <div>
                    <p
                      className="text-xs font-medium mb-1"
                      style={{ color: "#9C8270" }}
                    >
                      Instructions
                    </p>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "#4A3728" }}
                    >
                      {selected.instructions}
                    </p>
                  </div>
                )}
                {selected.link && (
                  <div>
                    <p
                      className="text-xs font-medium mb-1"
                      style={{ color: "#9C8270" }}
                    >
                      Link
                    </p>
                    <a
                      href={selected.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs underline underline-offset-2 break-all transition-opacity hover:opacity-70"
                      style={{ color: "#4A3728" }}
                    >
                      {selected.link} ↗
                    </a>
                  </div>
                )}
                <div>
                  <p
                    className="text-xs font-medium mb-1"
                    style={{ color: "#9C8270" }}
                  >
                    Added
                  </p>
                  <p className="text-xs" style={{ color: "#7A5C44" }}>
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
                style={{ backgroundColor: "#EDE4D8" }}
              />

              <div className="flex justify-between items-center">
                <button
                  onClick={() => handleDelete(selected.id)}
                  className="h-[34px] px-3.5 text-xs rounded-xl border transition-colors"
                  style={{
                    borderColor: "#FED7D7",
                    color: "#E53E3E",
                    backgroundColor: "#FFF5F5",
                  }}
                >
                  Delete
                </button>
                <button
                  onClick={() => setSelected(null)}
                  className="h-[34px] px-3.5 text-xs rounded-xl border transition-colors"
                  style={{ borderColor: "#EDE4D8", color: "#7A5C44" }}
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
