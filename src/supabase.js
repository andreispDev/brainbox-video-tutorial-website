import { createClient } from "@supabase/supabase-js";

// Public project settings. Override them with VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY in a .env file.
// The anon key is safe to ship: row level security rules in Supabase decide what it can do.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://zcugrqeyvzonnwgzzdml.supabase.co";
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpjdWdycWV5dnpvbm53Z3p6ZG1sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIzMDE1MDEsImV4cCI6MjA5Nzg3NzUwMX0.VU0b5PCg6JlVYaejtPlPYoQ4EVAj6edO64hBwgMRvH8";

if (!supabaseUrl) {
  throw new Error("VITE_SUPABASE_URL is missing");
}

if (!supabaseAnonKey) {
  throw new Error("VITE_SUPABASE_ANON_KEY is missing");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
