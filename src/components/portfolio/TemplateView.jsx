import { Suspense } from 'react';
import PortfolioRenderer from './PortfolioRenderer';
import { LEGACY_COMPONENTS } from '../templates/registry';

/** Tampilkan template apa pun (rancangan awal atau mesin gaya). */
export default function TemplateView({ template }) {
  if (template.kind === 'legacy') {
    const C = LEGACY_COMPONENTS[template.id];
    return (
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <C data={template.content} />
      </Suspense>
    );
  }
  return <PortfolioRenderer template={template} />;
}
