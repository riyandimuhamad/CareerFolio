// Catat kunjungan halaman katalog/preview untuk funnel. Tanpa cookie, tanpa data pribadi.
import { handle, checkOrigin, readJson, rateLimit, clientIp } from '../server/http.js';
import { insertEvent } from '../server/store.js';
import { templateById } from '../src/data/templates/index.js';

const TYPES = new Set(['landing', 'catalog', 'preview', 'order_form']);
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse/i;

export const POST = handle(async (request) => {
  const empty = new Response(null, { status: 204 });
  if (request.headers.get('dnt') === '1' || request.headers.get('sec-gpc') === '1') return empty;
  if (BOT.test(request.headers.get('user-agent') || '')) return empty;
  checkOrigin(request);
  try {
    rateLimit(`track:${clientIp(request)}`, 120, 10 * 60 * 1000);
  } catch {
    return empty;
  }
  const body = await readJson(request, 2048);
  if (!TYPES.has(body.type)) return empty;
  const templateId = body.templateId && templateById(String(body.templateId)) ? String(body.templateId) : null;
  await insertEvent({ type: body.type, template_id: templateId });
  return empty;
});
