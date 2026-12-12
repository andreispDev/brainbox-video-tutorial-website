import { supabase } from "../supabase";

/** Review topics. Read-only: the admin adds them in Supabase. */
export async function getReviews() {
  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .order("id", { ascending: true });

  if (error) throw error;

  return data;
}
