import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

export const SUPABASE_URL = 'https://psronwpthcnljdcazvfk.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_MjT4hlTxV7jUjQuqBTjn7g_wsQPg7WS';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const formatRupiah = (angka) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(Number(angka) || 0);
};
