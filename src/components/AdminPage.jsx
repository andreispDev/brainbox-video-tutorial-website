import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { CSE_SUBJECTS, subjectOf, topicHeadline, scheduleOf } from "../lib/topics";
import { lookupVideo, thumbnailOf, youtubeIdFrom } from "../lib/youtube";
import { safeUrl } from "../lib/guard";
import { EXAM_DATES, examLabel } from "../lib/seasons";
import {
  currentUser,
  deleteTopic,
  deleteVideo,
  explain,
  isAdmin,
  onAuthChange,
  postTopic,
  postVideo,
  signIn,
  signOut,
} from "../services/adminService";
import { Container, PageHeader } from "./ui";


function Label({ children, hint }) {
  return (
    <span className="field-label block mb-1.5">
      {children}
      {hint && (
        <span className="font-normal" style={{ color: "var(--muted)" }}>
          {" "}
          {hint}
        </span>
      )}
    </span>
  );
}

function Panel({ title, children }) {
  return (
    <section className="card p-5 sm:p-7">
      <h2 className="text-[1.25rem] font-extrabold mb-5" style={{ color: "var(--ink)" }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (!email.trim() || !password) return toast.error("Enter the admin email and password.");
    try {
      setBusy(true);
      await signIn(email.trim(), password);
    } catch (err) {
      toast.error(explain(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="max-w-md space-y-5">
      <label className="block">
        <Label>Email</Label>
        <input type="email" autoComplete="username" className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label className="block">
        <Label>Password</Label>
        <input type="password" autoComplete="current-password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      <button type="submit" disabled={busy} className="btn btn-primary">
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

function TopicForm({ onPosted }) {
  const empty = { category: "", topic: "", week: "", day_name: "", link: "" };
  const [form, setForm] = useState(empty);
  const [busy, setBusy] = useState(false);
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    if (!form.category) return toast.error("Pick a subject.");
    if (!form.topic.trim()) return toast.error("Write what to review.");
    if (form.topic.length > 2000) return toast.error("Keep the topic under 2,000 characters.");
    if (form.week && !/^\d{1,2}$/.test(form.week)) return toast.error("Week must be a number, like 3.");
    if (form.link && !safeUrl(form.link)) return toast.error("The link must start with https://");
    try {
      setBusy(true);
      await postTopic({
        category: form.category,
        topic: form.topic.trim(),
        week: form.week || null,
        day_name: form.day_name.trim() || null,
        link: safeUrl(form.link) || "",
      });
      toast.success("Topic posted");
      setForm(empty);
      onPosted();
    } catch (err) {
      toast.error(explain(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <label className="block">
        <Label>Subject</Label>
        <select className="select" value={form.category} onChange={set("category")}>
          <option value="">Choose a subject</option>
          {CSE_SUBJECTS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <Label hint="(one item per line)">What to review</Label>
        <textarea rows={4} maxLength={2000} className="input" value={form.topic} onChange={set("topic")} placeholder={"Subject-verb agreement\nCommonly confused words"} />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <Label>Week</Label>
          <input inputMode="numeric" maxLength={2} className="input" value={form.week} onChange={set("week")} placeholder="1" />
        </label>
        <label className="block">
          <Label>Day</Label>
          <input maxLength={20} className="input" value={form.day_name} onChange={set("day_name")} placeholder="Monday" />
        </label>
      </div>
      <label className="block">
        <Label hint="(optional)">Study link</Label>
        <input type="url" className="input" value={form.link} onChange={set("link")} placeholder="https://…" />
      </label>
      <button type="submit" disabled={busy} className="btn btn-primary">
        {busy ? "Posting…" : "Post topic"}
      </button>
    </form>
  );
}

function VideoForm({ onPosted }) {
  const [link, setLink] = useState("");
  const [title, setTitle] = useState("");
  const [channel, setChannel] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [exam, setExam] = useState("");
  const [missing, setMissing] = useState(false);
  const [busy, setBusy] = useState(false);
  const id = youtubeIdFrom(link);

  // Fill in the title once a valid link is pasted.
  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    lookupVideo(id).then((info) => {
      if (cancelled) return;
      setMissing(!info);
      if (info) {
        setTitle((t) => t || info.title);
        setChannel(info.channel || "");
      }
    });
    return () => {
      cancelled = true;
    };
  }, [id]);

  async function submit(e) {
    e.preventDefault();
    if (!id) return toast.error("Paste a YouTube link, like youtu.be/…");
    if (!title.trim()) return toast.error("Add a title.");
    try {
      setBusy(true);
      await postVideo({
        youtube_id: id,
        title: title.trim().slice(0, 200),
        channel: channel || null,
        subject: subject || null,
        description: description.trim() || null,
        ...(exam ? { exam_date: exam } : {}),
      });
      toast.success("Video posted");
      setLink("");
      setTitle("");
      setChannel("");
      setSubject("");
      setDescription("");
      setExam("");
      setMissing(false);
      onPosted();
    } catch (err) {
      toast.error(explain(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <label className="block">
        <Label>YouTube link</Label>
        <input className="input" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://youtu.be/…" />
      </label>
      {id && (
        <div className="flex gap-3 items-center">
          <img src={thumbnailOf(id, "mqdefault")} alt={title ? `Thumbnail for ${title}` : "Thumbnail of the pasted video"} width="128" height="72" className="rounded-lg" />
          <p className="text-[14px]" style={{ color: "var(--muted)" }}>
            {missing ? "This video is private or deleted. Set it to Public or Unlisted on YouTube first." : "Video found."}
          </p>
        </div>
      )}
      <label className="block">
        <Label>Title</Label>
        <input maxLength={200} className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label className="block">
        <Label hint="(optional)">Subject</Label>
        <select className="select" value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="">Any subject</option>
          {CSE_SUBJECTS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <Label hint="(groups it on the Classes page)">Exam</Label>
        <select className="select" value={exam} onChange={(e) => setExam(e.target.value)}>
          <option value="">Next exam after today</option>
          {[...EXAM_DATES].reverse().map((d) => (
            <option key={d} value={d}>
              {examLabel(d)}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <Label hint="(optional)">Description</Label>
        <textarea rows={3} maxLength={4000} className="input" value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>
      <button type="submit" disabled={busy} className="btn btn-primary">
        {busy ? "Posting…" : "Post video"}
      </button>
    </form>
  );
}

function PostedList({ rows, empty, label, onDelete }) {
  if (!rows.length)
    return (
      <p className="text-[15px]" style={{ color: "var(--muted)" }}>
        {empty}
      </p>
    );
  return (
    <ul className="divide-y" style={{ borderColor: "var(--line)" }}>
      {rows.map((r) => (
        <li key={r.id} className="py-3 flex items-start justify-between gap-4" style={{ borderColor: "var(--line)" }}>
          <div className="min-w-0">
            <p className="font-bold text-[15px] truncate" style={{ color: "var(--ink)" }}>
              {label(r).title}
            </p>
            <p className="text-[14px]" style={{ color: "var(--muted)" }}>
              {label(r).meta}
            </p>
          </div>
          <button type="button" onClick={() => onDelete(r)} className="btn btn-secondary btn-sm shrink-0">
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

/** #admin: sign-in for the admin account, then posting topics and videos by hand. */
export function AdminPage({ reviews, videos, onChanged }) {
  const [user, setUser] = useState(undefined); // undefined = checking
  const [admin, setAdmin] = useState(false);

  useEffect(() => {
    currentUser().then(setUser);
    return onAuthChange(setUser);
  }, []);

  useEffect(() => {
    if (user) isAdmin().then(setAdmin);
  }, [user]);

  async function remove(kind, row) {
    const name = kind === "topic" ? topicHeadline(row) : row.title;
    if (!window.confirm(`Delete "${name}"? This can't be undone.`)) return;
    try {
      await (kind === "topic" ? deleteTopic(row.id) : deleteVideo(row.id));
      toast.success(kind === "topic" ? "Topic deleted" : "Video deleted");
      onChanged();
    } catch (err) {
      toast.error(explain(err));
    }
  }

  return (
    <main id="main" className="flex-1">
      <PageHeader
        title="Admin"
        description={
          user && admin
            ? "Post topics and videos by hand. Streams from the BrainBox YouTube channel still appear on their own."
            : "Sign in with the admin account to post topics and videos."
        }
      >
        {user && (
          <div className="flex items-center gap-3 text-[14px]" style={{ color: "var(--muted)" }}>
            <span className="hidden sm:inline">{user.email}</span>
            <button type="button" onClick={signOut} className="btn btn-secondary btn-sm">
              Sign out
            </button>
          </div>
        )}
      </PageHeader>
      <Container className="py-10">

      {user === undefined ? (
        <p style={{ color: "var(--muted)" }}>Checking your sign-in…</p>
      ) : !user ? (
        <Panel title="Admin sign-in">
          <SignIn />
        </Panel>
      ) : !admin ? (
        <Panel title="This account can't post">
          <p className="text-[15px]" style={{ color: "var(--ink-soft)" }}>
            You're signed in, but this account isn't on the admins list. Sign out and use the admin account.
          </p>
        </Panel>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <Panel title="Post a topic">
            <TopicForm onPosted={onChanged} />
          </Panel>
          <Panel title="Post a video">
            <VideoForm onPosted={onChanged} />
          </Panel>
          <Panel title={`Topics (${reviews.length})`}>
            <PostedList
              rows={[...reviews].reverse()}
              empty="No topics yet."
              label={(r) => ({ title: topicHeadline(r), meta: [subjectOf(r), scheduleOf(r)].filter(Boolean).join(", ") })}
              onDelete={(r) => remove("topic", r)}
            />
          </Panel>
          <Panel title={`Videos posted by hand (${videos.length})`}>
            <PostedList
              rows={videos}
              empty="None yet. Channel streams don't need posting."
              label={(v) => ({
                title: v.title,
                meta: [v.subject || "Any subject", v.exam_date && `${examLabel(v.exam_date)} exam`].filter(Boolean).join(", "),
              })}
              onDelete={(v) => remove("video", v)}
            />
          </Panel>
        </div>
      )}
      </Container>
    </main>
  );
}
