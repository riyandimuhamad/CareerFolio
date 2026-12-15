import { handle } from '../../server/http.js';
import { requireAdmin } from '../../server/auth.js';
import { listOrders } from '../../server/store.js';

const COLS = ['code', 'created_at', 'status', 'name', 'email', 'phone', 'university', 'major', 'year', 'category', 'template_name', 'package_name', 'price', 'paid_amount', 'paid_at', 'portfolio_url', 'next_action', 'next_action_at', 'notes', 'assets_link', 'linkedin', 'bio', 'details'];

const cell = (v) => {
  let s = v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // cegah formula injection di Excel/Sheets
  return `"${s.replace(/"/g, '""')}"`;
};

export const GET = handle(async (request) => {
  await requireAdmin(request);
  const rows = await listOrders();
  const csv = '﻿' + [COLS.join(','), ...rows.map((r) => COLS.map((c) => cell(r[c])).join(','))].join('\r\n');
  const date = new Date().toISOString().slice(0, 10);
  return new Response(csv, {
    headers: {
      'content-type': 'text/csv; charset=utf-8',
      'content-disposition': `attachment; filename="pesanan-careerfolio-${date}.csv"`,
      'cache-control': 'no-store',
    },
  });
});
