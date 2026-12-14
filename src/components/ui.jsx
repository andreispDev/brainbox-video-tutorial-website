import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Brand, Logo } from "./Logo";
import { IconClose, IconPlay } from "./icons";

/** Page container: one width and one side padding everywhere. */
export function Container({ children, className = "" }) {
  return <div className={`w-full max-w-6xl mx-auto px-5 sm:px-6 ${className}`}>{children}</div>;
}

const NAV = [
  ["lessons", "Classes"],
  ["library", "Topics"],
  ["about", "About"],
];

/** The top bar on every page. */
export function SiteHeader({ active, onNav }) {
  return (
    <header className="site-header sticky top-0 z-30 border-b" style={{ backgroundColor: "rgb(251 249 248 / 0.96)", borderColor: "var(--line)" }}>
      <Container className="h-16 flex items-center gap-3">
        <a href="/#" onClick={(e) => (e.preventDefault(), onNav("intro"))} aria-label="reView home" className="shrink-0 rounded-md">
          <span className="sm:hidden">
            <Logo size={30} />
          </span>
          <span className="hidden sm:inline-flex">
            <Brand height={26} />
          </span>
        </a>
        <nav className="ms-auto sm:ms-8 flex items-center gap-1" aria-label="Main">
          {NAV.map(([key, label]) => (
            <a
              key={key}
              href={`/#${key}`}
              onClick={(e) => (e.preventDefault(), onNav(key))}
              aria-current={active === key ? "page" : undefined}
              className={`nav-link btn btn-ghost btn-sm relative ${key === "about" ? "hidden sm:inline-flex" : ""}`}
            >
              {active === key && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-[10px]"
                  style={{ backgroundColor: "var(--tint)" }}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">{label}</span>
            </a>
          ))}
        </nav>
        <a
          href="/#lessons"
          onClick={(e) => (e.preventDefault(), onNav("lessons"))}
          className="btn btn-primary btn-sm hidden md:inline-flex ms-auto"
        >
          <IconPlay size={14} /> Start watching
        </a>
      </Container>
    </header>
  );
}

/** Title block at the top of a page. */
export function PageHeader({ title, description, children }) {
  return (
    <div className="border-b" style={{ borderColor: "var(--line)" }}>
      <Container className="pt-10 pb-8 sm:pt-14 sm:pb-10">
        <h1 className="text-[2.25rem] sm:text-[3rem] font-extrabold leading-[1.05]" style={{ color: "var(--ink)" }}>
          {title}
        </h1>
        {description && (
          <p className="mt-3 text-[17px] leading-relaxed max-w-[62ch]" style={{ color: "var(--ink-soft)" }}>
            {description}
          </p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </Container>
    </div>
  );
}

/** Heading row for a section, with an optional action on the right. */
export function SectionHeading({ id, title, description, action }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 mb-6">
      <div className="min-w-0">
        <h2 id={id} className="text-[1.6rem] sm:text-[2rem] font-extrabold leading-tight" style={{ color: "var(--ink)" }}>
          {title}
        </h2>
        {description && (
          <p className="mt-1.5 text-[16px] max-w-[60ch]" style={{ color: "var(--muted)" }}>
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

/** Shown when a list has nothing in it. Says what to do next. */
export function EmptyState({ icon, title, children, action }) {
  return (
    <div className="card py-14 px-6 text-center" style={{ borderStyle: "dashed", borderColor: "var(--line-strong)" }}>
      {icon && (
        <span className="inline-flex w-12 h-12 rounded-full items-center justify-center" style={{ backgroundColor: "var(--tint)", color: "var(--accent)" }}>
          {icon}
        </span>
      )}
      <p className="font-display text-xl font-bold mt-3" style={{ color: "var(--ink)" }}>
        {title}
      </p>
      {children && (
        <p className="text-[15px] mt-1 max-w-[46ch] mx-auto" style={{ color: "var(--muted)" }}>
          {children}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/**
 * A native modal <dialog>: focus moves in and back by itself, Esc and a click
 * on the backdrop close it. Content only renders while open.
 */
export function Dialog({ open, onClose, labelledBy, narrow = false, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={`dialog ${narrow ? "dialog-narrow" : ""}`}
      aria-labelledby={labelledBy}
      closedby="any"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {open && children}
    </dialog>
  );
}

export function CloseButton({ onClick, label = "Close" }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className="btn btn-secondary btn-icon shrink-0">
      <IconClose size={16} />
    </button>
  );
}
