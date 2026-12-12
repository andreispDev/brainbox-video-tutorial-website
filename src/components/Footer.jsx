import { IconShelf } from "./icons";

export function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)", borderTop: "4px solid var(--accent-2)" }}>
      <div className="max-w-6xl mx-auto px-5 py-8 flex items-center gap-3">
        <IconShelf size={22} />
        <div>
          <p className="font-book text-lg font-bold leading-tight">BrainBox Reviewer</p>
          <p className="text-[15px] opacity-80">Review topics and lessons for the Civil Service Exam.</p>
        </div>
      </div>
    </footer>
  );
}
