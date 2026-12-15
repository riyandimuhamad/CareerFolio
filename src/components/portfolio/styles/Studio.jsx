// Gaya "Studio": tipografi besar, karya sebagai indeks bernomor. Untuk DKV, desain produk,
// interior, arsitektur, seni rupa, film, fotografi, kriya.
import { SectionBody } from '../blocks';
import { contactItems, sectionId } from '../shared';

// Pelat karya: komposisi bidang warna dari palet, berbeda per indeks (bukan gambar stok).
function Plate({ i, title }) {
  const shapes = [
    <><rect x="0" y="0" width="60" height="100" fill="var(--accent)" /><circle cx="78" cy="30" r="14" fill="var(--ink)" /></>,
    <><circle cx="50" cy="55" r="34" fill="var(--accent)" /><rect x="0" y="86" width="100" height="14" fill="var(--ink)" /></>,
    <><polygon points="0,100 50,10 100,100" fill="var(--accent)" /><rect x="70" y="0" width="30" height="30" fill="var(--ink)" /></>,
    <><rect x="10" y="10" width="80" height="35" fill="var(--ink)" /><rect x="10" y="55" width="50" height="35" fill="var(--accent)" /></>,
    <><circle cx="30" cy="30" r="22" fill="var(--ink)" /><circle cx="68" cy="68" r="28" fill="var(--accent)" /></>,
    <><rect x="0" y="40" width="100" height="20" fill="var(--accent)" /><rect x="40" y="0" width="20" height="100" fill="var(--ink)" /></>,
  ];
  return (
    <svg viewBox="0 0 100 100" className="aspect-[4/3] w-full pf-soft-bg" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Pelat ilustrasi untuk ${title}`}>
      <rect width="100" height="100" fill="var(--soft)" />
      {shapes[i % shapes.length]}
    </svg>
  );
}

function StudioWorks({ s, skin }) {
  return (
    <ol className="grid gap-x-8 gap-y-14 md:grid-cols-2">
      {s.items.map((w, i) => (
        <li key={i} className={i % 3 === 0 ? 'md:col-span-2' : ''}>
          <Plate i={i} title={w.title} />
          <div className="mt-4 grid grid-cols-[3rem_1fr] gap-3">
            <span className="pf-display text-xl pf-accent">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3 className={skin.h3}>{w.title}</h3>
              <p className={skin.meta}>{[w.year, w.medium, w.role].filter(Boolean).join(' · ')}</p>
              {w.place && <p className={skin.body}>{w.place}</p>}
              {w.note && <p className="mt-2 max-w-xl text-[15px] leading-relaxed pf-muted">{w.note}</p>}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

const skin = {
  h3: 'pf-display text-2xl leading-tight pf-ink',
  h4: 'font-semibold pf-ink',
  meta: 'text-sm pf-muted',
  org: 'pf-muted',
  body: 'leading-relaxed pf-ink',
  tag: 'border pf-line rounded-full px-3 py-1 text-sm pf-ink',
  card: 'border-t-4 border-[color:var(--ink)] pt-5',
  projGrid: 'grid gap-10 md:grid-cols-2',
  outcome: 'mt-3 font-semibold pf-accent',
  specKey: 'pf-muted',
  specVal: 'pf-ink',
  th: 'border-b-2 border-[color:var(--ink)] py-2 pr-4 text-sm font-semibold pf-ink',
  td: 'border-b pf-line py-3 pr-4 align-top pf-ink',
  credItem: 'border-t pf-line pt-3',
  expItem: 'grid gap-1 border-t pf-line pt-5',
  points: 'mt-2 space-y-1 list-[square] pl-5 marker:text-[color:var(--accent)]',
  quote: 'py-6',
  quoteText: 'pf-display text-4xl leading-tight pf-ink sm:text-5xl',
  statement: 'max-w-4xl space-y-6',
  lead: 'pf-display text-3xl leading-snug pf-ink sm:text-4xl',
};

export default function Studio({ content }) {
  const { person, highlights = [], sections } = content;
  const [bareName, ...degree] = person.name.split(',');
  const words = bareName.trim().split(' ');
  return (
    <div className="pf min-h-full">
      <header className="px-6 pb-14 pt-8 sm:px-10">
        <div className="flex flex-wrap justify-between gap-3 text-sm pf-muted">
          <span>{person.title}</span>
          <span>{person.status}</span>
        </div>
        <h1 className="pf-display mt-16 text-[12.5vw] font-bold uppercase leading-[0.82] tracking-tighter pf-ink sm:text-[11vw]">
          {words.map((w, i) => (
            <span key={i} className={i % 2 ? 'block pf-accent' : 'block'}>{w}</span>
          ))}
          {degree.length > 0 && <span className="mt-4 block font-sans text-2xl font-medium normal-case tracking-normal pf-muted">{degree.join(',').trim()}</span>}
        </h1>
        <div className="mt-12 grid gap-8 md:grid-cols-[1fr_1fr]">
          <p className="max-w-xl text-xl leading-relaxed pf-ink">{person.summary}</p>
          {highlights.length > 0 && (
            <dl className="grid grid-cols-2 gap-6 self-end">
              {highlights.map((h) => (
                <div key={h.label}>
                  <dt className="text-sm pf-muted">{h.label}</dt>
                  <dd className="pf-display text-4xl font-bold pf-ink">{h.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </header>

      <div className="space-y-24 px-6 pb-20 sm:px-10">
        {sections.map((s, i) => (
          <section key={i} aria-labelledby={`${sectionId(s, i)}-h`}>
            {s.title && (
              <h2 id={`${sectionId(s, i)}-h`} className="mb-10 border-b-4 border-[color:var(--ink)] pb-3 text-sm font-semibold uppercase tracking-[0.2em] pf-ink">
                {s.title}
              </h2>
            )}
            <SectionBody s={s} skin={skin} overrides={{ works: StudioWorks }} />
          </section>
        ))}
      </div>

      <footer className="pf-accent-bg px-6 py-14 sm:px-10">
        <p className="pf-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-6xl">Ayo bikin sesuatu.</p>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-lg">
          {contactItems(person).map((c) => (
            <li key={c.label}><a href={c.href} className="underline decoration-2 underline-offset-4">{c.label}</a></li>
          ))}
        </ul>
        <p className="mt-8 text-sm">{person.university} · {person.location}</p>
      </footer>
    </div>
  );
}
