// Login admin: password hanya ada di server (ADMIN_PASSWORD), sesi berupa JWT
// di cookie httpOnly. Tidak ada rahasia yang ikut terkirim ke browser.
import { SignJWT, jwtVerify } from 'jose';
import { HttpError, isProd } from './util.js';

const COOKIE = 'cf_admin';
const MAX_AGE = 60 * 60 * 12; // 12 jam

function secret() {
  const s = process.env.JWT_SECRET;
  if (s && s.length >= 32) return new TextEncoder().encode(s);
  if (isProd()) throw new Error('JWT_SECRET (minimal 32 karakter) wajib diset di production.');
  return new TextEncoder().encode('careerfolio-dev-only-secret-jangan-dipakai-di-production');
}

export function adminPassword() {
  const p = process.env.ADMIN_PASSWORD;
  if (p && p.length >= 10) return p;
  if (isProd()) throw new Error('ADMIN_PASSWORD (minimal 10 karakter) wajib diset di production.');
  return 'admin-lokal-123';
}

export function safeEqual(a, b) {
  const x = new TextEncoder().encode(String(a));
  const y = new TextEncoder().encode(String(b));
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] || 0) ^ (y[i] || 0);
  return diff === 0;
}

export async function sessionCookie() {
  const token = await new SignJWT({ role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secret());
  return `${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${MAX_AGE}${isProd() ? '; Secure' : ''}`;
}

export const clearCookie = () => `${COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${isProd() ? '; Secure' : ''}`;

export async function requireAdmin(request) {
  const cookies = request.headers.get('cookie') || '';
  const token = cookies.split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
  if (!token) throw new HttpError(401, 'Silakan login sebagai admin.');
  try {
    const { payload } = await jwtVerify(token, secret());
    if (payload.role !== 'admin') throw new Error('bukan admin');
  } catch {
    throw new HttpError(401, 'Sesi berakhir. Silakan login lagi.');
  }
}
