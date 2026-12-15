// Gaya "Swiss": grid ketat, bagian bernomor, satu warna aksen. Untuk manajemen, HI, politik,
// administrasi publik, logistik, teknik industri, informatika.
import { SectionBody } from '../blocks';
import { contactItems, sectionId } from '../shared';

const skin = {
  h3: 'text-lg font-bold tracking-tight pf-ink',
  h4: 'font-bold pf-ink',
  meta: 'text-xs font-semibold uppercase tracking-[0.14em] pf-muted',
  org: 'text-sm pf-ink',
  body: 'leading-relaxed pf-ink',
  tag: 'text-xs font-semibold uppercase tracking-wider pf-ink border pf-line px-2 py-1',
  card: 'border-t-2 border-[color:var(--ink)] pt-4',
  projGrid: 'grid gap-8 md:grid-cols-2',
  outcome: 'mt-3 text-sm font-bold pf-accent',
  specs: 'mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm',
  specKey: 'pf-muted',
  specVal: 'pf-ink',
  th: 'border-b-2 border-[color:var(--ink)] py-2 pr-4 text-xs font-semibold uppercase tracking-wider pf-ink',
  td: 'border-b pf-line py-2.5 pr-4 align-top pf-ink',
  credItem: 'border-t pf-line pt-3',
  credGrid: 'grid gap-x-8 gap-y-4 sm:grid-cols-2',
  expItem: 'grid gap-1 border-t pf-line pt-4 md:grid-cols-[12rem_1fr] md:gap-x-8',
  expHead: 'contents',
  points: 'mt-2 space-y-1 list-disc pl-5 md:col-start-2 marker:text-[color:var(--accent)]',
  quote: 'border-l-4 border-[color:var(--accent)] pl-6',
  quoteText: 'text-2xl font-bold leading-snug tracking-tight pf-ink',
  skillHead: 'text-xs font-semibold uppercase tracking-[0.14em] pf-accent',
};

// Pengalaman versi Swiss: tanggal di kolom kiri, isi di kanan.
function SwissExperience({ s }) {
  return (
    <ol className="space-y-6">
      {s.items.map((it, i) => (
        <li key={i} className="grid gap-1 border-t pf-line pt-4 md:grid-cols-[12rem_1fr] md:gap-x-8">
          <p className={skin.meta}>{it.when}</p>
          <div>
            <h3 className={skin.h3}>{it.role}</h3>
            <p className={skin.org}>{[it.org, it.place].filter(Boolean).join(', ')}</p>
            {it.points?.length > 0 && (
              <ul className="mt-2 space-y-1 list-disc pl-5 marker:text-[color:var(--accent)]">
                {it.points.map((p, j) => <li key={j} className={skin.body}>{p}</li>)}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function Swiss({ content }) {
  const { person, highlights = [], sections } = content;
  return (
    <div className="pf min-h-full">
      <div className="mx-auto max-w-6xl px-6 py-10 sm:px-10">
        <header className="grid gap-8 border-b-2 border-[color:var(--ink)] pb-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <h1 className="pf-display text-5xl font-bold leading-[0.95] tracking-tight pf-ink sm:text-7xl">{person.name}</h1>
            <p className="mt-4 text-xl font-medium pf-ink">{person.title}</p>
          </div>
          <dl className="space-y-3 text-sm md:col-span-4 md:pt-2">
            {[['Pendidikan', person.university], ['Status', person.year], ['Lokasi', person.location], ['Ketersediaan', person.status]].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7rem_1fr] gap-2 border-t pf-line pt-2">
                <dt className={skin.meta}>{k}</dt>
                <dd className="pf-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="text-xl leading-relaxed pf-ink md:col-span-8">{person.summary}</p>
          {highlights.length > 0 && (
            <ul className="grid grid-cols-2 gap-4 md:col-span-4">
              {highlights.map((h) => (
                <li key={h.label}>
                  <p className="text-3xl font-bold tracking-tight pf-accent">{h.value}</p>
                  <p className="text-xs pf-muted">{h.label}</p>
                </li>
              ))}
            </ul>
          )}
        </header>

        {sections.map((s, i) => (
          <section key={i} className="grid gap-6 border-b pf-line py-12 md:grid-cols-12" aria-labelledby={`${sectionId(s, i)}-h`}>
            <div className="md:col-span-3">
              <p className="text-5xl font-bold tracking-tight pf-accent">{String(i + 1).padStart(2, '0')}</p>
              <h2 id={`${sectionId(s, i)}-h`} className="mt-2 text-sm font-bold uppercase tracking-[0.14em] pf-ink">{s.title || 'Catatan'}</h2>
            </div>
            <div className="min-w-0 md:col-span-9">
              <SectionBody s={s} skin={skin} overrides={{ experience: SwissExperience }} />
            </div>
          </section>
        ))}

        <footer className="grid gap-4 pt-10 md:grid-cols-12">
          <p className="text-sm font-bold uppercase tracking-[0.14em] pf-ink md:col-span-3">Kontak</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 md:col-span-9">
            {contactItems(person).map((c) => (
              <li key={c.label}><a href={c.href} className="text-lg font-medium underline decoration-[color:var(--accent)] decoration-2 underline-offset-4 pf-ink">{c.label}</a></li>
            ))}
          </ul>
        </footer>
      </div>
    </div>
  );
}
