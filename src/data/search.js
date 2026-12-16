// Pencarian & filter katalog. Murni data, tanpa React, agar mudah diuji.
import { TEMPLATES } from './templates/index.js';
import { THEMES } from './templates/themes.js';
import { categoryById } from './catalog.js';

// Nama gaya tata letak, sesuai urutan yang paling sering dicari.
export const STYLES = [
  { id: 'clinical', name: 'Klinis', hint: 'Rapi, tabel logbook dan kompetensi' },
  { id: 'metrics', name: 'Metrik', hint: 'Angka capaian di depan' },
  { id: 'editorial', name: 'Editorial', hint: 'Seperti halaman majalah' },
  { id: 'academic', name: 'Akademik', hint: 'CV ilmiah: riset dan publikasi' },
  { id: 'community', name: 'Komunitas', hint: 'Hangat, bercerita tentang program' },
  { id: 'field', name: 'Jurnal lapangan', hint: 'Catatan lapangan dan data' },
  { id: 'blueprint', name: 'Blueprint', hint: 'Lembar spesifikasi teknis' },
  { id: 'swiss', name: 'Swiss', hint: 'Grid tegas, tipografi bersih' },
  { id: 'studio', name: 'Studio', hint: 'Indeks karya, judul besar' },
  { id: 'stage', name: 'Panggung', hint: 'Gelap dan dramatis' },
  { id: 'terminal', name: 'Terminal', hint: 'Nuansa kode dan monospace' },
];
export const styleById = (id) => STYLES.find((s) => s.id === id);

const luminance = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};

/** Info tampilan sebuah template: gaya, latar gelap/terang, dan warna aksen untuk swatch. */
export const lookOf = (t) => {
  const th = THEMES[t.theme];
  return {
    style: th?.style,
    dark: th ? luminance(th.palette.bg) < 0.2 : false,
    bg: th?.palette.bg,
    accent: th?.palette.accent,
  };
};

export const norm = (s) =>
  String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

// Singkatan dan sebutan sehari-hari → kata yang ada di data template.
const ALIASES = {
  dkv: ['desain komunikasi visual'], ti: ['teknik informatika', 'teknologi informasi', 'informatika'],
  tif: ['informatika'], if: ['informatika'], si: ['sistem informasi'], ilkom: ['ilmu komputer', 'ilmu komunikasi'],
  hi: ['hubungan internasional'], fk: ['kedokteran'], dokter: ['kedokteran', 'dokter'], perawat: ['keperawatan'],
  bidan: ['kebidanan'], kesmas: ['kesehatan masyarakat'], fkm: ['kesehatan masyarakat'], k3: ['keselamatan'],
  apoteker: ['farmasi'], fisio: ['fisioterapi'],
  sipil: ['sipil'], mesin: ['mesin'], elektro: ['elektro'], tekkim: ['teknik kimia'], arsi: ['arsitektur'],
  pwk: ['perencanaan wilayah'], planologi: ['perencanaan wilayah'],
  agro: ['agroteknologi', 'agribisnis'], tani: ['pertanian'], hutan: ['kehutanan', 'hutan'], ikan: ['perikanan'], ternak: ['peternakan'],
  mtk: ['matematika'], mat: ['matematika'], stat: ['statistika'], fis: ['fisika'], kim: ['kimia'], bio: ['biologi'],
  pgsd: ['sekolah dasar'], paud: ['paud', 'anak usia dini'], bk: ['bimbingan', 'konseling'], pjok: ['jasmani', 'olahraga'],
  penjas: ['jasmani', 'olahraga'], pai: ['pendidikan agama islam'], pba: ['bahasa arab'],
  akun: ['akuntansi'], manaj: ['manajemen'], ekon: ['ekonomi'], hotel: ['perhotelan'], kuliner: ['kuliner', 'boga'],
  psiko: ['psikologi'], sosio: ['sosiologi'], humas: ['hubungan masyarakat'], pr: ['hubungan masyarakat'],
  uiux: ['desain interaksi'], ui: ['desain interaksi'], ux: ['desain interaksi'],
  film: ['film', 'sinematografi'], wayang: ['pedalangan'], dalang: ['pedalangan'],
  notaris: ['kenotariatan'], ai: ['kecerdasan artifisial'], ml: ['kecerdasan artifisial', 'sains data'],
};

// Teks yang dicari untuk tiap template, dihitung sekali.
const INDEX = TEMPLATES.map((t) => {
  const look = lookOf(t);
  const p = t.person || {};
  return {
    t,
    look,
    major: norm(t.major),
    name: norm(t.name),
    rest: norm([t.desc, p.title, categoryById(t.category)?.name, styleById(look.style)?.name].join(' ')),
  };
});

const expand = (token) => [token, ...(ALIASES[token] || [])];

// Skor satu kata: jurusan paling penting, lalu nama template, lalu deskripsi.
const scoreToken = (row, token) => {
  let best = 0;
  for (const w of expand(token)) {
    // Kata sangat pendek (mis. "ti", "si") hanya cocok sebagai kata utuh, bukan potongan.
    if (w.length <= 2) {
      const re = new RegExp(`(^| )${w}( |$)`);
      if (re.test(row.major)) best = Math.max(best, 8);
      else if (re.test(row.name) || re.test(row.rest)) best = Math.max(best, 2);
      continue;
    }
    if (row.major === w) best = Math.max(best, 12);
    else if ((' ' + row.major).includes(' ' + w)) best = Math.max(best, 8);
    else if (row.major.includes(w)) best = Math.max(best, 5);
    else if (row.name.includes(w)) best = Math.max(best, 4);
    else if (row.rest.includes(w)) best = Math.max(best, 2);
  }
  return best;
};

/**
 * Cari dan saring template.
 * Semua kata pencarian harus cocok (AND). Hasil diurutkan menurut kecocokan bila ada kata kunci.
 */
export function searchTemplates({ q = '', rumpun = '', gaya = '', nuansa = '', urut = '' } = {}) {
  const tokens = norm(q).split(' ').filter(Boolean);
  const rows = [];
  for (const row of INDEX) {
    if (rumpun && row.t.category !== rumpun) continue;
    if (gaya && row.look.style !== gaya) continue;
    if (nuansa === 'gelap' && !row.look.dark) continue;
    if (nuansa === 'terang' && row.look.dark) continue;
    let score = 0;
    let ok = true;
    for (const tok of tokens) {
      const s = scoreToken(row, tok);
      if (!s) { ok = false; break; }
      score += s;
    }
    if (ok) rows.push({ ...row, score });
  }
  if (urut === 'az') rows.sort((a, b) => a.t.major.localeCompare(b.t.major, 'id'));
  else if (tokens.length) rows.sort((a, b) => b.score - a.score);
  return rows.map((r) => r.t);
}

/** Saran saat pencarian kosong: template yang cocok dengan salah satu kata saja. */
export function suggestTemplates(q, limit = 6) {
  const tokens = norm(q).split(' ').filter((x) => x.length > 2);
  if (!tokens.length) return [];
  return INDEX
    .map((row) => ({ t: row.t, s: Math.max(0, ...tokens.map((tok) => scoreToken(row, tok.slice(0, Math.max(3, tok.length - 2))))) }))
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((r) => r.t);
}

/** Template serupa: rumpun sama, satu per gaya agar pilihannya beragam; gaya template ini paling akhir. */
export function similarTemplates(template, limit = 3) {
  const own = lookOf(template).style;
  const groups = new Map();
  for (const t of TEMPLATES) {
    if (t.id === template.id || t.category !== template.category) continue;
    const st = lookOf(t).style;
    if (!groups.has(st)) groups.set(st, []);
    groups.get(st).push(t);
  }
  // Urutan tetap (bukan acak) agar halaman stabil; titik mulai digeser menurut posisi template.
  const seed = TEMPLATES.indexOf(template);
  const order = [...groups.keys()].filter((st) => st !== own);
  const rotated = order.length ? [...order.slice(seed % order.length), ...order.slice(0, seed % order.length)] : [];
  if (groups.has(own)) rotated.push(own);
  const out = [];
  for (let round = 0; out.length < limit; round += 1) {
    let added = false;
    for (const st of rotated) {
      const g = groups.get(st);
      const pick = g[(seed + round) % g.length];
      if (round < g.length && !out.includes(pick)) { out.push(pick); added = true; }
      if (out.length === limit) break;
    }
    if (!added) break;
  }
  return out;
}
