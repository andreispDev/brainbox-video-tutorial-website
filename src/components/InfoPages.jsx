import { Owl } from "./Mascot";

const UPDATED = "December 13, 2026";

function Page({ title, children }) {
  return (
    <main className="w-full flex-1 max-w-3xl mx-auto px-5 py-10">
      <h1 className="font-book text-4xl font-bold" style={{ color: "var(--ink)" }}>
        {title}
      </h1>
      <p className="mt-2 text-[14px]" style={{ color: "var(--muted)" }}>
        Last updated {UPDATED}
      </p>
      <div className="legal mt-8 space-y-6 text-[17px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
        {children}
      </div>
    </main>
  );
}

function H({ children }) {
  return (
    <h2 className="font-book text-2xl font-bold pt-2" style={{ color: "var(--ink)" }}>
      {children}
    </h2>
  );
}

function List({ items }) {
  return (
    <ul className="space-y-2 list-disc pl-5 marker:text-[var(--accent)]">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export function PrivacyPage() {
  return (
    <Page title="Privacy policy">
      <p>
        BrainBox Reviewer is a free study site for Civil Service Exam takers. You don't need an account, and we never
        ask for your name, email or phone number.
      </p>

      <H>What you add is public</H>
      <p>
        Topics and lesson videos you add are saved in our database (hosted by Supabase) and shown to every visitor.
        Don't put personal information in them.
      </p>

      <H>What stays in your browser</H>
      <List
        items={[
          "The topics you opened recently, so you can find them again. Clear them with the Clear button in the library.",
          "The time you last added something, used to slow down spam.",
          "Worksheets you create. They are kept only until you reload the page and are never sent to us.",
        ]}
      />
      <p>This site sets no cookies of its own and runs no ads or tracking.</p>

      <H>Services this site loads</H>
      <List
        items={[
          "Supabase stores the topics and videos and receives your request when you read or add them.",
          "Google Fonts provides the typefaces, so your browser connects to Google to download them.",
          "YouTube provides video thumbnails and the video player. Videos use YouTube's privacy-enhanced mode, so YouTube sets no cookies until you press play. After that, YouTube's own privacy policy applies.",
          "Our hosting provider keeps standard server logs, such as IP addresses, for security.",
        ]}
      />

      <H>Removing something</H>
      <p>
        To have a topic or video removed, contact BrainBox Tutorial and Review Center and tell us which one. We'll take
        it down.
      </p>
    </Page>
  );
}

export function TermsPage() {
  return (
    <Page title="Terms of use">
      <p>By using BrainBox Reviewer you agree to these terms. They are short on purpose.</p>

      <H>For studying</H>
      <p>
        The topics and lessons here are study aids. We work to keep them accurate but can't promise they are complete
        or current. Always check official announcements from the Civil Service Commission. This site is not affiliated
        with the Civil Service Commission.
      </p>

      <H>Adding topics and videos</H>
      <List
        items={[
          "Only add material that helps people review for the exam.",
          "Only share videos you made or have permission to share. They stay on YouTube and follow YouTube's terms.",
          "No spam, ads, offensive content or personal information about anyone.",
          "We may edit or remove anything that breaks these rules, without notice.",
        ]}
      />

      <H>No warranty</H>
      <p>
        The site is provided as is and may change or go offline at any time. We aren't responsible for exam results or
        for content on sites we link to.
      </p>

      <H>Changes</H>
      <p>If these terms change, we'll update the date at the top of this page.</p>
    </Page>
  );
}

export function NotFoundPage({ onHome }) {
  return (
    <main className="w-full flex-1 max-w-xl mx-auto px-5 py-16 text-center">
      <span className="inline-block">
        <Owl size={120} />
      </span>
      <h1 className="font-book text-4xl font-bold mt-4" style={{ color: "var(--ink)" }}>
        This page isn't on our shelves
      </h1>
      <p className="mt-3 text-[17px]" style={{ color: "var(--muted)" }}>
        The link may be old or mistyped. Dewey checked every shelf twice.
      </p>
      <button
        onClick={onHome}
        className="mt-8 h-12 px-6 rounded-full text-base font-bold"
        style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)" }}
      >
        Go to the library
      </button>
    </main>
  );
}
