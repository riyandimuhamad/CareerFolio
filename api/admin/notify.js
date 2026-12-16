import { handle, json, checkOrigin, rateLimit, clientIp } from '../../server/http.js';
import { requireAdmin } from '../../server/auth.js';
import { notifyAdmin, notifyChannels, testMessage } from '../../server/notify.js';

// Status saluran notifikasi (tanpa membuka token atau nomor lengkap).
export const GET = handle(async (request) => {
  await requireAdmin(request);
  return json(notifyChannels());
});

// Kirim pesan uji ke semua saluran yang aktif.
export const POST = handle(async (request) => {
  checkOrigin(request);
  await requireAdmin(request);
  rateLimit(`notify-test:${clientIp(request)}`, 5, 10 * 60 * 1000);
  const ch = notifyChannels();
  if (!ch.whatsapp && !ch.webhook) return json({ error: 'Belum ada saluran notifikasi yang diatur.' }, 400);
  return json(await notifyAdmin('test', testMessage(), { test: true }));
});
