/*
 * Database connection for the TrionCode website.
 *
 * Paste your two Supabase values between the quotes and save.
 * (Supabase dashboard → Project Settings → API)
 *
 *   supabaseUrl      looks like  https://abcdefghijklmnop.supabase.co
 *   supabaseAnonKey  the "anon" / "publishable" key
 *
 * These two values are safe to publish — they are meant to be public.
 * NEVER paste the "service_role" / "secret" key here.
 */
window.__TC_CONFIG__ = {
  supabaseUrl: "https://iejfeuwvjnremplvvzns.supabase.co",
  supabaseAnonKey: "sb_publishable_sUcmayNq-X77Tus3ghqMhA_ba-w1r3p",

  /*
   * Bot protection for the customer sign-up form (optional).
   *
   * Paste the Cloudflare Turnstile SITE key here — it is public and meant to be
   * in the page. The matching SECRET key goes in your Supabase dashboard under
   * Authentication → Attack Protection, never in this file.
   *
   * Leave it empty and sign-up still works, just without the bot check.
   * docs/CUSTOMER-ACCOUNTS.md has the three-minute walkthrough.
   */
  turnstileSiteKey: "0x4AAAAAAFokeXngStO0ZWNX",
};
