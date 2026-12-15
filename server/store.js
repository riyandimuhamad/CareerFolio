// Penyimpanan data: Supabase (service role, hanya di server) bila env diset,
// selain itu memori sementara (khusus pengembangan lokal).
import { createClient } from '@supabase/supabase-js';

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
export const isProduction = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
export const usingSupabase = Boolean(url && key);

let sb;
function db() {
  if (!sb) sb = createClient(url, key, { auth: { persistSession: false } });
  return sb;
}

function check({ data, error }) {
  if (error) throw new Error(`Supabase: ${error.message}`);
  return data;
}

// ---------- memori ----------
const mem = globalThis.__cfMem || (globalThis.__cfMem = { orders: [], events: [] });
if (!usingSupabase && !globalThis.__cfWarned) {
  globalThis.__cfWarned = true;
  console.warn('[careerfolio] SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY belum diset: memakai database sementara di memori (data hilang saat server dimatikan).');
}
function assertDevOnly() {
  if (isProduction) throw new Error('SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY wajib diset di production.');
}

export async function insertOrder(order) {
  if (usingSupabase) return check(await db().from('orders').insert(order).select().single());
  assertDevOnly();
  const row = { id: crypto.randomUUID(), created_at: new Date().toISOString(), updated_at: new Date().toISOString(), ...order };
  mem.orders.unshift(row);
  return row;
}

export async function listOrders() {
  if (usingSupabase) return check(await db().from('orders').select('*').order('created_at', { ascending: false }).limit(5000));
  assertDevOnly();
  return [...mem.orders];
}

export async function getOrder(id) {
  if (usingSupabase) return check(await db().from('orders').select('*').eq('id', id).maybeSingle());
  assertDevOnly();
  return mem.orders.find((o) => o.id === id) || null;
}

export async function updateOrder(id, patch) {
  const values = { ...patch, updated_at: new Date().toISOString() };
  if (usingSupabase) return check(await db().from('orders').update(values).eq('id', id).select().maybeSingle());
  assertDevOnly();
  const row = mem.orders.find((o) => o.id === id);
  if (!row) return null;
  Object.assign(row, values);
  return row;
}

export async function deleteOrder(id) {
  if (usingSupabase) return check(await db().from('orders').delete().eq('id', id));
  assertDevOnly();
  mem.orders = mem.orders.filter((o) => o.id !== id);
}

export async function insertEvent(event) {
  if (usingSupabase) return check(await db().from('events').insert(event));
  assertDevOnly();
  mem.events.push({ id: mem.events.length + 1, created_at: new Date().toISOString(), ...event });
  if (mem.events.length > 50000) mem.events.splice(0, 10000);
}

export async function listEvents(sinceIso) {
  if (usingSupabase) {
    const out = [];
    for (let from = 0; ; from += 1000) {
      const page = check(
        await db().from('events').select('created_at,type,template_id').gte('created_at', sinceIso).order('id').range(from, from + 999)
      );
      out.push(...page);
      if (page.length < 1000 || out.length >= 200000) break;
    }
    return out;
  }
  assertDevOnly();
  return mem.events.filter((e) => e.created_at >= sinceIso);
}
