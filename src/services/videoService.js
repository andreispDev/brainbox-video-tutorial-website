import { supabase } from "../supabase";

export async function getVideos() {
  const { data, error } = await supabase
    .from("videos")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function createVideo(video) {
  const { data, error } = await supabase.from("videos").insert([video]).select();
  if (error) throw error;
  return data[0];
}

/** Newest public videos and finished lives from the BrainBox YouTube channel (via /api/channel). */
export async function getChannelVideos() {
  const res = await fetch("/api/channel");
  if (!res.ok) throw new Error(`Channel feed failed (${res.status})`);
  const { videos } = await res.json();
  return videos;
}

/** Channel videos plus ones added by hand, newest first, without duplicates. */
export function mergeVideos(added = [], channel = []) {
  const seen = new Set();
  return [...added, ...channel]
    .filter((v) => !seen.has(v.youtube_id) && seen.add(v.youtube_id))
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}
