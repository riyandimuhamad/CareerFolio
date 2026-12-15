// Uji kontras semua tema (WCAG). Jalankan: node scripts/check-themes.mjs
import { THEMES } from '../src/data/templates/themes.js';

const lum = (hex) => {
  const c = hex.replace('#', '').match(/../g).map((h) => parseInt(h, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

let bad = 0;
for (const [id, { palette: p }] of Object.entries(THEMES)) {
  const checks = [];
  for (const surf of ['bg', 'paper', 'soft']) {
    checks.push([`ink/${surf}`, ratio(p.ink, p[surf]), 7]);
    checks.push([`muted/${surf}`, ratio(p.muted, p[surf]), 4.5]);
    checks.push([`accent/${surf}`, ratio(p.accent, p[surf]), 4.5]);
  }
  checks.push(['onAccent/accent', ratio(p.onAccent, p.accent), 4.5]);
  const fails = checks.filter(([, r, min]) => r < min);
  if (fails.length) {
    bad++;
    console.log(`✗ ${id}: ` + fails.map(([n, r, m]) => `${n} ${r.toFixed(2)} < ${m}`).join(', '));
  }
}
console.log(bad ? `\n${bad} tema gagal` : `Semua ${Object.keys(THEMES).length} tema lolos kontras.`);
process.exit(bad ? 1 : 0);
