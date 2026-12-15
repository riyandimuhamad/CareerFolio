// Gaya "Panggung": gelap, sorot lampu, repertoar. Untuk musik, tari, teater, film, penyiaran.
import { SectionBody } from '../blocks';
import { contactItems, sectionId } from '../shared';

function Repertoire({ s, skin }) {
  return (
    <ol className="space-y-5">
      {s.items.map((w, i) => (
        <li key={i}>
          <div className="flex items-baseline gap-3">
            <h3 className={skin.h3}>{w.title}</h3>
            <span className="flex-1 border-b border-dotted pf-line translate-y-[-4px]" aria-hidden="true" />
            <span className="pf-display text-lg pf-accent">{w.year}</span>
          </div>
          <p className={skin.meta}>{[w.role, w.medium, w.place].filter(Boolean).join(' · ')}</p>
          {w.note && <p className="mt-1 max-w-2xl text-[15px] leading-relaxed pf-muted">{w.note}</p>}
        </li>
      ))}
    </ol>
  );
}

const skin = {
  h3: 'pf-display text-2xl pf-ink',
  h4: 'font-semibold pf-ink',
  meta: 'text-sm uppercase tracking-[0.14em] pf-muted',
  org: 'pf-display italic pf-accent',
  body: 'leading-relaxed pf-ink',
  tag: 'border pf-line rounded-full px-3 py-1 text-sm pf-ink',
  card: 'border pf-line p-6',
  outcome: 'mt-3 pf-display italic pf-accent',
  specKey: 'pf-muted',
  specVal: 'pf-ink',
  th: 'border-b pf-line py-2 pr-4 text-sm uppercase tracking-wider font-normal pf-muted',
  td: 'border-b pf-line py-3 pr-4 align-top pf-ink',
  credItem: 'border-l pf-line pl-4',
  expItem: 'grid gap-1 border-l-2 border-[color:var(--accent)] pl-5',
  points: 'mt-2 space-y-1 list-disc pl-5 marker:text-[color:var(--accent)]',
  quote: 'mx-auto max-w-3xl text-center',
  quoteText: 'pf-display text-3xl italic leading-snug pf-ink',
  statement: 'max-w-3xl space-y-5',
  lead: 'pf-display text-2xl leading-relaxed pf-ink',
};

export default function Stage({ content }) {
  const { person, highlights = [], sections } = content;
  return (
    <div className="pf min-h-full">
      <header className="relative overflow-hidden px-6 pb-20 pt-24 text-center sm:px-10" style={{ backgroundImage: 'radial-gradient(ellipse 60% 70% at 50% 0%, var(--soft) 0%, transparent 70%)' }}>
        <p className="text-sm uppercase tracking-[0.3em] pf-accent">{person.title}</p>
        <h1 className="pf-display mx-auto mt-6 max-w-4xl text-5xl leading-[1.05] pf-ink sm:text-7xl">{person.name}</h1>
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed pf-ink">{person.summary}</p>
        <p className="mt-6 text-sm uppercase tracking-[0.2em] pf-muted">{person.university} · {person.year}</p>
        {highlights.length > 0 && (
          <dl className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-x-12 gap-y-6">
            {highlights.map((h) => (
              <div key={h.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs uppercase tracking-[0.2em] pf-muted">{h.label}</dt>
                <dd className="pf-display text-4xl pf-ink">{h.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>

      <div className="mx-auto max-w-5xl space-y-20 px-6 pb-20 sm:px-10">
        {sections.map((s, i) => (
          <section key={i} aria-labelledby={`${sectionId(s, i)}-h`}>
            {s.title && (
              <h2 id={`${sectionId(s, i)}-h`} className="pf-display mb-8 text-center text-3xl italic pf-ink">
                <span className="mx-auto mb-3 block h-px w-12 pf-accent-bg" aria-hidden="true" />
                {s.title}
              </h2>
            )}
            <SectionBody s={s} skin={skin} overrides={{ works: Repertoire }} />
          </section>
        ))}
      </div>

      <footer className="border-t pf-line px-6 py-12 text-center sm:px-10">
        <p className="text-sm uppercase tracking-[0.2em] pf-muted">Pemesanan & kolaborasi</p>
        <ul className="mt-4 flex flex-wrap justify-center gap-x-8 gap-y-2">
          {contactItems(person).map((c) => (
            <li key={c.label}><a href={c.href} className="pf-display text-xl underline decoration-1 underline-offset-8 pf-ink">{c.label}</a></li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
