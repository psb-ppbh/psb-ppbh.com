import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.PUBLIC_SUPABASE_URL || 'https://wlqiunltekkcviambnux.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env.PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndscWl1bmx0ZWtrY3ZpYW1ibnV4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MDY3MDA0MDAsImV4cCI6MjAyMjI3NjQwMH0';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
