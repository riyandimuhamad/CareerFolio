// Gaya "Klinis": tenang, terstruktur, mudah dipindai. Untuk rumpun kesehatan.
import { SectionBody } from '../blocks';
import { Portrait, contactItems, sectionId } from '../shared';

const skin = {
  h3: 'text-lg font-semibold pf-ink',
  h4: 'font-semibold pf-ink',
  meta: 'text-sm pf-muted',
  org: 'text-sm font-medium pf-accent',
  body: 'leading-relaxed pf-ink',
  tag: 'rounded-full pf-soft-bg px-3 py-1 text-sm pf-ink',
  card: 'rounded-2xl border pf-line pf-paper p-6',
  outcome: 'mt-4 rounded-lg pf-soft-bg px-3 py-2 text-sm font-medium pf-ink',
  specKey: 'pf-muted',
  specVal: 'pf-ink',
  tableWrap: 'overflow-x-auto rounded-2xl border pf-line pf-paper',
  th: 'px-4 py-3 text-xs font-semibold uppercase tracking-wider pf-muted pf-soft-bg',
  td: 'border-t pf-line px-4 py-3 align-top pf-ink',
  credItem: 'rounded-xl border pf-line pf-paper p-4',
  list: 'relative space-y-8 border-l-2 pf-line pl-6',
  expItem: 'relative before:absolute before:-left-[33px] before:top-1.5 before:h-4 before:w-4 before:rounded-full before:border-4 before:border-[color:var(--paper)] before:bg-[color:var(--accent)]',
  points: 'mt-3 space-y-1.5 list-disc pl-5 marker:text-[color:var(--accent)]',
  quote: 'rounded-2xl pf-soft-bg p-8',
  quoteText: 'text-xl leading-relaxed pf-ink',
  statement: 'max-w-3xl space-y-4',
};

export default function Clinical({ content }) {
  const { person, highlights = [], sections } = content;
  return (
    <div className="pf min-h-full">
      <div className="mx-auto max-w-6xl gap-10 px-5 py-8 sm:px-8 lg:grid lg:grid-cols-[15rem_1fr]">
        <nav aria-label="Daftar isi" className="hidden lg:block">
          <div className="sticky top-6 space-y-1">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider pf-muted">Isi</p>
            {sections.filter((s) => s.title).map((s, i) => (
              <a key={i} href={`#${sectionId(s, i)}`} className="block rounded-lg px-3 py-2 text-sm pf-ink hover:bg-[color:var(--soft)]">{s.title}</a>
            ))}
          </div>
        </nav>

        <div className="space-y-14">
          <header className="rounded-3xl border pf-line pf-paper p-6 sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <Portrait person={person} className="h-24 w-24 shrink-0 rounded-2xl pf-accent-bg" textClass="text-3xl font-semibold" />
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider pf-accent">{person.status}</p>
                <h1 className="pf-display mt-1 text-3xl font-semibold leading-tight pf-ink sm:text-4xl">{person.name}</h1>
                <p className="mt-1 text-lg pf-muted">{person.title}</p>
              </div>
            </div>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed pf-ink">{person.summary}</p>
            <dl className="mt-6 grid gap-4 border-t pf-line pt-6 text-sm sm:grid-cols-3">
              <div><dt className="pf-muted">Pendidikan</dt><dd className="font-medium pf-ink">{person.university}</dd></div>
              <div><dt className="pf-muted">Status</dt><dd className="font-medium pf-ink">{person.year}</dd></div>
              {person.registry ? (
                <div><dt className="pf-muted">{person.registry.label}</dt><dd className="font-mono font-medium pf-ink">{person.registry.value}</dd></div>
              ) : (
                <div><dt className="pf-muted">Domisili</dt><dd className="font-medium pf-ink">{person.location}</dd></div>
              )}
            </dl>
          </header>

          {highlights.length > 0 && (
            <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Ringkasan">
              {highlights.map((h) => (
                <li key={h.label} className="rounded-2xl pf-soft-bg p-5">
                  <p className="pf-display text-3xl font-semibold pf-ink">{h.value}</p>
                  <p className="mt-1 text-sm pf-muted">{h.label}</p>
                </li>
              ))}
            </ul>
          )}

          {sections.map((s, i) => (
            <section key={i} id={sectionId(s, i)} aria-labelledby={s.title ? `${sectionId(s, i)}-h` : undefined} className="scroll-mt-6">
              {s.title && (
                <h2 id={`${sectionId(s, i)}-h`} className="mb-6 flex items-center gap-3 text-2xl font-semibold pf-ink">
                  <span className="h-6 w-1.5 rounded-full pf-accent-bg" aria-hidden="true" />
                  {s.title}
                </h2>
              )}
              <SectionBody s={s} skin={skin} />
            </section>
          ))}

          <footer className="rounded-3xl pf-accent-bg p-8 sm:p-10">
            <h2 className="pf-display text-2xl font-semibold">Mari berdiskusi</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {contactItems(person).map((c) => (
                <li key={c.label}>
                  <a href={c.href} className="inline-flex rounded-full border border-current px-4 py-2 text-sm font-medium">{c.label}</a>
                </li>
              ))}
            </ul>
          </footer>
        </div>
      </div>
    </div>
  );
}
