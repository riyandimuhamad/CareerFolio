// Gaya "Akademik": CV ilmiah klasik dengan rel label di kiri. Untuk MIPA, riset, calon S2,
// filsafat, ilmu murni.
import { SectionBody } from '../blocks';
import { contactItems, sectionId } from '../shared';

const skin = {
  h3: 'font-semibold pf-ink',
  h4: 'font-semibold pf-ink',
  meta: 'text-sm pf-muted',
  org: 'italic pf-muted',
  body: 'leading-relaxed pf-ink',
  tag: 'text-sm pf-ink border-b pf-line',
  card: '',
  projGrid: 'space-y-7',
  outcome: 'mt-2 text-sm pf-accent',
  specs: 'mt-2 grid grid-cols-[auto_1fr] gap-x-4 text-sm',
  specKey: 'pf-muted',
  specVal: 'pf-ink',
  th: 'border-b pf-line py-2 pr-4 text-sm font-semibold pf-ink',
  td: 'border-b pf-line py-2 pr-4 align-top text-sm pf-ink',
  credGrid: 'space-y-3',
  credItem: '',
  expItem: 'grid gap-0.5',
  list: 'space-y-6',
  points: 'mt-2 space-y-1 list-disc pl-5',
  pubItem: 'grid grid-cols-[2.5rem_1fr] gap-1',
  pubNum: 'text-sm tabular-nums pf-muted',
  quote: 'border-l-2 border-[color:var(--accent)] pl-5',
  quoteText: 'italic leading-relaxed pf-ink',
  skillGrid: 'space-y-3',
  skillHead: 'text-sm font-semibold pf-ink',
  eduItem: 'grid gap-0.5',
};

export default function Academic({ content }) {
  const { person, highlights = [], sections } = content;
  return (
    <div className="pf min-h-full">
      <div className="mx-auto max-w-4xl px-6 py-14 sm:px-10">
        <header className="border-b-2 border-[color:var(--ink)] pb-8 text-center">
          <h1 className="pf-display text-4xl tracking-tight pf-ink sm:text-5xl">{person.name}</h1>
          <p className="mt-2 text-lg pf-muted">{person.title}</p>
          <p className="mt-1 pf-muted">{person.university} · {person.year}</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm">
            {contactItems(person).map((c) => (
              <li key={c.label}><a href={c.href} className="underline underline-offset-4 pf-accent">{c.label}</a></li>
            ))}
            {person.location && <li className="pf-muted">{person.location}</li>}
          </ul>
        </header>

        <section className="grid gap-2 border-b pf-line py-8 sm:grid-cols-[10rem_1fr] sm:gap-8" aria-labelledby="ringkasan-ak">
          <h2 id="ringkasan-ak" className="pf-display text-sm uppercase tracking-[0.16em] pf-accent sm:text-right">Ringkasan</h2>
          <div>
            <p className="leading-relaxed pf-ink">{person.summary}</p>
            {highlights.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {highlights.map((h) => (
                  <li key={h.label}><span className="font-semibold pf-ink">{h.value}</span> <span className="pf-muted">{h.label}</span></li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {sections.map((s, i) => (
          <section key={i} className="grid gap-3 border-b pf-line py-8 last:border-b-0 sm:grid-cols-[10rem_1fr] sm:gap-8" aria-labelledby={`${sectionId(s, i)}-h`}>
            <h2 id={`${sectionId(s, i)}-h`} className="pf-display text-sm uppercase tracking-[0.16em] pf-accent sm:text-right">{s.title || 'Catatan'}</h2>
            <div className="min-w-0"><SectionBody s={s} skin={skin} /></div>
          </section>
        ))}

        <footer className="mt-6 text-center text-sm pf-muted">Diperbarui {person.updated || '2026'} · {person.status}</footer>
      </div>
    </div>
  );
}
