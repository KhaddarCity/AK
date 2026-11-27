// ─────────────────────────────────────────────────────────────
// Supabase connection for the AK store (its OWN Supabase project,
// separate from KhaddarCity).
// URL and publishable (anon public) key of the AK project
// (Supabase → Project Settings → API). Both are safe to keep in the
// code: the database rules in supabase/setup.sql decide who can
// change what. Never use the KhaddarCity keys here.
// To test without a database, set both to '' (then everything saves
// in this browser only).
// ─────────────────────────────────────────────────────────────
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://lhxwhystbhbqzzypyejz.supabase.co'
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_TtABH7yfa7PmkXXoD-E67g_bw_Zlhpc'
