import { handle, json } from '../../server/http.js';
import { requireAdmin } from '../../server/auth.js';
import { usingSupabase } from '../../server/store.js';

export const GET = handle(async (request) => {
  await requireAdmin(request);
  return json({ ok: true, storage: usingSupabase ? 'supabase' : 'memori' });
});
