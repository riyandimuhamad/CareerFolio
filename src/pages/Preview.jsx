import { useEffect, useState } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Monitor, Smartphone } from 'lucide-react';
import SEO from '../components/common/SEO';
import TemplateView from '../components/portfolio/TemplateView';
import { templateById } from '../data/templates';
import { similarTemplates } from '../data/search';
import TemplateCard from '../components/catalog/TemplateCard';
import { categoryById } from '../data/catalog';
import { track } from '../lib/track';
import { cn } from '../lib/utils';

const Preview = () => {
  const { id } = useParams();
  const template = templateById(id);
  const [device, setDevice] = useState('desktop');
  const [params] = useSearchParams();
  const framed = params.get('frame') === '1';

  useEffect(() => {
    if (template && !framed) track('preview', template.id);
  }, [template, framed]);

  if (!template) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 px-4 text-center">
        <SEO title="Template tidak ditemukan | CareerFolio" noindex />
        <h1 className="text-2xl font-bold text-gray-900">Template tidak ditemukan</h1>
        <p className="text-gray-700">Mungkin tautannya keliru atau template sudah diganti.</p>
        <Link to="/catalog" className="rounded-lg bg-gray-900 px-5 py-3 font-semibold text-white">Buka katalog</Link>
      </div>
    );
  }

  const category = categoryById(template.category);

  // Mode bingkai (dipakai iframe tampilan ponsel): hanya template.
  if (framed) return <TemplateView template={template} />;

  return (
    <div className="flex min-h-screen flex-col bg-gray-200">
      <SEO title={`${template.name} · ${template.major} | CareerFolio`} description={template.desc} path={`/preview/${template.id}`} />
      <div className="sticky top-0 z-50 bg-gray-900 text-white shadow-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4">
          <Link to={`/catalog?rumpun=${template.category}`} className="flex items-center gap-2 text-sm text-gray-200 hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> <span className="hidden sm:inline">Katalog</span>
          </Link>
          <div className="min-w-0 text-center">
            <p className="truncate text-sm font-semibold">{template.name}</p>
            <p className="truncate text-xs text-gray-300">{template.major} · {category?.short}</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden rounded-lg bg-white/10 p-0.5 md:flex" role="group" aria-label="Ukuran layar">
              <button type="button" onClick={() => setDevice('desktop')} aria-pressed={device === 'desktop'} className={cn('rounded-md p-2', device === 'desktop' && 'bg-white text-gray-900')} aria-label="Tampilan desktop">
                <Monitor className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => setDevice('mobile')} aria-pressed={device === 'mobile'} className={cn('rounded-md p-2', device === 'mobile' && 'bg-white text-gray-900')} aria-label="Tampilan ponsel">
                <Smartphone className="h-4 w-4" />
              </button>
            </div>
            <Link to={`/order?template=${template.id}`} className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-100 sm:px-4">
              Pakai template ini
            </Link>
          </div>
        </div>
      </div>

      <p className="bg-amber-50 px-4 py-2 text-center text-xs text-amber-900">
        Semua nama, angka, dan pengalaman di preview ini adalah contoh fiktif. Portofoliomu diisi dengan datamu sendiri.
      </p>

      <div className="flex flex-1 justify-center p-0 md:p-6">
        {device === 'mobile' ? (
          <iframe title={`Preview ponsel ${template.name}`} src={`/preview/${template.id}?frame=1`} className="h-[780px] w-[390px] rounded-[2rem] border-8 border-gray-900 bg-white shadow-2xl" />
        ) : (
          <div className="w-full max-w-[1280px] overflow-hidden bg-white shadow-xl md:rounded-xl">
            <TemplateView template={template} />
          </div>
        )}
      </div>

      <section className="border-t border-gray-300 bg-gray-50 px-4 py-12" aria-labelledby="serupa">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="serupa" className="text-2xl font-bold text-gray-900">Template lain untuk {category?.short}</h2>
              <p className="mt-1 text-gray-700">Gaya berbeda, isi sama-sama ditulis untuk rumpun ini.</p>
            </div>
            <Link to={`/catalog?rumpun=${template.category}`} className="text-sm font-semibold text-gray-900 underline underline-offset-4">
              Lihat semua {category?.short}
            </Link>
          </div>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similarTemplates(template).map((t) => (
              <li key={t.id}><TemplateCard template={t} compact heading="h3" /></li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Preview;
