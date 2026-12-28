// 1. Replace these two values with your Supabase project details.
// Supabase Dashboard > Project Settings > API > Project URL and anon/public key.
// Never put your service_role key in a frontend file.
const SUPABASE_URL = "https://zpitjsnmctdiunafimlr.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_UFjSBUZLY-vjPHB7dbuaPg_isjSE2tG";
const supabaseReady = SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("PASTE_") && !SUPABASE_ANON_KEY.includes("PASTE_");
const supabaseClient = supabaseReady ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
