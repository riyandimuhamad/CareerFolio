export { HttpError } from './http.js';
// Di Vercel (production maupun preview) rahasia wajib diset; fallback lokal hanya untuk dev.
export const isProd = () => process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
