import { handle, json, checkOrigin, readJson, rateLimit, clientIp, HttpError } from '../../server/http.js';
import { adminPassword, safeEqual, sessionCookie } from '../../server/auth.js';

export const POST = handle(async (request) => {
  checkOrigin(request);
  rateLimit(`login:${clientIp(request)}`, 8, 15 * 60 * 1000);
  const { password } = await readJson(request, 2048);
  if (typeof password !== 'string' || !safeEqual(password, adminPassword())) {
    throw new HttpError(401, 'Password salah.');
  }
  return json({ ok: true }, 200, { 'set-cookie': await sessionCookie() });
});
