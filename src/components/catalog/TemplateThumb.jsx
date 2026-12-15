import { useEffect, useRef, useState } from 'react';
import TemplateView from '../portfolio/TemplateView';

/**
 * Cuplikan langsung layar pertama template (1280px diperkecil ke lebar kartu).
 * Baru dirender saat kartu mendekati layar agar katalog tetap ringan.
 */
export default function TemplateThumb({ template }) {
  const box = useRef(null);
  const [visible, setVisible] = useState(false);
  const [scale, setScale] = useState(0.25);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { rootMargin: '300px' });
    io.observe(el);
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / 1280));
    ro.observe(el);
    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={box} className="relative aspect-[16/10] overflow-hidden bg-gray-100" aria-hidden="true">
      {visible && (
        <div className="pointer-events-none absolute left-0 top-0 origin-top-left select-none" style={{ width: 1280, height: 800, transform: `scale(${scale})` }} inert="">
          <TemplateView template={template} />
        </div>
      )}
    </div>
  );
}
