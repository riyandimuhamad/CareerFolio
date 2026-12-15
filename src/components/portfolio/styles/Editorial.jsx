// Gaya "Editorial": tata letak majalah. Untuk hukum, sastra, sejarah, filsafat, komunikasi.
import { SectionBody, Quote } from '../blocks';
import { contactItems, sectionId } from '../shared';

const skin = {
  h3: 'pf-display text-xl leading-snug pf-ink',
  h4: 'font-semibold pf-ink',
  meta: 'text-[13px] uppercase tracking-[0.12em] pf-muted',
  org: 'mt-0.5 italic pf-muted',
  body: 'leading-relaxed pf-ink',
  lead: 'pf-display text-xl leading-relaxed pf-ink',
  tag: 'text-[13px] border-b pf-line pf-muted mr-3',
  card: 'border-t-2 pf-line pt-4',
  projGrid: 'grid gap-x-10 gap-y-10 md:grid-cols-2',
  outcome: 'mt-3 pf-display italic pf-accent',
  specKey: 'pf-muted',
  specVal: 'pf-ink',
  th: 'border-b-2 pf-line py-2 pr-4 text-[13px] uppercase tracking-[0.1em] pf-muted font-normal',
  td: 'border-b pf-line py-2.5 pr-4 align-top pf-ink',
  credItem: 'border-l-2 pf-line pl-4',
  pubItem: 'grid grid-cols-[2.25rem_1fr] gap-2',
  pubNum: 'pf-display text-lg pf-accent',
  quote: 'my-2 border-y pf-line py-10 text-center',
  quoteText: 'pf-display mx-auto max-w-3xl text-3xl italic leading-snug pf-ink sm:text-4xl',
  expItem: 'grid gap-1 border-t pf-line pt-5',
  points: 'mt-2 space-y-1.5 list-[square] pl-5 marker:text-[color:var(--accent)]',
};

export default function Editorial({ content }) {
  const { person, highlights = [], sections } = content;
  const [first, ...rest] = person.summary.split(' ');
  const quote = sections.find((s) => s.type === 'quote');
  const body = sections.filter((s) => s !== quote);
  const side = body.filter((s) => s.type === 'skills' || s.type === 'credentials');
  const main = body.filter((s) => !side.includes(s));

  return (
    <div className="pf min-h-full">
      <header className="mx-auto max-w-6xl px-6 pt-8 sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 pf-line pb-3 text-[13px] uppercase tracking-[0.18em] pf-muted">
          <span>Portofolio</span>
          <span>{person.university}</span>
          <span>{person.year}</span>
        </div>
        <h1 className="pf-display mt-10 text-5xl leading-[0.95] tracking-tight pf-ink sm:text-7xl lg:text-8xl">{person.name}</h1>
        <div className="mt-6 grid gap-6 border-b pf-line pb-10 md:grid-cols-[1fr_2fr]">
          <p className="pf-display text-xl italic pf-accent">{person.title}</p>
          <p className="text-lg leading-relaxed pf-ink">
            <span className="pf-display float-left mr-2 mt-1 text-6xl leading-[0.8] pf-accent">{first[0]}</span>
            {first.slice(1)} {rest.join(' ')}
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-12 sm:px-10 lg:grid-cols-[16rem_1fr]">
        <aside className="space-y-10 lg:border-r lg:pf-line lg:pr-8">
          {highlights.length > 0 && (
            <section aria-labelledby="dalam-angka">
              <h2 id="dalam-angka" className={skin.meta}>Dalam angka</h2>
              <dl className="mt-4 space-y-5">
                {highlights.map((h) => (
                  <div key={h.label}>
                    <dt className="sr-only">{h.label}</dt>
                    <dd className="pf-display text-4xl pf-ink">{h.value}</dd>
                    <dd className="mt-1 text-sm pf-muted">{h.label}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          {side.map((s, i) => (
            <section key={i} aria-labelledby={sectionId(s, 'side' + i)}>
              <h2 id={sectionId(s, 'side' + i)} className={skin.meta}>{s.title}</h2>
              <div className="mt-4">
                <SectionBody s={s} skin={{ ...skin, skillGrid: 'space-y-5', credGrid: 'space-y-4' }} />
              </div>
            </section>
          ))}
          <section aria-labelledby="kontak-ed">
            <h2 id="kontak-ed" className={skin.meta}>Kontak</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {contactItems(person).map((c) => (
                <li key={c.label}><a href={c.href} className="break-all underline decoration-1 underline-offset-4 pf-ink">{c.label}</a></li>
              ))}
              {person.location && <li className="pf-muted">{person.location}</li>}
            </ul>
          </section>
        </aside>

        <div className="space-y-16">
          {main.map((s, i) => (
            <section key={i} aria-labelledby={sectionId(s, i)}>
              <h2 id={sectionId(s, i)} className="pf-display mb-6 flex items-baseline gap-4 text-3xl italic pf-ink">
                <span className="text-base not-italic pf-accent">§{i + 1}</span>
                {s.title}
              </h2>
              <SectionBody s={s} skin={skin} />
            </section>
          ))}
        </div>
      </div>

      {quote && (
        <div className="mx-auto max-w-6xl px-6 pb-12 sm:px-10">
          <Quote s={quote} skin={skin} />
        </div>
      )}

      <footer className="mx-auto max-w-6xl px-6 pb-10 sm:px-10">
        <div className="flex flex-wrap justify-between gap-3 border-t-2 pf-line pt-4 text-[13px] uppercase tracking-[0.18em] pf-muted">
          <span>{person.name}</span>
          <span>{person.status}</span>
        </div>
      </footer>
    </div>
  );
}
