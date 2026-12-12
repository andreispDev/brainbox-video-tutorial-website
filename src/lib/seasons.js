// Exam seasons. Each lesson belongs to the first Civil Service Exam (CSE-PPT) on or
// after the day it was streamed, so the classes for one exam stay together.
// Add the next date here when the CSC announces it (csc.gov.ph).
export const EXAM_DATES = ["2026-03-08", "2026-08-09", "2027-03-14"];

const DAY = 86_400_000;
const at = (iso) => new Date(`${iso}T00:00:00+08:00`).getTime(); // Philippine time

export const examLabel = (iso) =>
  new Date(`${iso}T00:00:00+08:00`).toLocaleDateString("en-PH", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "Asia/Manila",
  });

/** The exam date (YYYY-MM-DD) a video is for, or null if it's after every known exam. */
export function examOf(video) {
  if (video?.exam_date) return video.exam_date; // set by the admin
  const when = new Date(video?.created_at).getTime();
  if (Number.isNaN(when)) return null;
  // A class streamed on exam day counts for that exam.
  return EXAM_DATES.find((d) => at(d) + DAY > when) ?? null;
}

/** Group videos into seasons, newest exam first: [{ exam, label, status, videos }]. */
export function seasonsFrom(videos = [], now = Date.now()) {
  const map = new Map();
  for (const v of videos) {
    const exam = examOf(v);
    if (!map.has(exam)) map.set(exam, []);
    map.get(exam).push(v);
  }
  return [...map.entries()]
    .sort(([a], [b]) => (a === null ? -1 : b === null ? 1 : b.localeCompare(a)))
    .map(([exam, list]) => ({
      exam,
      label: exam ? `${examLabel(exam)} exam` : "Next exam",
      status: !exam ? "Date to be announced" : at(exam) + DAY > now ? "Upcoming" : "Done",
      videos: list,
    }));
}
