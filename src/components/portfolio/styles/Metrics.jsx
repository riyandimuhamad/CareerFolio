// Gaya "Metrik": bukti dalam angka. Untuk akuntansi, manajemen, ekonomi, statistika, sains data.
import { SectionBody } from '../blocks';
import { Portrait, contactItems, sectionId } from '../shared';

const skin = {
  h3: 'text-lg font-semibold tracking-tight pf-ink',
  h4: 'text-sm font-semibold pf-ink',
  meta: 'text-xs font-medium uppercase tracking-wider pf-muted',
  org: 'text-sm pf-muted',
  body: 'text-[15px] leading-relaxed pf-ink',
  tag: 'rounded-md border pf-line px-2 py-0.5 text-xs font-medium pf-ink',
  card: 'flex flex-col rounded-xl border pf-line pf-paper p-6',
  projGrid: 'grid gap-4 md:grid-cols-2 xl:grid-cols-3',
  specs: 'mt-4 grid grid-cols-2 gap-3 text-sm',
  specKey: 'text-xs uppercase tracking-wider pf-muted',
  specVal: 'text-right font-semibold tabular-nums pf-ink',
  outcome: 'mt-auto border-t pf-line pt-4 text-base font-semibold leading-snug pf-accent',
  tableWrap: 'overflow-x-auto rounded-xl border pf-line pf-paper',
  table: 'w-full text-left text-sm tabular-nums',
  th: 'px-4 py-3 text-xs font-semibold uppercase tracking-wider pf-muted border-b pf-line',
  td: 'px-4 py-3 align-top pf-ink border-b pf-line',
  tr: 'last:[&>td]:border-b-0',
  credItem: 'rounded-xl border pf-line pf-paper p-4',
  credGrid: 'grid gap-3 sm:grid-cols-2 lg:grid-cols-3',
  expItem: 'grid gap-1 rounded-xl border pf-line pf-paper p-6',
  list: 'space-y-4',
  points: 'mt-3 space-y-1.5 list-disc pl-5 marker:text-[color:var(--accent)]',
  quote: 'rounded-xl pf-accent-bg p-8',
  quoteText: 'text-xl leading-relaxed',
  quoteBy: 'mt-4 text-sm font-medium',
  skillHead: 'text-xs font-semibold uppercase tracking-wider pf-muted',
};

export default function Metrics({ content }) {
  const { person, highlights = [], sections } = content;
  return (
    <div className="pf min-h-full">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b pf-line pb-6">
          <div className="flex items-center gap-4">
            <Portrait person={person} className="h-14 w-14 rounded-xl pf-accent-bg" textClass="text-lg font-semibold" />
            <div>
              <h1 className="pf-display text-2xl font-semibold tracking-tight pf-ink">{person.name}</h1>
              <p className="text-sm pf-muted">{person.title} · {person.university}</p>
            </div>
          </div>
          <p className="inline-flex items-center gap-2 rounded-full border pf-line px-3 py-1.5 text-sm pf-ink">
            <span className="h-2 w-2 rounded-full pf-accent-bg" aria-hidden="true" />
            {person.status}
          </p>
        </header>

        <section className="grid gap-8 py-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <p className="pf-display text-3xl font-medium leading-snug tracking-tight pf-ink sm:text-4xl">{person.summary}</p>
          {highlights.length > 0 && (
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border pf-line bg-[color:var(--line)]">
              {highlights.map((h) => (
                <div key={h.label} className="pf-paper p-5">
                  <dt className="text-xs uppercase tracking-wider pf-muted">{h.label}</dt>
                  <dd className="mt-2 text-3xl font-semibold tracking-tight tabular-nums pf-ink">{h.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </section>

        <div className="space-y-12 pb-12">
          {sections.map((s, i) => (
            <section key={i} aria-labelledby={`${sectionId(s, i)}-h`}>
              {s.title && (
                <div className="mb-4 flex items-baseline justify-between gap-4">
                  <h2 id={`${sectionId(s, i)}-h`} className="text-xl font-semibold tracking-tight pf-ink">{s.title}</h2>
                  {s.items && <span className="text-xs tabular-nums pf-muted">{s.items.length} entri</span>}
                </div>
              )}
              <SectionBody s={s} skin={skin} />
            </section>
          ))}
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t pf-line py-6 text-sm">
          <span className="pf-muted">{person.location}</span>
          <ul className="flex flex-wrap gap-4">
            {contactItems(person).map((c) => (
              <li key={c.label}><a href={c.href} className="font-medium underline underline-offset-4 pf-ink">{c.label}</a></li>
            ))}
          </ul>
        </footer>
      </div>
    </div>
  );
}
