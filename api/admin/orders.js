import { handle, json, checkOrigin, readJson, HttpError } from '../../server/http.js';
import { requireAdmin } from '../../server/auth.js';
import { listOrders, updateOrder, deleteOrder, getOrder } from '../../server/store.js';
import { ORDER_STATUSES } from '../../src/data/catalog.js';

const STATUS = new Set(ORDER_STATUSES.map((s) => s.id));
const UUID = /^[0-9a-f-]{36}$/i;

export const GET = handle(async (request) => {
  await requireAdmin(request);
  return json({ orders: await listOrders() });
});

export const PATCH = handle(async (request) => {
  checkOrigin(request);
  await requireAdmin(request);
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!UUID.test(id)) throw new HttpError(400, 'ID pesanan tidak valid.');
  const body = await readJson(request);
  const patch = {};
  if ('status' in body) {
    if (!STATUS.has(body.status)) throw new HttpError(400, 'Status tidak dikenal.');
    patch.status = body.status;
  }
  for (const [k, max] of [['notes', 4000], ['next_action', 300], ['portfolio_url', 500]]) {
    if (k in body) {
      const v = String(body[k] ?? '').trim();
      if (v.length > max) throw new HttpError(400, `${k} terlalu panjang.`);
      if (k === 'portfolio_url' && v && !/^https?:\/\/\S+$/.test(v)) throw new HttpError(400, 'Tautan portofolio harus diawali http(s)://');
      patch[k] = v;
    }
  }
  if ('next_action_at' in body) {
    const v = body.next_action_at;
    if (v && !/^\d{4}-\d{2}-\d{2}$/.test(v)) throw new HttpError(400, 'Tanggal tindak lanjut tidak valid.');
    patch.next_action_at = v || null;
  }
  if ('paid_amount' in body) {
    const n = Number(body.paid_amount);
    if (!Number.isFinite(n) || n < 0 || n > 100_000_000) throw new HttpError(400, 'Nominal pembayaran tidak valid.');
    patch.paid_amount = Math.round(n);
    const current = await getOrder(id);
    if (current && !current.paid_at && n > 0) patch.paid_at = new Date().toISOString();
    if (n === 0) patch.paid_at = null;
  }
  if (Object.keys(patch).length === 0) throw new HttpError(400, 'Tidak ada perubahan.');
  const row = await updateOrder(id, patch);
  if (!row) throw new HttpError(404, 'Pesanan tidak ditemukan.');
  return json({ order: row });
});

export const DELETE = handle(async (request) => {
  checkOrigin(request);
  await requireAdmin(request);
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!UUID.test(id)) throw new HttpError(400, 'ID pesanan tidak valid.');
  await deleteOrder(id);
  return json({ ok: true });
});
