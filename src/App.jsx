import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Toaster } from "react-hot-toast";
import { ReviewForm } from "./components/ReviewForm";
import { ReviewList } from "./components/ReviewList";
import { Intro } from "./components/Intro";
import { ShelfNav } from "./components/ShelfNav";
import { TopicDetail } from "./components/TopicDetail";
import { Mascot } from "./components/Mascot";
import { Footer } from "./components/Footer";
import { VideoPlayer } from "./components/VideoPlayer";
import { AddVideoForm } from "./components/AddVideoForm";
import { getVideos, createVideo, getChannelVideos, mergeVideos } from "./services/videoService";

// Pages people open less often load on demand, so the main page downloads less.
const WorksheetForm = lazy(() => import("./components/WorksheetForm").then((m) => ({ default: m.WorksheetForm })));
const WorksheetList = lazy(() => import("./components/WorksheetList").then((m) => ({ default: m.WorksheetList })));
const LessonsPage = lazy(() => import("./components/LessonsPage").then((m) => ({ default: m.LessonsPage })));
const PrivacyPage = lazy(() => import("./components/InfoPages").then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import("./components/InfoPages").then((m) => ({ default: m.TermsPage })));
const NotFoundPage = lazy(() => import("./components/InfoPages").then((m) => ({ default: m.NotFoundPage })));
import { RecentShelf } from "./components/RecentShelf";
import { useRecent } from "./lib/useRecent";
import { IconPlus, IconSearch, IconShelf } from "./components/icons";
import { getReviews, createReview } from "./services/reviewService";
import { shelvesFrom, subjectOf } from "./lib/topics";

// Routes: "" = intro, "#library" = all shelves, "#library/<subject>" = one shelf,
// "#lessons", "#worksheets", "#privacy", "#terms". Anything else is a 404.
const VIEWS = ["library", "worksheets", "lessons", "privacy", "terms"];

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
  const [worksheets, setWorksheets] = useState([]);
  const [addedVideos, setAddedVideos] = useState([]);
  const [channelVideos, setChannelVideos] = useState([]);
  const [videosLoading, setVideosLoading] = useState(true);
  const [videosMissing, setVideosMissing] = useState(false);
  const [playing, setPlaying] = useState(null);
  const [openVideoForm, setOpenVideoForm] = useState(false);
  const [openReviewForm, setOpenReviewForm] = useState(false);
  const [openWorksheetForm, setOpenWorksheetForm] = useState(false);
  const [search, setSearch] = useState("");
  const [week, setWeek] = useState("All");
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

  async function loadReviews() {
    try {
      setReviews(await getReviews());
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getReviews()
      .then(setReviews)
      .catch(console.error)
      .finally(() => setLoading(false));
    // Lessons come from two places: the BrainBox channel feed and videos added by hand.
    Promise.allSettled([
      getChannelVideos().then(setChannelVideos),
      getVideos()
        .then(setAddedVideos)
        .catch((e) => setVideosMissing(/schema cache|does not exist/i.test(e?.message || ""))),
    ]).finally(() => setVideosLoading(false));
  }, []);

  async function handleAddVideo(video) {
    const saved = await createVideo(video);
    setAddedVideos((prev) => [saved, ...prev]);
    setVideosMissing(false);
  }

  async function handleAddReview(data) {
    await createReview(data);
    await loadReviews();
    setOpenReviewForm(false);
  }

  function handleAddWorksheet(data) {
    setWorksheets((prev) => [...prev, { id: Date.now(), createdAt: new Date().toISOString(), ...data }]);
    setOpenWorksheetForm(false);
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
    return reviews.filter((r) => {
      const hay = [subjectOf(r), r.topic, r.day_name, r.week && `week ${r.week}`]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return (
        (!s || hay.includes(s)) &&
        (shelf === "All" || subjectOf(r) === shelf) &&
        (week === "All" || String(r.week) === week)
      );
    });
  }, [reviews, search, shelf, week]);

  if (route.view === "intro") {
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
        />
        <VideoPlayer video={playing} onClose={closeVideo} />
      </>
    );
  }

  const isWorksheets = route.view === "worksheets";

  return (
    <div className="min-h-screen flex flex-col">
      <Toaster position="top-right" />

      {/* Top bar */}
      <header className="border-b" style={{ borderColor: "var(--line)", backgroundColor: "var(--surface)" }}>
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center gap-4">
          <button onClick={() => go("intro")} className="flex items-center gap-2.5 shrink-0" aria-label="Back to the introduction">
            <span style={{ color: "var(--accent)" }}>
              <IconShelf size={22} />
            </span>
            <span className="font-book text-lg font-bold hidden sm:inline" style={{ color: "var(--ink)" }}>
              BrainBox Reviewer
            </span>
          </button>

          <nav className="flex items-center gap-1 sm:ml-6" aria-label="Sections">
            {[
              ["library", "Library"],
              ["lessons", "Lessons"],
              ["worksheets", "Worksheets"],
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
      ) : route.view === "notfound" ? (
        <NotFoundPage onHome={() => window.location.assign("/#library")} />
      ) : route.view === "lessons" ? (
        <LessonsPage
          videos={videos}
          loading={videosLoading}
          missingTable={videosMissing}
          onPlay={setPlaying}
          onAdd={() => setOpenVideoForm(true)}
        />
      ) : isWorksheets ? (
        <main className="w-full flex-1 max-w-3xl mx-auto px-5 py-8">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h1 className="font-book text-3xl font-bold" style={{ color: "var(--ink)" }}>
                Worksheets
              </h1>
              <p className="mt-1 text-[16px]" style={{ color: "var(--muted)" }}>
                Quizzes, drills and practice tests you've set aside. They stay on this device until you reload.
              </p>
            </div>
            <button
              onClick={() => setOpenWorksheetForm(true)}
              className="shrink-0 h-10 px-4 rounded-full flex items-center gap-1.5 text-[15px] font-bold"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)" }}
            >
              <IconPlus size={16} /> New worksheet
            </button>
          </div>
          <WorksheetForm open={openWorksheetForm} onClose={() => setOpenWorksheetForm(false)} onAdd={handleAddWorksheet} />
          <WorksheetList worksheets={worksheets} onDelete={(id) => setWorksheets((p) => p.filter((w) => w.id !== id))} />
        </main>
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
                        search || week !== "All" ? " match your filters" : " on this shelf"
                      }`}
                </p>
              </div>
              <button
                onClick={() => setOpenReviewForm(true)}
                className="h-10 px-4 rounded-full flex items-center gap-1.5 text-[15px] font-bold"
                style={{ backgroundColor: "var(--accent)", color: "var(--accent-ink)" }}
              >
                <IconPlus size={16} /> Add topic
              </button>
            </div>

            {/* Search + week */}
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
              <label className="sm:w-44">
                <span className="sr-only">Filter by week</span>
                <select
                  value={week}
                  onChange={(e) => setWeek(e.target.value)}
                  className="w-full h-11 px-4 rounded-full text-[15px] outline-none cursor-pointer"
                  style={{ backgroundColor: "var(--surface)", border: "1px solid var(--line)" }}
                >
                  <option value="All">Every week</option>
                  {weekOptions.map((w) => (
                    <option key={w} value={String(w)}>
                      Week {w}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mt-6">
              <ReviewList
                key={`${shelf}|${search}|${week}`}
                reviews={filtered}
                onOpen={openTopic}
                onAdd={() => setOpenReviewForm(true)}
                showSubject={shelf === "All"}
                emptyHint={search || week !== "All" ? "Nothing matches. Try another word or clear the week filter." : undefined}
              />
            </div>
          </main>
        </div>
      )}
      </Suspense>

      <ReviewForm open={openReviewForm} onClose={() => setOpenReviewForm(false)} onAdd={handleAddReview} />
      <TopicDetail item={selected} onClose={closeTopic} onOpenShelf={pickShelf} />
      <VideoPlayer video={playing} onClose={closeVideo} />
      <AddVideoForm open={openVideoForm} onClose={() => setOpenVideoForm(false)} onAdd={handleAddVideo} />
      <Footer />
    </div>
  );
}
