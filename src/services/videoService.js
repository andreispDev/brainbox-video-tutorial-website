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
