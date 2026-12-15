// Renderer bagian (section) yang dipakai bersama. Setiap gaya memberi "skin" (kelas)
// sendiri dan boleh mengganti renderer tertentu agar karakter desainnya tetap khas.
import { cn } from '../../lib/utils';

const Tags = ({ tags, skin }) =>
  tags?.length ? (
    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Kata kunci">
      {tags.map((t) => <li key={t} className={skin.tag}>{t}</li>)}
    </ul>
  ) : null;

export function Experience({ s, skin }) {
  return (
    <ol className={skin.list ?? 'space-y-8'}>
      {s.items.map((it, i) => (
        <li key={i} className={skin.expItem}>
          <div className={skin.expHead ?? 'flex flex-wrap items-baseline justify-between gap-x-4'}>
            <h3 className={skin.h3}>{it.role}</h3>
            <p className={skin.meta}>{it.when}</p>
          </div>
          <p className={skin.org}>{[it.org, it.place].filter(Boolean).join(' · ')}</p>
          {it.points?.length > 0 && (
            <ul className={skin.points ?? 'mt-3 space-y-1.5 list-disc pl-5'}>
              {it.points.map((p, j) => <li key={j} className={skin.body}>{p}</li>)}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export function Projects({ s, skin }) {
  return (
    <div className={skin.projGrid ?? 'grid gap-6 md:grid-cols-2'}>
      {s.items.map((p, i) => (
        <article key={i} className={skin.card}>
          <p className={skin.meta}>{[p.when, p.role].filter(Boolean).join(' · ')}</p>
          <h3 className={cn(skin.h3, 'mt-1')}>{p.title}</h3>
          <p className={cn(skin.body, 'mt-2')}>{p.summary}</p>
          {p.specs?.length > 0 && (
            <dl className={skin.specs ?? 'mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm'}>
              {p.specs.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className={skin.specKey}>{k}</dt>
                  <dd className={skin.specVal}>{v}</dd>
                </div>
              ))}
            </dl>
          )}
          {p.outcome && <p className={skin.outcome}>{p.outcome}</p>}
          <Tags tags={p.tags} skin={skin} />
        </article>
      ))}
    </div>
  );
}

export function DataTable({ s, skin }) {
  return (
    <div>
      {s.intro && <p className={cn(skin.body, 'mb-4 max-w-3xl')}>{s.intro}</p>}
      <div className={skin.tableWrap ?? 'overflow-x-auto'}>
        <table className={skin.table ?? 'w-full text-left text-sm'}>
          <thead>
            <tr>{s.columns.map((c) => <th key={c} scope="col" className={skin.th}>{c}</th>)}</tr>
          </thead>
          <tbody>
            {s.rows.map((r, i) => (
              <tr key={i} className={skin.tr}>
                {r.map((c, j) => <td key={j} className={skin.td}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {s.note && <p className={cn(skin.meta, 'mt-3')}>{s.note}</p>}
    </div>
  );
}

export function Skills({ s, skin }) {
  return (
    <div className={skin.skillGrid ?? 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3'}>
      {s.groups.map((g) => (
        <div key={g.name}>
          <h3 className={skin.skillHead ?? skin.h4}>{g.name}</h3>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {g.items.map((x) => <li key={x} className={skin.tag}>{x}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function Credentials({ s, skin }) {
  return (
    <ul className={skin.credGrid ?? 'grid gap-3 sm:grid-cols-2'}>
      {s.items.map((c, i) => (
        <li key={i} className={skin.credItem}>
          <p className={skin.h4}>{c.name}</p>
          <p className={skin.meta}>{[c.issuer, c.year].filter(Boolean).join(' · ')}</p>
          {c.note && <p className={cn(skin.body, 'mt-1')}>{c.note}</p>}
        </li>
      ))}
    </ul>
  );
}

export function Publications({ s, skin }) {
  return (
    <ol className={skin.pubList ?? 'space-y-4'}>
      {s.items.map((p, i) => (
        <li key={i} className={skin.pubItem ?? 'grid grid-cols-[2rem_1fr] gap-2'}>
          <span className={skin.pubNum ?? skin.meta}>{String(i + 1).padStart(2, '0')}</span>
          <div>
            <p className={skin.body}>{p.cite}</p>
            <p className={skin.meta}>{[p.venue, p.year].filter(Boolean).join(', ')}{p.note ? ` — ${p.note}` : ''}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Works({ s, skin }) {
  return (
    <ol className={skin.worksList ?? 'divide-y pf-line border-y'}>
      {s.items.map((w, i) => (
        <li key={i} className={skin.workItem ?? 'grid gap-1 py-4 sm:grid-cols-[4rem_1fr_auto] sm:gap-6'}>
          <span className={skin.meta}>{w.year}</span>
          <div>
            <h3 className={skin.h3}>{w.title}</h3>
            <p className={skin.body}>{[w.medium, w.place].filter(Boolean).join(' · ')}</p>
            {w.note && <p className={cn(skin.meta, 'mt-1')}>{w.note}</p>}
          </div>
          {w.role && <span className={skin.meta}>{w.role}</span>}
        </li>
      ))}
    </ol>
  );
}

export function Education({ s, skin }) {
  return (
    <ol className="space-y-5">
      {s.items.map((e, i) => (
        <li key={i} className={skin.eduItem ?? 'grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6'}>
          <p className={skin.meta}>{e.when}</p>
          <div>
            <h3 className={skin.h3}>{e.school}</h3>
            {e.detail && <p className={skin.body}>{e.detail}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Statement({ s, skin }) {
  return (
    <div className={skin.statement ?? 'max-w-3xl space-y-4'}>
      {s.body.map((p, i) => <p key={i} className={skin.lead ?? skin.body}>{p}</p>)}
    </div>
  );
}

export function Quote({ s, skin }) {
  return (
    <figure className={skin.quote}>
      <blockquote className={skin.quoteText}>“{s.text}”</blockquote>
      <figcaption className={skin.quoteBy ?? skin.meta}>
        {s.by}{s.role ? `, ${s.role}` : ''}
      </figcaption>
    </figure>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const RENDERERS = {
  experience: Experience,
  projects: Projects,
  table: DataTable,
  skills: Skills,
  credentials: Credentials,
  publications: Publications,
  works: Works,
  education: Education,
  statement: Statement,
  quote: Quote,
};

export function SectionBody({ s, skin, overrides = {} }) {
  const R = overrides[s.type] || RENDERERS[s.type];
  return R ? <R s={s} skin={skin} /> : null;
}
