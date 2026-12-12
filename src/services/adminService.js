// Admin sign-in and posting. The database only accepts these writes from accounts
// listed in public.admins (see supabase/admin.sql), so hiding the page isn't the lock.
import { supabase } from "../supabase";

export async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function signOut() {
  await supabase.auth.signOut();
}

export async function currentUser() {
  const { data } = await supabase.auth.getSession();
  return data.session?.user ?? null;
}

export function onAuthChange(callback) {
  const { data } = supabase.auth.onAuthStateChange((_event, session) => callback(session?.user ?? null));
  return () => data.subscription.unsubscribe();
}

/** True when the signed-in account is in the admins list. */
export async function isAdmin() {
  const { data, error } = await supabase.rpc("is_admin");
  if (error) return false;
  return data === true;
}

export async function postTopic(topic) {
  const { error } = await supabase.from("reviews").insert([topic]);
  if (error) throw error;
}

export async function deleteTopic(id) {
  const { error } = await supabase.from("reviews").delete().eq("id", id);
  if (error) throw error;
}

export async function postVideo(video) {
  const { error } = await supabase.from("videos").insert([video]);
  if (error) throw error;
}

export async function deleteVideo(id) {
  const { error } = await supabase.from("videos").delete().eq("id", id);
  if (error) throw error;
}

/** A message an admin can act on, from a Supabase error. */
export function explain(err) {
  const msg = err?.message || "";
  if (/invalid login credentials/i.test(msg)) return "Wrong email or password.";
  if (/email not confirmed/i.test(msg)) return "This account's email isn't confirmed yet. Confirm it in Supabase.";
  if (err?.code === "23505") return "That one is already posted.";
  if (err?.code === "42501" || /row-level security|permission denied/i.test(msg))
    return "This account isn't allowed to post. Add it to the admins list with supabase/admin.sql.";
  if (err?.code === "42P01" || /schema cache|does not exist/i.test(msg))
    return "That table isn't set up yet. Run the SQL files in the supabase folder first.";
  return "Something went wrong. Check your connection and try again.";
}
