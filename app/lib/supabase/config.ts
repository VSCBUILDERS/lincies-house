function cleanEnv(value?: string) {
  const trimmed = (value ?? "").trim();
  return trimmed === '""' || trimmed === "''" ? "" : trimmed;
}

export const supabaseUrl = cleanEnv(process.env.NEXT_PUBLIC_SUPABASE_URL);
export const supabaseAnonKey = cleanEnv(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export function getSiteUrl() {
  const explicitUrl = cleanEnv(process.env.NEXT_PUBLIC_SITE_URL);
  if (explicitUrl) return explicitUrl.replace(/\/$/, "");
  return "https://www.lincieshouse.com";
}
