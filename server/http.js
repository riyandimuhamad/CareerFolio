// Utilitas kecil untuk fungsi API (Vercel Functions, Web signature).

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });

/** Tolak permintaan tulis dari situs lain. Permintaan tanpa Origin (curl, server) diizinkan. */
export function checkOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return;
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  let originHost;
  try {
    originHost = new URL(origin).host;
  } catch {
    throw new HttpError(403, 'Origin tidak valid.');
  }
  if (originHost !== host) throw new HttpError(403, 'Permintaan dari domain lain ditolak.');
}

export async function readJson(request, maxBytes = 64 * 1024) {
  const text = await request.text();
  if (text.length > maxBytes) throw new HttpError(413, 'Data terlalu besar.');
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    throw new HttpError(400, 'Format data tidak valid.');
  }
}

export const clientIp = (request) =>
  (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'lokal';

// Batas percobaan di memori. Di serverless tiap instance menghitung sendiri,
// jadi ini rem tambahan, bukan satu-satunya pengaman.
const buckets = globalThis.__cfRate || (globalThis.__cfRate = new Map());
export function rateLimit(key, limit, windowMs) {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || b.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return;
  }
  b.count += 1;
  if (b.count > limit) {
    const wait = Math.ceil((b.reset - now) / 60000);
    throw new HttpError(429, `Terlalu banyak percobaan. Coba lagi dalam ${wait} menit.`);
  }
}

/** Bungkus handler: tangkap HttpError jadi JSON, error lain jadi 500 tanpa membocorkan detail. */
export const handle = (fn) => async (request) => {
  try {
    return await fn(request);
  } catch (err) {
    if (err instanceof HttpError) return json({ error: err.message }, err.status);
    console.error('[api]', err);
    return json({ error: 'Terjadi kesalahan di server. Coba lagi sebentar.' }, 500);
  }
};

export const methodNotAllowed = () => json({ error: 'Metode tidak didukung.' }, 405);
