// Satu-satunya jalur browser ke /api.
async function request(path, { method = 'GET', body } = {}) {
  let res;
  try {
    res = await fetch(`/api/${path}`, {
      method,
      credentials: 'same-origin',
      headers: body ? { 'content-type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('Tidak bisa terhubung ke server. Periksa koneksi internet Anda.', 0);
  }
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(data?.error || `Terjadi kesalahan (${res.status}).`, res.status);
  return data;
}

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

export const api = {
  createOrder: (body) => request('orders', { method: 'POST', body }),
  admin: {
    login: (password) => request('admin/login', { method: 'POST', body: { password } }),
    logout: () => request('admin/logout', { method: 'POST' }),
    session: () => request('admin/session'),
    orders: () => request('admin/orders'),
    updateOrder: (id, patch) => request(`admin/orders?id=${encodeURIComponent(id)}`, { method: 'PATCH', body: patch }),
    deleteOrder: (id) => request(`admin/orders?id=${encodeURIComponent(id)}`, { method: 'DELETE' }),
    stats: (days) => request(`admin/stats?days=${days}`),
    notifyStatus: () => request('admin/notify'),
    notifyTest: () => request('admin/notify', { method: 'POST' }),
    exportUrl: '/api/admin/export',
  },
};
