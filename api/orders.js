import { handle, json, checkOrigin, readJson, rateLimit, clientIp, methodNotAllowed } from '../server/http.js';
import { validateOrder, orderCode } from '../server/orders.js';
import { insertOrder, insertEvent } from '../server/store.js';
import { notifyAdmin, orderMessage, orderPayload } from '../server/notify.js';
import { waitUntil } from '@vercel/functions';

export const POST = handle(async (request) => {
  checkOrigin(request);
  rateLimit(`order:${clientIp(request)}`, 8, 60 * 60 * 1000);
  const body = await readJson(request);
  const order = validateOrder(body);
  const row = await insertOrder({ ...order, code: orderCode() });
  await insertEvent({ type: 'order', template_id: row.template_id }).catch(() => {});
  // Kabari admin setelah respons dikirim, jadi pelanggan tidak menunggu WhatsApp.
  waitUntil(notifyAdmin('order.created', orderMessage(row), orderPayload(row)));
  // Hanya kembalikan yang perlu untuk halaman sukses.
  return json({ code: row.code, templateName: row.template_name, packageName: row.package_name, price: row.price, name: row.name, major: row.major, university: row.university }, 201);
});

export const GET = methodNotAllowed;
