// Gaya "Blueprint": lembar gambar kerja. Untuk teknik sipil, mesin, elektro, PWK, geodesi, dll.
import { SectionBody } from '../blocks';
import { contactItems, sectionId } from '../shared';

const grid = {
  backgroundImage:
    'linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px), linear-gradient(var(--grid-fine) 1px, transparent 1px), linear-gradient(90deg, var(--grid-fine) 1px, transparent 1px)',
  backgroundSize: '96px 96px, 96px 96px, 16px 16px, 16px 16px',
};

const skin = {
  h3: 'text-lg font-semibold pf-ink',
  h4: 'pf-mono text-sm font-semibold uppercase tracking-wider pf-ink',
  meta: 'pf-mono text-xs uppercase tracking-wider pf-muted',
  org: 'pf-mono text-sm pf-accent',
  body: 'text-[15px] leading-relaxed pf-ink',
  tag: 'pf-mono border pf-line px-2 py-0.5 text-xs pf-ink',
  card: 'relative border pf-line pf-paper p-6 before:absolute before:left-0 before:top-0 before:h-3 before:w-3 before:border-l-2 before:border-t-2 before:border-[color:var(--accent)] after:absolute after:bottom-0 after:right-0 after:h-3 after:w-3 after:border-b-2 after:border-r-2 after:border-[color:var(--accent)]',
  specs: 'pf-mono mt-4 grid grid-cols-[auto_1fr] border-t pf-line text-xs',
  specKey: 'border-b pf-line py-1.5 pr-4 uppercase tracking-wider pf-muted',
  specVal: 'border-b pf-line py-1.5 pf-ink',
  outcome: 'pf-mono mt-4 inline-block pf-accent-bg px-2 py-1 text-xs font-semibold uppercase tracking-wider',
  tableWrap: 'overflow-x-auto border pf-line pf-paper',
  table: 'pf-mono w-full text-left text-xs',
  th: 'border-b border-r pf-line px-3 py-2 font-semibold uppercase tracking-wider pf-muted last:border-r-0',
  td: 'border-b border-r pf-line px-3 py-2 align-top pf-ink last:border-r-0',
  credItem: 'border pf-line pf-paper p-4',
  expItem: 'grid gap-1 border-l-2 border-[color:var(--accent)] pl-5',
  points: 'mt-2 space-y-1 list-[square] pl-5 marker:text-[color:var(--accent)]',
  quote: 'border pf-line pf-paper p-8',
  quoteText: 'text-xl leading-relaxed pf-ink',
  skillHead: 'pf-mono text-xs uppercase tracking-wider pf-accent',
};

export default function Blueprint({ content, theme }) {
  const { person, highlights = [], sections } = content;
  const sheet = (i) => `${String(i + 1).padStart(2, '0')}/${String(sections.length).padStart(2, '0')}`;
  return (
    <div className="pf min-h-full" style={{ ...grid, '--grid': theme.palette.grid, '--grid-fine': theme.palette.gridFine }}>
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <header className="border-2 pf-line pf-paper">
          <div className="grid md:grid-cols-[1fr_18rem]">
            <div className="p-6 sm:p-10">
              <p className="pf-mono text-xs uppercase tracking-[0.25em] pf-accent">Portofolio teknik · {person.title}</p>
              <h1 className="pf-display mt-4 text-4xl font-bold uppercase leading-none tracking-tight pf-ink sm:text-6xl">{person.name}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed pf-ink">{person.summary}</p>
            </div>
            <dl className="pf-mono grid grid-cols-2 border-t-2 pf-line text-xs md:grid-cols-1 md:border-l-2 md:border-t-0">
              {[
                ['Institusi', person.university],
                ['Status', person.year],
                ['Lokasi', person.location],
                ['Ketersediaan', person.status],
              ].map(([k, v]) => (
                <div key={k} className="border-b pf-line px-4 py-3 last:border-b-0">
                  <dt className="uppercase tracking-wider pf-muted">{k}</dt>
                  <dd className="mt-0.5 font-semibold pf-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          {highlights.length > 0 && (
            <ul className="grid grid-cols-2 border-t-2 pf-line md:grid-cols-4">
              {highlights.map((h) => (
                <li key={h.label} className="border-r pf-line p-5 last:border-r-0 [&:nth-child(2)]:border-r-0 md:[&:nth-child(2)]:border-r">
                  <p className="pf-display text-3xl font-bold pf-ink">{h.value}</p>
                  <p className="pf-mono mt-1 text-xs uppercase tracking-wider pf-muted">{h.label}</p>
                </li>
              ))}
            </ul>
          )}
        </header>

        <div className="mt-12 space-y-14">
          {sections.map((s, i) => (
            <section key={i} aria-labelledby={`${sectionId(s, i)}-h`}>
              <div className="mb-6 flex items-end justify-between gap-4 border-b-2 pf-line pb-2">
                <h2 id={`${sectionId(s, i)}-h`} className="pf-display text-2xl font-bold uppercase tracking-tight pf-ink">{s.title || 'Catatan'}</h2>
                <span className="pf-mono text-xs pf-muted">LEMBAR {sheet(i)}</span>
              </div>
              <SectionBody s={s} skin={skin} />
            </section>
          ))}
        </div>

        <footer className="mt-16 grid border-2 pf-line pf-paper pf-mono text-xs sm:grid-cols-[1fr_auto]">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 p-4">
            {contactItems(person).map((c) => (
              <li key={c.label}><a href={c.href} className="underline underline-offset-4 pf-ink">{c.label}</a></li>
            ))}
          </ul>
          <div className="grid grid-cols-3 border-t-2 pf-line sm:border-l-2 sm:border-t-0">
            {[['Digambar', person.name.split(' ')[0]], ['Rev', 'A'], ['Skala', '1:1']].map(([k, v]) => (
              <div key={k} className="border-r pf-line px-4 py-3 last:border-r-0">
                <p className="uppercase tracking-wider pf-muted">{k}</p>
                <p className="font-semibold pf-ink">{v}</p>
              </div>
            ))}
          </div>
        </footer>
      </div>
    </div>
  );
}
