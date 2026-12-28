import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

export const SUPABASE_URL = 'https://urgzzttqqsfqjhiekshe.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_jbl81aPJOYQi0iYaL6v_pQ_BVsnfU5U';
export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

export function normalizePublicProduct(product) {
  return { ...product, id: product.slug || product.id };
}

export function resolveAssetUrl(value, root = './') {
  if (!value) return '';
  if (/^(https?:|data:|blob:)/i.test(value)) return value;
  const clean = String(value).replace(/^\/+/, '');
  return new URL(`${root.replace(/\/?$/, '/')}${clean}`, document.baseURI).href;
}
