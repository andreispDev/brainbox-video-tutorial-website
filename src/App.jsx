import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Toaster } from "react-hot-toast";
import { LatestPosts, ReviewList } from "./components/ReviewList";
import { Intro } from "./components/Intro";
import { TopicDetail } from "./components/TopicDetail";
import { Footer } from "./components/Footer";
import { VideoPlayer } from "./components/VideoPlayer";
import { Container, PageHeader, SiteHeader } from "./components/ui";
import { SubjectIcon } from "./components/SubjectIcon";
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
        const t = document.startViewTransition(update);
        // A newer navigation can cut this one short; that's expected, not an error.
        t.ready.catch(() => {});
        t.finished.catch(() => {});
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

  const onHome = ["intro", "about", "faq"].includes(route.view);
  const active = onHome ? (route.view === "about" ? "about" : null) : route.view;

  return (
    <div className="min-h-dvh flex flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 btn btn-primary btn-sm">
        Skip to content
      </a>
      <Toaster position="top-right" />
      <SiteHeader active={active} onNav={(v) => go(v)} />

      <Suspense fallback={<main className="flex-1" />}>
        {onHome ? (
          <Intro
            reviews={reviews}
            onStart={() => go("library")}
            onOpenShelf={pickShelf}
            videos={videos}
            onPlay={setPlaying}
            onSeeLessons={() => go("lessons")}
            onSearch={(q) => {
              clearFilters();
              setSearch(q);
              go("library");
            }}
            focus={route.view === "intro" ? null : route.view}
          />
        ) : route.view === "privacy" ? (
          <PrivacyPage />
        ) : route.view === "terms" ? (
          <TermsPage />
        ) : route.view === "admin" ? (
          <AdminPage reviews={reviews} videos={addedVideos} onChanged={refresh} />
        ) : route.view === "notfound" ? (
          <NotFoundPage onHome={() => window.location.assign("/")} />
        ) : route.view === "lessons" ? (
          <LessonsPage videos={videos} loading={videosLoading} onPlay={setPlaying} />
        ) : (
          <main id="main" className="flex-1">
            <PageHeader
              title={shelf === "All" ? "Topics" : shelf}
              description={
                shelf === "All"
                  ? "Notes for every class: what it covered, when, and the video. Filter by subject, exam or week."
                  : `Every ${shelf} topic BrainBox has covered, with its class.`
              }
            >
              <search>
                <form onSubmit={(e) => e.preventDefault()} className="grid gap-3">
                  <div className="relative max-w-[640px]">
                    <label htmlFor="topic-search" className="sr-only">
                      Search topics
                    </label>
                    <span className="absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--muted)" }}>
                      <IconSearch size={18} />
                    </span>
                    <input
                      id="topic-search"
                      ref={searchRef}
                      name="q"
                      type="search"
                      enterKeyHint="search"
                      autoComplete="off"
                      placeholder="Search topics, subjects or days"
                      aria-describedby="search-hint"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="input ps-11"
                    />
                    <span id="search-hint" className="sr-only">
                      Press slash to jump here.
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Subject">
                    {[{ name: "All", items: reviews }, ...shelves].map((s) => (
                      <button
                        key={s.name}
                        type="button"
                        onClick={() => pickShelf(s.name)}
                        aria-pressed={shelf === s.name}
                        className="chip"
                      >
                        {s.name !== "All" && <SubjectIcon subject={s.name} size={16} />}
                        {s.name === "All" ? "All subjects" : s.name}
                        <span className="count">{s.items.length}</span>
                      </button>
                    ))}
                  </div>
                </form>
              </search>
            </PageHeader>

            <Container className="py-8">
              <RecentShelf recent={recent} reviews={reviews} onOpen={openTopic} onClear={clearRecent} />

              <div className="flex flex-wrap items-center gap-2 mb-8">
                <p className="text-[15px] me-auto" style={{ color: "var(--muted)" }} aria-live="polite">
                  {loading
                    ? "Loading topics…"
                    : `${filtered.length} ${filtered.length === 1 ? "topic" : "topics"}${filtering ? " match" : ""}`}
                </p>
                <label className="sr-only" htmlFor="f-exam">Exam</label>
                <select id="f-exam" className="select select-sm w-auto" value={exam} onChange={(e) => setExam(e.target.value)}>
                  <option value="All">Every exam</option>
                  {[...EXAM_DATES].reverse().map((d) => (
                    <option key={d} value={d}>
                      {examLabel(d)} exam
                    </option>
                  ))}
                </select>
                <label className="sr-only" htmlFor="f-week">Week</label>
                <select id="f-week" className="select select-sm w-auto" value={week} onChange={(e) => setWeek(e.target.value)}>
                  <option value="All">Every week</option>
                  {weekOptions.map((w) => (
                    <option key={w} value={String(w)}>
                      Week {w}
                    </option>
                  ))}
                </select>
                <label className="sr-only" htmlFor="f-posted">Posted</label>
                <select id="f-posted" className="select select-sm w-auto" value={String(posted)} onChange={(e) => setPosted(Number(e.target.value))}>
                  <option value="0">Posted any time</option>
                  <option value="7">Past 7 days</option>
                  <option value="30">Past 30 days</option>
                  <option value="90">Past 3 months</option>
                </select>
                <label className="sr-only" htmlFor="f-sort">Sort</label>
                <select id="f-sort" className="select select-sm w-auto" value={order} onChange={(e) => setOrder(e.target.value)}>
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                  <option value="schedule">By week and day</option>
                </select>
                <label className="sr-only" htmlFor="f-group">Group</label>
                <select id="f-group" className="select select-sm w-auto" value={groupBy} onChange={(e) => setGroupBy(e.target.value)}>
                  <option value="exam">Group by exam</option>
                  <option value="month">Group by month</option>
                  <option value="week">Group by week</option>
                  <option value="none">No groups</option>
                </select>
                {filtering && (
                  <button type="button" onClick={clearFilters} className="btn btn-ghost btn-sm">
                    Clear filters
                  </button>
                )}
                <div className="flex gap-1 p-1 rounded-xl" style={{ backgroundColor: "var(--tint)" }} role="group" aria-label="View">
                  {[
                    ["grid", "Grid", IconGrid],
                    ["list", "List", IconList],
                  ].map(([key, label, Icon]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => chooseView(key)}
                      aria-pressed={view === key}
                      className="h-8 px-3 rounded-lg flex items-center gap-1.5 text-[14px] font-medium"
                      style={view === key ? { backgroundColor: "var(--surface)", color: "var(--ink)", boxShadow: "var(--shadow-card)" } : { color: "var(--ink-soft)" }}
                    >
                      <Icon size={16} /> {label}
                    </button>
                  ))}
                </div>
              </div>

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
            </Container>
          </main>
        )}
      </Suspense>

      <TopicDetail item={selected} onClose={closeTopic} onOpenShelf={pickShelf} list={filtered} onChange={openTopic} />
      <VideoPlayer video={playing} onClose={closeVideo} list={videos} onChange={setPlaying} />
      <Footer />
    </div>
  );
}
