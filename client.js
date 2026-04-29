import { createClient } from '@supabase/supabase-js'

// 🔧 Replace these with your actual Supabase project credentials
// Go to: https://supabase.com → Your Project → Settings → API
const SUPABASE_URL = "https://yeklpwxrxzdsihoytgou.supabase.co"
const SUPABASE_ANON_KEY = "sb_publishable_CL_Q5IBUFbAFeB6J4Ebufg_A_aKU8AU"

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
