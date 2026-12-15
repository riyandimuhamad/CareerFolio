import { handle, json, checkOrigin } from '../../server/http.js';
import { clearCookie } from '../../server/auth.js';

export const POST = handle(async (request) => {
  checkOrigin(request);
  return json({ ok: true }, 200, { 'set-cookie': clearCookie() });
});
