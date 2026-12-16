/**
 * Portfolio Runtime Configuration
 *
 * Replace SUPABASE_URL and SUPABASE_ANON_KEY with your Supabase project values
 * from: Supabase Dashboard -> Project Settings -> API.
 *
 * Note: Only use the public "anon" key in client-side code. Never expose the
 * service_role key in frontend files.
 */
window.PORTFOLIO_CONFIG = {
  SUPABASE_URL: 'https://sbmhrouckugdztufsqhu.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_rwkKFKik7CLEYQoFLbKxpQ_Yy96mX9d',
  SUPABASE_TABLE: 'contact_messages',
  RESUME_URL: '' // Optional: e.g. 'assets/resume.pdf'
};
