// Gaya "Terminal": editor kode gelap. Untuk informatika, sistem informasi, sains data,
// teknik komputer, keamanan siber.
import { SectionBody } from '../blocks';
import { contactItems, sectionId, slug } from '../shared';

function Repos({ s, skin }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {s.items.map((p, i) => (
        <article key={i} className="flex flex-col rounded-lg border pf-line pf-paper p-5">
          <p className="pf-mono text-sm pf-accent">{slug(p.title)}/</p>
          <h3 className="mt-1 text-lg font-semibold pf-ink">{p.title}</h3>
          <p className={skin.meta}>{[p.when, p.role].filter(Boolean).join(' · ')}</p>
          <p className="mt-3 text-[15px] leading-relaxed pf-ink">{p.summary}</p>
          {p.specs?.length > 0 && (
            <ul className="pf-mono mt-3 space-y-1 text-xs">
              {p.specs.map(([k, v]) => (
                <li key={k}><span className="pf-muted">{k}:</span> <span className="pf-ink">{v}</span></li>
              ))}
            </ul>
          )}
          {p.outcome && <p className="pf-mono mt-4 text-sm pf-accent">→ {p.outcome}</p>}
          {p.tags?.length > 0 && (
            <ul className="mt-auto flex flex-wrap gap-2 pt-4" aria-label="Teknologi">
              {p.tags.map((t) => <li key={t} className="pf-mono rounded pf-soft-bg px-2 py-0.5 text-xs pf-ink">{t}</li>)}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}

const skin = {
  h3: 'text-lg font-semibold pf-ink',
  h4: 'pf-mono text-sm font-semibold pf-ink',
  meta: 'pf-mono text-xs pf-muted',
  org: 'pf-mono text-sm pf-accent',
  body: 'text-[15px] leading-relaxed pf-ink',
  tag: 'pf-mono rounded pf-soft-bg px-2 py-0.5 text-xs pf-ink',
  tableWrap: 'overflow-x-auto rounded-lg border pf-line pf-paper',
  table: 'pf-mono w-full text-left text-xs',
  th: 'border-b pf-line px-3 py-2 font-semibold pf-muted',
  td: 'border-b pf-line px-3 py-2 align-top pf-ink',
  credItem: 'rounded-lg border pf-line pf-paper p-4',
  expItem: 'grid gap-1 rounded-lg border pf-line pf-paper p-5',
  list: 'space-y-4',
  points: 'mt-2 space-y-1 list-disc pl-5 marker:text-[color:var(--accent)]',
  quote: 'rounded-lg border pf-line pf-paper p-6',
  quoteText: 'leading-relaxed pf-ink',
  skillHead: 'pf-mono text-xs pf-accent',
};

export default function Terminal({ content }) {
  const { person, highlights = [], sections } = content;
  const handle = slug(person.name.split(' ')[0]);
  return (
    <div className="pf min-h-full">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
        <div className="overflow-hidden rounded-xl border pf-line pf-paper">
          <div className="flex items-center gap-2 border-b pf-line px-4 py-3" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[color:var(--line)]" />
            <span className="h-3 w-3 rounded-full bg-[color:var(--line)]" />
            <span className="h-3 w-3 rounded-full bg-[color:var(--line)]" />
            <span className="pf-mono ml-3 text-xs pf-muted">~/{handle}/README.md</span>
          </div>
          <header className="p-6 sm:p-10">
            <p className="pf-mono text-sm pf-muted"><span className="pf-accent">$</span> whoami</p>
            <h1 className="pf-display mt-2 text-4xl font-bold tracking-tight pf-ink sm:text-5xl">{person.name}</h1>
            <p className="pf-mono mt-2 pf-accent">{person.title}</p>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed pf-ink">{person.summary}</p>
            <ul className="pf-mono mt-6 flex flex-wrap gap-x-6 gap-y-1 text-sm">
              <li className="pf-muted">{person.university}</li>
              <li className="pf-muted">{person.year}</li>
              <li className="pf-ink">● {person.status}</li>
            </ul>
          </header>
          {highlights.length > 0 && (
            <dl className="grid grid-cols-2 border-t pf-line md:grid-cols-4">
              {highlights.map((h) => (
                <div key={h.label} className="flex flex-col-reverse border-r pf-line p-5 last:border-r-0">
                  <dt className="pf-mono mt-1 text-xs pf-muted">{h.label}</dt>
                  <dd className="text-2xl font-bold pf-ink">{h.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="mt-12 space-y-12">
          {sections.map((s, i) => (
            <section key={i} aria-labelledby={`${sectionId(s, i)}-h`}>
              {s.title && (
                <h2 id={`${sectionId(s, i)}-h`} className="pf-mono mb-5 text-sm pf-ink">
                  <span className="pf-accent">##</span> {s.title}
                </h2>
              )}
              <SectionBody s={s} skin={skin} overrides={{ projects: Repos }} />
            </section>
          ))}
        </div>

        <footer className="pf-mono mt-16 border-t pf-line pt-6 text-sm">
          <p className="pf-muted"><span className="pf-accent">$</span> contact --list</p>
          <ul className="mt-2 space-y-1">
            {contactItems(person).map((c) => (
              <li key={c.label}><a href={c.href} className="underline underline-offset-4 pf-ink">{c.label}</a></li>
            ))}
          </ul>
        </footer>
      </div>
    </div>
  );
}
