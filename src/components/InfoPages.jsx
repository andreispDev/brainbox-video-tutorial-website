import { Logo } from "./Logo";
import { Container, PageHeader } from "./ui";

const UPDATED = "December 14, 2026";

function Page({ title, children }) {
  return (
    <main id="main" className="flex-1">
      <PageHeader title={title} description={`Last updated ${UPDATED}`} />
      <Container className="py-10">
        <div className="card max-w-3xl p-6 sm:p-10 space-y-6 text-[17px] leading-relaxed" style={{ color: "var(--ink-soft)" }}>
          {children}
        </div>
      </Container>
    </main>
  );
}

function H({ children }) {
  return (
    <h2 className="text-[1.35rem] font-extrabold pt-2" style={{ color: "var(--ink)" }}>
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
        reView collects the free Civil Service Exam classes from the BrainBox YouTube channel in one place. You
        don't need an account, and we never ask for your name, email or phone number.
      </p>

      <H>View only</H>
      <p>
        Visitors can read and watch, but can't post anything. Classes and topics are posted by the site admin, so
        we don't collect anything you type. The admin's sign-in is kept in their own browser so they stay signed in.
      </p>

      <H>What stays in your browser</H>
      <List
        items={[
          "The topics you opened recently, so you can find them again. Clear them with the Clear button on the Topics page.",
        ]}
      />
      <p>This site sets no cookies of its own and runs no ads or tracking.</p>

      <H>Services this site loads</H>
      <List
        items={[
          "Supabase stores the topics and videos and receives your request when you read them.",
          "YouTube provides the list of BrainBox channel videos, the thumbnails and the video player. Videos use YouTube's privacy-enhanced mode, so YouTube sets no cookies until you press play. After that, YouTube's own privacy policy applies.",
          "Our hosting provider keeps standard server logs, such as IP addresses, for security.",
        ]}
      />

      <H>Questions or corrections</H>
      <p>
        To report a mistake or ask about a topic or video, contact the site admin.
      </p>
    </Page>
  );
}

export function TermsPage() {
  return (
    <Page title="Terms of use">
      <p>By using reView you agree to these terms. They are short on purpose.</p>

      <H>For studying</H>
      <p>
        The classes and topics here are study aids. We work to keep them accurate but can't promise they are complete
        or current. Always check official announcements from the Civil Service Commission. This site is not affiliated
        with the Civil Service Commission.
      </p>

      <H>Classes and topics</H>
      <p>
        The classes are by BrainBox Tutorial and Review Center. The site admin adds and updates what's shown here. Videos stay on YouTube and follow YouTube's terms. Please don't copy the
        materials to sell or republish them as your own.
      </p>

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
    <main id="main" className="flex-1 flex items-center">
      <Container className="py-20 text-center">
        <span className="inline-flex">
          <Logo size={72} />
        </span>
        <h1 className="mt-6 text-[2.5rem] sm:text-[3.25rem] font-extrabold leading-tight" style={{ color: "var(--ink)" }}>
          Nothing to replay here
        </h1>
        <p className="mt-3 text-[17px] max-w-[44ch] mx-auto" style={{ color: "var(--muted)" }}>
          This link is old or mistyped. The classes are still where you left them.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={onHome} className="btn btn-primary">
            Go to the home page
          </button>
          <a href="/#lessons" className="btn btn-secondary">
            Browse classes
          </a>
        </div>
      </Container>
    </main>
  );
}
