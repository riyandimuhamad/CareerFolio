import { Link } from 'react-router-dom';
import TemplateThumb from './TemplateThumb';
import { lookOf, styleById } from '../../data/search';

/** Kartu template di katalog dan di bagian "template serupa". */
export default function TemplateCard({ template: t, paket, compact = false, heading: H = 'h2' }) {
  const look = lookOf(t);
  const style = styleById(look.style);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow hover:shadow-lg">
      <div className="relative border-b border-gray-100">
        <TemplateThumb template={t} />
        <Link to={`/preview/${t.id}`} tabIndex={-1} aria-hidden="true" className="absolute inset-0" />
      </div>
      <div className={compact ? 'flex flex-1 flex-col p-4' : 'flex flex-1 flex-col p-5'}>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-600">{t.major}</p>
        <H className={compact ? 'mt-1 text-base font-bold text-gray-900' : 'mt-1 text-lg font-bold text-gray-900'}>{t.name}</H>
        {!compact && <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-700">{t.desc}</p>}
        {style && (
          <p className="mt-3 flex items-center gap-2 text-xs text-gray-600" title={style.hint}>
            <span className="inline-flex h-3.5 w-6 overflow-hidden rounded-sm ring-1 ring-black/10" aria-hidden="true">
              <span className="flex-1" style={{ background: look.bg }} />
              <span className="flex-1" style={{ background: look.accent }} />
            </span>
            Gaya {style.name}{look.dark ? ' · latar gelap' : ''}
          </p>
        )}
        {!compact && (
          <div className="mt-5 flex gap-2">
            <Link to={`/preview/${t.id}`} className="flex-1 rounded-lg border border-gray-300 px-3 py-2.5 text-center text-sm font-semibold text-gray-900 hover:border-gray-900">
              Preview<span className="sr-only"> {t.name}</span>
            </Link>
            <Link to={`/order?template=${t.id}${paket ? `&paket=${paket}` : ''}`} className="flex-1 rounded-lg bg-gray-900 px-3 py-2.5 text-center text-sm font-semibold text-white hover:bg-gray-800">
              Pesan<span className="sr-only"> {t.name}</span>
            </Link>
          </div>
        )}
        {compact && (
          <Link to={`/preview/${t.id}`} className="mt-3 text-sm font-semibold text-gray-900 underline underline-offset-4">
            Lihat preview<span className="sr-only"> {t.name}</span>
          </Link>
        )}
      </div>
    </article>
  );
}
