import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
if(!supabaseUrl || !supabaseKey) console.error('Missing env variables in supaabse initialisation');
const supabase = createClient(
    supabaseUrl,
    supabaseKey
)

export default supabase;