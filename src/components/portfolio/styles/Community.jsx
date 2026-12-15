// Gaya "Komunitas": hangat dan dekat. Untuk pendidikan, psikologi, kesejahteraan sosial,
// kesehatan masyarakat, gizi, studi agama, pengembangan masyarakat.
import { SectionBody } from '../blocks';
import { Portrait, contactItems, sectionId } from '../shared';

const skin = {
  h3: 'pf-display text-xl font-semibold pf-ink',
  h4: 'font-semibold pf-ink',
  meta: 'text-sm pf-muted',
  org: 'font-medium pf-accent',
  body: 'leading-relaxed pf-ink',
  tag: 'rounded-full pf-soft-bg px-3 py-1 text-sm pf-ink',
  card: 'rounded-3xl pf-paper p-7 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)]',
  outcome: 'mt-4 flex items-start gap-2 rounded-2xl pf-soft-bg p-3 text-sm font-medium pf-ink',
  specKey: 'pf-muted',
  specVal: 'pf-ink',
  tableWrap: 'overflow-x-auto rounded-3xl pf-paper p-2 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)]',
  th: 'px-4 py-3 text-sm font-semibold pf-accent',
  td: 'border-t pf-line px-4 py-3 align-top pf-ink',
  credItem: 'rounded-2xl pf-paper p-5 shadow-[0_20px_50px_-34px_rgba(0,0,0,0.35)]',
  expItem: 'grid gap-1 rounded-3xl pf-paper p-7 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)]',
  list: 'grid gap-5 md:grid-cols-2',
  points: 'mt-3 space-y-1.5 list-disc pl-5 marker:text-[color:var(--accent)]',
  quote: 'relative rounded-3xl pf-accent-bg p-10 pt-14',
  quoteText: 'pf-display text-2xl leading-relaxed',
  quoteBy: 'mt-5 text-sm font-medium',
  statement: 'max-w-3xl space-y-4',
  lead: 'text-lg leading-relaxed pf-ink',
};

export default function Community({ content }) {
  const { person, highlights = [], sections } = content;
  return (
    <div className="pf min-h-full overflow-hidden">
      <header className="relative px-6 pb-16 pt-12 sm:px-10">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full pf-soft-bg" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <p className="inline-block rounded-full pf-soft-bg px-4 py-1.5 text-sm font-medium pf-ink">{person.status}</p>
            <h1 className="pf-display mt-6 text-4xl font-semibold leading-tight pf-ink sm:text-6xl">
              Halo, saya {person.name.split(',')[0]}.
            </h1>
            <p className="mt-3 text-xl pf-accent">{person.title}</p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed pf-ink">{person.summary}</p>
            <p className="mt-4 text-sm pf-muted">{person.university} · {person.year} · {person.location}</p>
          </div>
          <Portrait person={person} className="mx-auto h-48 w-48 rounded-[2.5rem] pf-accent-bg md:h-64 md:w-64" textClass="pf-display text-6xl font-semibold" />
        </div>
      </header>

      {highlights.length > 0 && (
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-6 sm:px-10 md:grid-cols-4">
          {highlights.map((h) => (
            <li key={h.label} className="rounded-3xl pf-paper p-6 text-center shadow-[0_20px_50px_-34px_rgba(0,0,0,0.35)]">
              <p className="pf-display text-4xl font-semibold pf-accent">{h.value}</p>
              <p className="mt-2 text-sm pf-ink">{h.label}</p>
            </li>
          ))}
        </ul>
      )}

      <div className="mx-auto max-w-6xl space-y-16 px-6 py-16 sm:px-10">
        {sections.map((s, i) => (
          <section key={i} aria-labelledby={`${sectionId(s, i)}-h`}>
            {s.title && <h2 id={`${sectionId(s, i)}-h`} className="pf-display mb-6 text-3xl font-semibold pf-ink">{s.title}</h2>}
            <SectionBody s={s} skin={skin} />
          </section>
        ))}
      </div>

      <footer className="mx-auto mb-10 max-w-6xl px-6 sm:px-10">
        <div className="rounded-[2rem] pf-soft-bg p-8 sm:p-12">
          <h2 className="pf-display text-3xl font-semibold pf-ink">Mau ngobrol?</h2>
          <p className="mt-2 pf-ink">Saya senang dihubungi untuk magang, kolaborasi program, atau sekadar bertukar cerita.</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {contactItems(person).map((c) => (
              <li key={c.label}><a href={c.href} className="inline-block rounded-full pf-accent-bg px-5 py-2.5 text-sm font-semibold">{c.label}</a></li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}
