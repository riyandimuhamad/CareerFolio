// Gaya "Jurnal Lapangan": buku catatan peneliti lapangan. Untuk pertanian, kehutanan,
// perikanan, biologi, lingkungan, geografi, arkeologi.
import { SectionBody } from '../blocks';
import { contactItems, sectionId } from '../shared';

const ruled = {
  backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0, transparent 31px, var(--rule) 31px, var(--rule) 32px)',
};

const skin = {
  h3: 'pf-display text-xl pf-ink',
  h4: 'font-semibold pf-ink',
  meta: 'pf-mono text-xs uppercase tracking-wider pf-muted',
  org: 'pf-display italic pf-accent',
  body: 'leading-relaxed pf-ink',
  tag: 'pf-mono rounded-sm border border-dashed pf-line px-2 py-0.5 text-xs pf-ink',
  card: 'relative rounded-sm pf-paper p-6 shadow-[0_1px_0_var(--line),0_8px_24px_-16px_rgba(0,0,0,0.35)]',
  projGrid: 'grid gap-8 md:grid-cols-2',
  specs: 'pf-mono mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 border-t border-dashed pf-line pt-3 text-xs',
  specKey: 'uppercase tracking-wider pf-muted',
  specVal: 'pf-ink',
  outcome: 'mt-4 inline-block -rotate-1 border-2 border-[color:var(--accent)] px-3 py-1 pf-mono text-xs font-semibold uppercase tracking-wider pf-accent',
  tableWrap: 'overflow-x-auto rounded-sm pf-paper p-1 shadow-[0_8px_24px_-16px_rgba(0,0,0,0.35)]',
  table: 'pf-mono w-full text-left text-xs',
  th: 'border-b-2 pf-line px-3 py-2 font-semibold uppercase tracking-wider pf-muted',
  td: 'border-b border-dashed pf-line px-3 py-2 align-top pf-ink',
  credItem: 'rounded-sm pf-paper p-4 shadow-[0_8px_24px_-18px_rgba(0,0,0,0.35)]',
  expItem: 'grid gap-1 rounded-sm pf-paper p-6 shadow-[0_8px_24px_-18px_rgba(0,0,0,0.35)]',
  points: 'mt-2 space-y-1.5 list-[circle] pl-5 marker:text-[color:var(--accent)]',
  quote: 'mx-auto max-w-3xl rotate-[-0.5deg] pf-paper p-8 shadow-[0_8px_24px_-16px_rgba(0,0,0,0.35)]',
  quoteText: 'pf-display text-2xl italic leading-relaxed pf-ink',
  skillHead: 'pf-mono text-xs uppercase tracking-wider pf-accent',
};

export default function FieldJournal({ content, theme }) {
  const { person, highlights = [], sections } = content;
  return (
    <div className="pf min-h-full" style={{ '--rule': theme.palette.rule }}>
      <header className="border-b pf-line" style={ruled}>
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:px-10 md:grid-cols-[1fr_20rem]">
          <div>
            <p className="pf-mono text-xs uppercase tracking-[0.25em] pf-accent">Buku catatan lapangan</p>
            <h1 className="pf-display mt-5 text-5xl leading-[1.05] pf-ink sm:text-6xl">{person.name}</h1>
            <p className="pf-display mt-3 text-2xl italic pf-muted">{person.title}</p>
            <p className="mt-8 max-w-2xl text-lg leading-[2rem] pf-ink">{person.summary}</p>
          </div>
          <aside className="self-start rotate-1 rounded-sm pf-paper p-5 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.45)]" aria-label="Label spesimen">
            <p className="pf-mono border-b border-dashed pf-line pb-2 text-xs uppercase tracking-wider pf-muted">Label</p>
            <dl className="pf-mono mt-3 space-y-2 text-xs">
              {[['Nama', person.name], ['Asal', person.university], ['Status', person.year], ['Lokasi kerja', person.location], ['Tersedia', person.status]].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-2">
                  <dt className="uppercase tracking-wider pf-muted">{k}</dt>
                  <dd className="pf-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </header>

      {highlights.length > 0 && (
        <div className="border-b pf-line pf-soft-bg">
          <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-8 sm:px-10 md:grid-cols-4">
            {highlights.map((h) => (
              <li key={h.label}>
                <p className="pf-display text-3xl pf-ink sm:text-4xl">{h.value}</p>
                <p className="pf-mono mt-1 text-xs uppercase tracking-wider pf-muted">{h.label}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mx-auto max-w-6xl space-y-16 px-6 py-14 sm:px-10">
        {sections.map((s, i) => (
          <section key={i} aria-labelledby={`${sectionId(s, i)}-h`}>
            {s.title && (
              <div className="mb-6 flex items-baseline gap-4">
                <span className="pf-mono text-xs pf-accent">Hlm. {String(i + 1).padStart(2, '0')}</span>
                <h2 id={`${sectionId(s, i)}-h`} className="pf-display text-3xl pf-ink">{s.title}</h2>
                <span className="h-px flex-1 border-t border-dashed pf-line" aria-hidden="true" />
              </div>
            )}
            <SectionBody s={s} skin={skin} />
          </section>
        ))}
      </div>

      <footer className="border-t pf-line" style={ruled}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-10 sm:px-10">
          <p className="pf-display text-2xl italic pf-ink">Catatan berikutnya bisa ditulis bersama.</p>
          <ul className="flex flex-wrap gap-3">
            {contactItems(person).map((c) => (
              <li key={c.label}><a href={c.href} className="pf-mono inline-block rounded-sm pf-accent-bg px-3 py-2 text-xs uppercase tracking-wider">{c.label}</a></li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}
