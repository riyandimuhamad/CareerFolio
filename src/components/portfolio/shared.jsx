/* eslint-disable react-refresh/only-export-components */
import { useEffect } from 'react';

// Muat Google Fonts yang dibutuhkan tema (sekali per keluarga).
export function useThemeFonts(families) {
  const key = families.filter(Boolean).join('|');
  useEffect(() => {
    if (!key) return;
    const id = 'pf-font-' + key.replace(/[^a-z0-9]+/gi, '-');
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?' + key.split('|').map((f) => 'family=' + f.replace(/ /g, '+')).join('&') + '&display=swap';
    document.head.appendChild(link);
  }, [key]);
}

export const slug = (s) =>
  String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const initials = (name) =>
  name
    .replace(/,.*$/, '')
    .replace(/\b(dr|drg|drh|ns|apt|ir|bd|s\.\w+|m\.\w+)\.?\s*/gi, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

/** Foto profil bila ada; bila tidak, monogram bergaya tema. */
export function Portrait({ person, className = '', textClass = '' }) {
  if (person.photo) return <img src={person.photo} alt={`Foto ${person.name}`} className={`object-cover ${className}`} />;
  return (
    <div className={`flex items-center justify-center select-none ${className}`} aria-hidden="true">
      <span className={textClass}>{initials(person.name)}</span>
    </div>
  );
}

export const sectionId = (s, i) => `${slug(s.title || s.type)}-${i}`;

/** Daftar tautan kontak dari data person. */
export function contactItems(person) {
  const out = [];
  if (person.email) out.push({ label: person.email, href: `mailto:${person.email}`, kind: 'Email' });
  for (const l of person.links || []) out.push({ label: l.label, href: l.href, kind: l.kind || 'Tautan' });
  return out;
}

/** Variabel CSS dari palet + font tema. */
export function themeVars(theme) {
  const p = theme.palette;
  return {
    '--bg': p.bg,
    '--paper': p.paper,
    '--soft': p.soft,
    '--ink': p.ink,
    '--muted': p.muted,
    '--accent': p.accent,
    '--on-accent': p.onAccent,
    '--line': p.line,
    '--font-display': `'${theme.fonts.display}', ${theme.fonts.displayFallback || 'serif'}`,
    '--font-body': `'${theme.fonts.body}', system-ui, sans-serif`,
    '--font-mono': theme.fonts.mono ? `'${theme.fonts.mono}', ui-monospace, monospace` : undefined,
  };
}
