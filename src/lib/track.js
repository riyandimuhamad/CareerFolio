// Pencatat kunjungan anonim (tanpa cookie). Gagal diam-diam.
export function track(type, templateId) {
  try {
    if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
    const body = JSON.stringify({ type, templateId });
    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/track', new Blob([body], { type: 'application/json' }));
    } else {
      fetch('/api/track', { method: 'POST', body, headers: { 'content-type': 'application/json' }, keepalive: true }).catch(() => {});
    }
  } catch {
    /* abaikan */
  }
}
