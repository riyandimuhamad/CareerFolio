import { handle, json } from '../../server/http.js';
import { requireAdmin } from '../../server/auth.js';
import { listOrders, listEvents } from '../../server/store.js';

const DAY = 86400000;
const wibDay = (iso) => new Date(new Date(iso).getTime() + 7 * 3600000).toISOString().slice(0, 10);

export const GET = handle(async (request) => {
  await requireAdmin(request);
  const daysParam = Number(new URL(request.url).searchParams.get('days'));
  const days = [7, 30, 90, 365].includes(daysParam) ? daysParam : 30;
  const since = new Date(Date.now() - days * DAY).toISOString();
  const [orders, events] = await Promise.all([listOrders(), listEvents(since)]);
  const inRange = orders.filter((o) => o.created_at >= since);

  const count = (arr, type) => arr.filter((e) => e.type === type).length;
  const funnel = {
    landing: count(events, 'landing'),
    catalog: count(events, 'catalog'),
    preview: count(events, 'preview'),
    orderForm: count(events, 'order_form'),
    orders: inRange.length,
    paid: inRange.filter((o) => (o.paid_amount || 0) > 0).length,
  };

  const perTemplate = {};
  for (const e of events) {
    if (!e.template_id) continue;
    const t = (perTemplate[e.template_id] ||= { views: 0, orders: 0 });
    if (e.type === 'preview') t.views += 1;
  }
  for (const o of inRange) (perTemplate[o.template_id] ||= { views: 0, orders: 0 }).orders += 1;

  const perCategory = {};
  for (const o of inRange) perCategory[o.category] = (perCategory[o.category] || 0) + 1;

  const series = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = wibDay(new Date(Date.now() - i * DAY).toISOString());
    series.push({ date: d, orders: 0, revenue: 0 });
  }
  const byDate = Object.fromEntries(series.map((s) => [s.date, s]));
  for (const o of inRange) {
    const s = byDate[wibDay(o.created_at)];
    if (s) s.orders += 1;
  }
  for (const o of orders) {
    if (!o.paid_at || o.paid_at < since) continue;
    const s = byDate[wibDay(o.paid_at)];
    if (s) s.revenue += o.paid_amount || 0;
  }

  const active = orders.filter((o) => o.status !== 'batal');
  return json({
    days,
    totals: {
      orders: inRange.length,
      revenue: series.reduce((a, s) => a + s.revenue, 0),
      unpaidCount: active.filter((o) => !(o.paid_amount > 0)).length,
      unpaidValue: active.filter((o) => !(o.paid_amount > 0)).reduce((a, o) => a + (o.price || 0), 0),
      inProgress: active.filter((o) => ['lunas', 'dikerjakan', 'revisi'].includes(o.status)).length,
      avgOrder: inRange.length ? Math.round(inRange.reduce((a, o) => a + (o.price || 0), 0) / inRange.length) : 0,
      followUpDue: active.filter((o) => o.next_action_at && o.next_action_at <= wibDay(new Date().toISOString()) && o.status !== 'selesai').length,
    },
    funnel,
    perTemplate,
    perCategory,
    series,
  });
});
