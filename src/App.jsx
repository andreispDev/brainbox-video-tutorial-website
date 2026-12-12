import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Toaster } from "react-hot-toast";
import { LatestPosts, ReviewList } from "./components/ReviewList";
import { Intro } from "./components/Intro";
import { ShelfNav } from "./components/ShelfNav";
import { TopicDetail } from "./components/TopicDetail";
import { Mascot } from "./components/Mascot";
import { Footer } from "./components/Footer";
import { VideoPlayer } from "./components/VideoPlayer";
import { Brand, Logo } from "./components/Logo";
import { getVideos, getChannelVideos, mergeVideos } from "./services/videoService";

// Pages people open less often load on demand, so the main page downloads less.
const LessonsPage = lazy(() => import("./components/LessonsPage").then((m) => ({ default: m.LessonsPage })));
const PrivacyPage = lazy(() => import("./components/InfoPages").then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import("./components/InfoPages").then((m) => ({ default: m.TermsPage })));
const AdminPage = lazy(() => import("./components/AdminPage").then((m) => ({ default: m.AdminPage })));
const NotFoundPage = lazy(() => import("./components/InfoPages").then((m) => ({ default: m.NotFoundPage })));
import { RecentShelf } from "./components/RecentShelf";
import { useRecent } from "./lib/useRecent";
import { IconGrid, IconList, IconSearch } from "./components/icons";
import { getReviews } from "./services/reviewService";
import { postedWithin, shelvesFrom, sortTopics, subjectOf } from "./lib/topics";
import { EXAM_DATES, examLabel, examOf } from "./lib/seasons";

// Routes: "" = intro, "#library" = all shelves, "#library/<subject>" = one shelf,
// "#lessons", "#about" / "#faq" (sections of the home page), "#privacy", "#terms",
// "#admin" (not linked). Anything else is a 404.
const VIEWS = ["library", "lessons", "about", "faq", "privacy", "terms", "admin"];

function readHash() {
  const onHome = ["/", "/index.html"].includes(window.location.pathname);
  const [view, shelf] = window.location.hash.replace(/^#\/?/, "").split("/");
  return {
    view: !onHome ? "notfound" : !view ? "intro" : VIEWS.includes(view) ? view : "notfound",
    shelf: shelf ? decodeURIComponent(shelf) : "All",
  };
}

function go(view, shelf = "All") {
  const hash =
    view === "intro" ? "" : view === "library" && shelf !== "All" ? `library/${encodeURIComponent(shelf)}` : view;
  // On an unknown path (a 404), go back to the site root first.
  if (!["/", "/index.html"].includes(window.location.pathname)) {
    window.location.assign(`/${hash ? `#${hash}` : ""}`);
    return;
  }
  if (window.location.hash.replace(/^#/, "") !== hash) {
    window.location.hash = hash;
    if (!hash) history.replaceState(null, "", window.location.pathname);
  }
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

/** A compact labelled dropdown for the library filters. */
function Select({ label, value, onChange, children }) {
  return (
    <label>
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 pl-3.5 pr-8 rounded-full text-[14px] outline-none cursor-pointer"
        style={{ backgroundColor: "var(--surface)", border: "1px solid var(--line)", color: "var(--ink)" }}
      >
        {children}
      </select>
    </label>
  );
}

export default function App() {
  const [route, setRoute] = useState(readHash);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addedVideos, setAddedVideos] = useState([]);
  const [channelVideos, setChannelVideos] = useState([]);
  const [videosLoading, setVideosLoading] = useState(true);
  const [playing, setPlaying] = useState(null);
  const [search, setSearch] = useState("");
  const [week, setWeek] = useState("All");
  const [exam, setExam] = useState("All");
  const [posted, setPosted] = useState(0); // days; 0 = any time
  const [order, setOrder] = useState("newest");
  const [groupBy, setGroupBy] = useState("exam");
  const [view, setView] = useState(() => localStorage.getItem("bb-view") || "grid");
  const [selected, setSelected] = useState(null);
  const searchRef = useRef(null);
  const { recent, remember, clear: clearRecent } = useRecent();

  useEffect(() => {
    // Cross-fade between pages where the browser supports view transitions.
    const onHash = () => {
      const update = () => flushSync(() => setRoute(readHash()));
      if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        document.startViewTransition(update);
      } else update();
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route.view]);

  // Press "/" to jump to search
  useEffect(() => {
    const onKey = (e) => {
      const typing = /input|textarea|select/i.test(document.activeElement?.tagName);
      if (e.key === "/" && !typing && route.view === "library") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [route.view]);

  useEffect(() => {
    getReviews()
      .then(setReviews)
      .catch(console.error)
      .finally(() => setLoading(false));
    // Lessons come from two places: the BrainBox YouTube channel feed and videos added by hand.
    Promise.allSettled([
      getChannelVideos().then(setChannelVideos),
      // Videos the admin adds in Supabase (optional: skipped if the table doesn't exist).
      getVideos().then(setAddedVideos),
    ]).finally(() => setVideosLoading(false));
  }, []);

  // After an admin posts or deletes, reload what visitors see.
  function refresh() {
    getReviews().then(setReviews).catch(console.error);
    getVideos().then(setAddedVideos).catch(console.error);
  }

  const openTopic = useCallback(
    (item) => {
      setSelected(item);
      remember(item);
    },
    [remember],
  );
  const closeTopic = useCallback(() => setSelected(null), []);
  const closeVideo = useCallback(() => setPlaying(null), []);
  const pickShelf = useCallback((name) => go("library", name), []);

  const shelves = useMemo(() => shelvesFrom(reviews), [reviews]);
  const videos = useMemo(() => mergeVideos(addedVideos, channelVideos), [addedVideos, channelVideos]);
  const shelf = route.shelf;

  const weekOptions = useMemo(
    () => [...new Set(reviews.map((r) => r.week).filter(Boolean))].sort((a, b) => Number(a) - Number(b)),
    [reviews],
  );

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    const list = reviews.filter((r) => {
      const hay = [subjectOf(r), r.topic, r.day_name, r.week && `week ${r.week}`]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return (
        (!s || hay.includes(s)) &&
        (shelf === "All" || subjectOf(r) === shelf) &&
        (week === "All" || String(r.week) === week) &&
        (exam === "All" || String(examOf(r)) === exam) &&
        postedWithin(r, posted)
      );
    });
    return sortTopics(list, order);
  }, [reviews, search, shelf, week, exam, posted, order]);

  const filtering = !!search || week !== "All" || exam !== "All" || posted !== 0;
  const latest = useMemo(() => sortTopics(reviews, "newest").slice(0, 3), [reviews]);

  function chooseView(v) {
    setView(v);
    localStorage.setItem("bb-view", v);
  }

  function clearFilters() {
    setSearch("");
    setWeek("All");
    setExam("All");
    setPosted(0);
  }

  if (["intro", "about", "faq"].includes(route.view)) {
    return (
      <>
        <Toaster position="top-right" />
        <Intro
          reviews={reviews}
          loading={loading}
          onStart={() => go("library")}
          onOpenShelf={pickShelf}
          videos={videos}
          onPlay={setPlaying}
          onSeeLessons={() => go("lessons")}
          focus={route.view === "intro" ? null : route.view}
        />
        <VideoPlayer video={playing} onClose={closeVideo} list={videos} onChange={setPlaying} />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Toaster position="top-right" />

      {/* Top bar */}
      <header className="border-b" style={{ borderColor: "var(--line)", backgroundColor: "var(--surface)" }}>
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center gap-4">
          <button onClick={() => go("intro")} className="flex items-center gap-2.5 shrink-0" aria-label="Boxset home">
            <span className="sm:hidden">
              <Logo size={34} />
            </span>
            <span className="hidden sm:inline-flex">
              <Brand height={32} on="var(--surface)" />
            </span>
          </button>

          <nav className="flex items-center gap-1 sm:ml-6" aria-label="Sections">
            {[
              ["lessons", "Classes"],
              ["library", "Topics"],
              ["about", "About"],
            ].map(([key, label]) => {
              const on = route.view === key;
              return (
                <button
                  key={key}
                  onClick={() => go(key)}
                  aria-current={on ? "page" : undefined}
                  className="h-9 px-3.5 rounded-full text-[15px] transition-colors"
                  style={on ? { backgroundColor: "var(--tint)", color: "var(--ink)", fontWeight: 700 } : { color: "var(--muted)" }}
                >
                  {label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <Suspense fallback={<main className="flex-1" />}>
      {route.view === "privacy" ? (
        <PrivacyPage />
      ) : route.view === "terms" ? (
        <TermsPage />
      ) : route.view === "admin" ? (
        <AdminPage reviews={reviews} videos={addedVideos} onChanged={refresh} />
      ) : route.view === "notfound" ? (
        <NotFoundPage onHome={() => window.location.assign("/#library")} />
      ) : route.view === "lessons" ? (
        <LessonsPage
          videos={videos}
          loading={videosLoading}
          onPlay={setPlaying}
        />
      ) : (
        <div className="w-full flex-1 max-w-6xl mx-auto px-5 py-8 grid gap-8 grid-cols-[minmax(0,1fr)] lg:grid-cols-[230px_minmax(0,1fr)]">
          <aside className="min-w-0 lg:sticky lg:top-6 lg:self-start space-y-8">
            <ShelfNav shelves={shelves} total={reviews.length} active={shelf} onPick={pickShelf} />
            <div className="hidden lg:block">
              <Mascot compact />
            </div>
          </aside>

          <main className="min-w-0">
            <RecentShelf recent={recent} reviews={reviews} onOpen={openTopic} onClear={clearRecent} />

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="font-book text-3xl font-bold" style={{ color: "var(--ink)" }}>
                  {shelf === "All" ? "All subjects" : shelf}
                </h1>
                <p className="mt-1 text-[16px]" style={{ color: "var(--muted)" }}>
                  {loading
                    ? "Opening the catalog…"
                    : `${filtered.length} ${filtered.length === 1 ? "topic" : "topics"}${
                        filtering ? " match your filters" : " on this shelf"
                      }`}
                </p>
              </div>
            </div>

            {/* Search */}
            <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
              <label className="relative flex-1">
                <span className="sr-only">Search topics</span>
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--muted)" }}>
                  <IconSearch size={17} />
                </span>
                <input
                  ref={searchRef}
                  type="search"
                  placeholder="Search topics, subjects or days   ( / )"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full h-11 pl-10 pr-3 rounded-full text-[15px] outline-none"
                  style={{ backgroundColor: "var(--surface)", border: "1px solid var(--line)" }}
                />
              </label>
            </div>

            {/* Filters, sort, grouping and view */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Select label="Exam" value={exam} onChange={setExam}>
                <option value="All">Every exam</option>
                {[...EXAM_DATES].reverse().map((d) => (
                  <option key={d} value={d}>
                    {examLabel(d)} exam
                  </option>
                ))}
              </Select>
              <Select label="Week" value={week} onChange={setWeek}>
                <option value="All">Every week</option>
                {weekOptions.map((w) => (
                  <option key={w} value={String(w)}>
                    Week {w}
                  </option>
                ))}
              </Select>
              <Select label="Posted" value={String(posted)} onChange={(v) => setPosted(Number(v))}>
                <option value="0">Posted any time</option>
                <option value="7">Past 7 days</option>
                <option value="30">Past 30 days</option>
                <option value="90">Past 3 months</option>
              </Select>
              <Select label="Sort" value={order} onChange={setOrder}>
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="schedule">By week and day</option>
              </Select>
              <Select label="Group" value={groupBy} onChange={setGroupBy}>
                <option value="exam">Group by exam</option>
                <option value="month">Group by month posted</option>
                <option value="week">Group by week</option>
                <option value="none">No groups</option>
              </Select>
              {filtering && (
                <button onClick={clearFilters} className="h-10 px-3 text-[14px] font-bold underline underline-offset-2" style={{ color: "var(--accent)" }}>
                  Clear filters
                </button>
              )}
              <div className="ml-auto flex rounded-full p-1" style={{ border: "1px solid var(--line)", backgroundColor: "var(--surface)" }} role="group" aria-label="View">
                {[
                  ["grid", "Grid", IconGrid],
                  ["list", "List", IconList],
                ].map(([key, label, Icon]) => (
                  <button
                    key={key}
                    onClick={() => chooseView(key)}
                    aria-pressed={view === key}
                    className="h-8 px-3 rounded-full flex items-center gap-1.5 text-[14px]"
                    style={view === key ? { backgroundColor: "var(--accent)", color: "var(--accent-ink)", fontWeight: 700 } : { color: "var(--ink-soft)" }}
                  >
                    <Icon size={16} /> {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              {!loading && shelf === "All" && !filtering && reviews.length > 3 && (
                <LatestPosts items={latest} view={view} onOpen={openTopic} />
              )}
              <ReviewList
                key={`${shelf}|${search}|${week}|${exam}|${posted}|${order}|${groupBy}|${view}`}
                reviews={filtered}
                onOpen={openTopic}
                showSubject={shelf === "All"}
                groupBy={groupBy}
                view={view}
                emptyHint={filtering ? "Nothing matches. Try another word or clear the filters." : undefined}
              />
            </div>
          </main>
        </div>
      )}
      </Suspense>

      <TopicDetail item={selected} onClose={closeTopic} onOpenShelf={pickShelf} list={filtered} onChange={openTopic} />
      <VideoPlayer video={playing} onClose={closeVideo} list={videos} onChange={setPlaying} />
      <Footer />
    </div>
  );
}
