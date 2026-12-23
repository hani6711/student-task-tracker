const { createClient } = require('@supabase/supabase-js');

const { SUPABASE_URL, SUPABASE_KEY } = process.env;

if (!SUPABASE_URL || !SUPABASE_KEY) {
  throw new Error('SUPABASE_URL and SUPABASE_KEY must be set in the .env file');
}

module.exports = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: false },
});
