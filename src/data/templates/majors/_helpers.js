// Helper penulisan isi contoh template. Semua orang, angka, dan pengalaman di sini FIKTIF,
// ditulis sebagai contoh bentuk portofolio yang baik untuk tiap jurusan.

const handle = (name) =>
  name.replace(/,.*$/, '').replace(/\b(dr|drg|drh|ns|apt|ir|bd)\.\s*/gi, '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z\s]/g, '').trim().split(/\s+/).slice(0, 2).join('.');

/** Data diri. o = { univ, year, loc, status, registry?: {label, value}, links?: [...] } */
export const person = (name, title, o, summary) => ({
  name,
  title,
  university: o.univ,
  year: o.year,
  location: o.loc,
  status: o.status,
  registry: o.registry,
  summary,
  email: `${handle(name)}@example.com`,
  links: o.links || [{ label: `linkedin.com/in/${handle(name).replace('.', '-')}`, href: '#' }],
});

export const hl = (...pairs) => pairs.map(([value, label]) => ({ value, label }));

export const exp = (when, role, org, points = []) => ({ when, role, org, points });
export const proj = (title, when, role, summary, outcome, extra = {}) => ({ title, when, role, summary, outcome, ...extra });
export const cred = (name, issuer, year, note) => ({ name, issuer, year, note });
export const pub = (cite, venue, year, note) => ({ cite, venue, year, note });
export const work = (title, year, medium, place, note, role) => ({ title, year, medium, place, note, role });
export const edu = (when, school, detail) => ({ when, school, detail });

export const S = {
  exp: (title, items) => ({ type: 'experience', title, items }),
  proj: (title, items) => ({ type: 'projects', title, items }),
  table: (title, columns, rows, o = {}) => ({ type: 'table', title, columns, rows, ...o }),
  skills: (title, groups) => ({ type: 'skills', title, groups: Object.entries(groups).map(([name, items]) => ({ name, items })) }),
  cred: (title, items) => ({ type: 'credentials', title, items }),
  pub: (title, items) => ({ type: 'publications', title, items }),
  works: (title, items) => ({ type: 'works', title, items }),
  edu: (title, items) => ({ type: 'education', title, items }),
  text: (title, body) => ({ type: 'statement', title, body }),
  quote: (text, by, role) => ({ type: 'quote', text, by, role }),
};

/** Satu template jurusan. */
export const T = (id, category, major, theme, name, desc, content) => ({ id, category, major, theme, name, desc, kind: 'major', content });
