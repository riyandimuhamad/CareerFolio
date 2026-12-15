// Komponen template rancangan awal (JSX buatan tangan), dimuat saat dibutuhkan.
import { lazy } from 'react';

export const LEGACY_COMPONENTS = {
  'health-1': lazy(() => import('./kesehatan/HealthBasic')),
  'health-2': lazy(() => import('./kesehatan/HealthTwo')),
  'health-3': lazy(() => import('./kesehatan/HealthThree')),
  'agro-1': lazy(() => import('./pertanian/AgroOne')),
  'agro-2': lazy(() => import('./pertanian/AgroTwo')),
  'agro-3': lazy(() => import('./pertanian/AgroThree')),
  'tech-1': lazy(() => import('./teknik/TechOne')),
  'tech-2': lazy(() => import('./teknik/TechTwo')),
  'tech-3': lazy(() => import('./teknik/TechThree')),
  'tech-mech': lazy(() => import('./teknik/TechCivil')),
  'law-prac': lazy(() => import('./hukum/LawPrac')),
  'biz-fin': lazy(() => import('./ekonomi/BizFin')),
};
