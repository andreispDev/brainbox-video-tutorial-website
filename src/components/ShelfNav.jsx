import { IconShelf } from "./icons";

/** Subject shelves. Sidebar on wide screens, a scrolling strip on phones. */
export function ShelfNav({ shelves, total, active, onPick }) {
  const items = [{ name: "All", count: total }, ...shelves.map((s) => ({ name: s.name, count: s.items.length }))];

  return (
    <nav aria-label="Subjects">
      <h2
        className="hidden lg:flex items-center gap-2 font-book text-lg font-bold mb-3"
        style={{ color: "var(--ink)" }}
      >
        <IconShelf size={18} /> Shelves
      </h2>
      <ul className="flex lg:flex-col gap-1.5 overflow-x-auto [scrollbar-width:none] -mx-5 px-5 lg:mx-0 lg:px-0 pb-1 lg:pb-0">
        {items.map(({ name, count }) => {
          const on = active === name;
          return (
            <li key={name} className="shrink-0">
              <button
                onClick={() => onPick(name)}
                aria-current={on ? "true" : undefined}
                className="w-full flex items-center justify-between gap-4 h-10 px-3.5 rounded-lg text-[15px] whitespace-nowrap transition-colors"
                style={
                  on
                    ? { backgroundColor: "var(--accent)", color: "var(--accent-ink)", fontWeight: 700 }
                    : { color: "var(--ink-soft)", border: "1px solid var(--line)" }
                }
              >
                <span>{name === "All" ? "All subjects" : name}</span>
                <span
                  className="tabular-nums text-[13px]"
                  style={{ color: on ? "var(--accent-ink)" : "var(--muted)", opacity: on ? 0.8 : 1 }}
                >
                  {count}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
