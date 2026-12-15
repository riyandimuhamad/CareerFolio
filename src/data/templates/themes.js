// Tema = gaya tata letak + palet + pasangan huruf. Kontras diuji oleh scripts/check-themes.mjs
// (teks utama >= 7:1, teks sekunder & aksen >= 4.5:1 di atas latar, paper, dan soft).

const F = {
  fraunces: { display: 'Fraunces', displayQuery: 'Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700', displayFallback: 'serif' },
  newsreader: { display: 'Newsreader', displayQuery: 'Newsreader:opsz,wght@6..72,400;6..72,600', displayFallback: 'serif' },
  playfair: { display: 'Playfair Display', displayQuery: 'Playfair Display:wght@400;600;700', displayFallback: 'serif' },
  cormorant: { display: 'Cormorant Garamond', displayQuery: 'Cormorant Garamond:wght@400;500;600', displayFallback: 'serif' },
  garamond: { display: 'EB Garamond', displayQuery: 'EB Garamond:wght@400;500;600', displayFallback: 'serif' },
  literata: { display: 'Literata', displayQuery: 'Literata:opsz,wght@7..72,400;7..72,600', displayFallback: 'serif' },
  dmserif: { display: 'DM Serif Display', displayQuery: 'DM Serif Display', displayFallback: 'serif' },
  jakarta: { display: 'Plus Jakarta Sans', displayQuery: 'Plus Jakarta Sans:wght@400;600;700', displayFallback: 'sans-serif' },
  manrope: { display: 'Manrope', displayQuery: 'Manrope:wght@400;600;700', displayFallback: 'sans-serif' },
  archivo: { display: 'Archivo', displayQuery: 'Archivo:wght@500;700;800', displayFallback: 'sans-serif' },
  spacegrotesk: { display: 'Space Grotesk', displayQuery: 'Space Grotesk:wght@400;500;700', displayFallback: 'sans-serif' },
  syne: { display: 'Syne', displayQuery: 'Syne:wght@600;700;800', displayFallback: 'sans-serif' },
  bricolage: { display: 'Bricolage Grotesque', displayQuery: 'Bricolage Grotesque:opsz,wght@12..96,500;12..96,700', displayFallback: 'sans-serif' },
  barlowCond: { display: 'Barlow Condensed', displayQuery: 'Barlow Condensed:wght@500;700', displayFallback: 'sans-serif' },
  plexSans: { display: 'IBM Plex Sans', displayQuery: 'IBM Plex Sans:wght@400;600;700', displayFallback: 'sans-serif' },
  fredoka: { display: 'Fredoka', displayQuery: 'Fredoka:wght@500;600', displayFallback: 'sans-serif' },
};

const body = (name, q) => ({ body: name, bodyQuery: q });
const B = {
  sourceSans: body('Source Sans 3', 'Source Sans 3:wght@400;600'),
  inter: body('Inter', 'Inter:wght@400;500;600'),
  jakarta: body('Plus Jakarta Sans', 'Plus Jakarta Sans:wght@400;500;600'),
  plex: body('IBM Plex Sans', 'IBM Plex Sans:wght@400;500;600'),
  dmsans: body('DM Sans', 'DM Sans:opsz,wght@9..40,400;9..40,500;9..40,600'),
  worksans: body('Work Sans', 'Work Sans:wght@400;500;600'),
  nunitoSans: body('Nunito Sans', 'Nunito Sans:wght@400;600'),
  publicSans: body('Public Sans', 'Public Sans:wght@400;500;600'),
  lora: body('Lora', 'Lora:wght@400;500;600'),
  sourceSerif: body('Source Serif 4', 'Source Serif 4:opsz,wght@8..60,400;8..60,600'),
};
const mono = (name, q) => ({ mono: name, monoQuery: q });
const M = {
  plexMono: mono('IBM Plex Mono', 'IBM Plex Mono:wght@400;600'),
  jetbrains: mono('JetBrains Mono', 'JetBrains Mono:wght@400;600'),
  spaceMono: mono('Space Mono', 'Space Mono:wght@400;700'),
  dmMono: mono('DM Mono', 'DM Mono:wght@400;500'),
};

const t = (style, fonts, palette) => ({ style, fonts, palette });

export const THEMES = {
  // ---------- Klinis (kesehatan) ----------
  'klinis-teal': t('clinical', { ...F.jakarta, ...B.jakarta }, { bg: '#F4F8F7', paper: '#FFFFFF', soft: '#E1F0ED', ink: '#10231F', muted: '#4A5E59', accent: '#0F6B5F', onAccent: '#FFFFFF', line: '#D3E2DE' }),
  'klinis-biru': t('clinical', { ...F.manrope, ...B.inter }, { bg: '#F5F7FB', paper: '#FFFFFF', soft: '#E3EAF6', ink: '#111A2C', muted: '#4B5670', accent: '#1F4F9E', onAccent: '#FFFFFF', line: '#D6DEEC' }),
  'klinis-plum': t('clinical', { ...F.newsreader, ...B.sourceSans }, { bg: '#FAF6F8', paper: '#FFFFFF', soft: '#F1E4EB', ink: '#24131C', muted: '#62505A', accent: '#8A2F5E', onAccent: '#FFFFFF', line: '#E7D6DF' }),
  'klinis-hijau': t('clinical', { ...F.jakarta, ...B.dmsans }, { bg: '#F6F8F2', paper: '#FFFFFF', soft: '#E6EEDB', ink: '#18220F', muted: '#535E48', accent: '#3E6B1F', onAccent: '#FFFFFF', line: '#DAE3CF' }),
  'klinis-gigi': t('clinical', { ...F.manrope, ...B.dmsans }, { bg: '#F7F7FA', paper: '#FFFFFF', soft: '#E8E8F3', ink: '#16162A', muted: '#53536B', accent: '#4A3FA0', onAccent: '#FFFFFF', line: '#DDDDEA' }),

  // ---------- Komunitas ----------
  'komunitas-jingga': t('community', { ...F.fraunces, ...B.dmsans }, { bg: '#FFF8F1', paper: '#FFFFFF', soft: '#FBE6D3', ink: '#2A1A0E', muted: '#65503F', accent: '#A4470F', onAccent: '#FFFFFF', line: '#F0DCCB' }),
  'komunitas-hijau': t('community', { ...F.bricolage, ...B.nunitoSans }, { bg: '#F5F8F1', paper: '#FFFFFF', soft: '#E1EDD5', ink: '#17230E', muted: '#4F5D44', accent: '#3C6E1E', onAccent: '#FFFFFF', line: '#D9E5CC' }),
  'komunitas-biru': t('community', { ...F.fredoka, ...B.nunitoSans }, { bg: '#F3F7FC', paper: '#FFFFFF', soft: '#DCE8F7', ink: '#0F1C2E', muted: '#4A5970', accent: '#1D5BA6', onAccent: '#FFFFFF', line: '#D3E0F0' }),
  'komunitas-mawar': t('community', { ...F.dmserif, ...B.dmsans }, { bg: '#FCF6F5', paper: '#FFFFFF', soft: '#F6E1DE', ink: '#2B1513', muted: '#674E4B', accent: '#A3362C', onAccent: '#FFFFFF', line: '#EED8D5' }),
  'komunitas-zaitun': t('community', { ...F.literata, ...B.sourceSans }, { bg: '#F8F7F0', paper: '#FFFFFF', soft: '#ECEAD7', ink: '#22200F', muted: '#5C5944', accent: '#5E5A12', onAccent: '#FFFFFF', line: '#E2DFC9' }),

  // ---------- Blueprint (teknik) ----------
  'blueprint-navy': t('blueprint', { ...F.barlowCond, ...B.plex, ...M.plexMono }, { bg: '#0E1B33', paper: '#12223F', soft: '#1A2E52', ink: '#E8EEF8', muted: '#A7B6CF', accent: '#FFB547', onAccent: '#1A1205', line: '#2E4570', grid: 'rgba(140,170,220,0.14)', gridFine: 'rgba(140,170,220,0.06)' }),
  'blueprint-kertas': t('blueprint', { ...F.archivo, ...B.plex, ...M.plexMono }, { bg: '#EEF2F6', paper: '#FFFFFF', soft: '#E1E8F0', ink: '#0F1A26', muted: '#4A5867', accent: '#B4410F', onAccent: '#FFFFFF', line: '#B9C6D3', grid: 'rgba(30,70,120,0.10)', gridFine: 'rgba(30,70,120,0.045)' }),
  'blueprint-arang': t('blueprint', { ...F.barlowCond, ...B.inter, ...M.jetbrains }, { bg: '#16181B', paper: '#1D2024', soft: '#262A30', ink: '#ECEEF0', muted: '#A9AFB7', accent: '#F2C230', onAccent: '#1A1400', line: '#3A3F46', grid: 'rgba(255,255,255,0.07)', gridFine: 'rgba(255,255,255,0.03)' }),
  'blueprint-tembaga': t('blueprint', { ...F.archivo, ...B.inter, ...M.dmMono }, { bg: '#F4F1EC', paper: '#FFFFFF', soft: '#EAE3D9', ink: '#1C1712', muted: '#5B5248', accent: '#8C3B12', onAccent: '#FFFFFF', line: '#CFC4B5', grid: 'rgba(120,70,20,0.09)', gridFine: 'rgba(120,70,20,0.04)' }),
  'blueprint-hijau': t('blueprint', { ...F.barlowCond, ...B.plex, ...M.plexMono }, { bg: '#0F2620', paper: '#132E27', soft: '#1A3A31', ink: '#E6F2EE', muted: '#A2C0B6', accent: '#7FE0B8', onAccent: '#082018', line: '#2D5247', grid: 'rgba(140,220,190,0.12)', gridFine: 'rgba(140,220,190,0.05)' }),

  // ---------- Jurnal lapangan ----------
  'lapangan-tanah': t('field', { ...F.literata, ...B.sourceSans, ...M.plexMono }, { bg: '#F3EEE3', paper: '#FFFDF8', soft: '#E8DFCC', ink: '#241D12', muted: '#5F5442', accent: '#6E4A12', onAccent: '#FFFFFF', line: '#D2C5AC', rule: 'rgba(110,74,18,0.08)' }),
  'lapangan-hutan': t('field', { ...F.fraunces, ...B.sourceSans, ...M.dmMono }, { bg: '#EEF1E8', paper: '#FCFDF9', soft: '#DFE5D3', ink: '#17210F', muted: '#4E5A42', accent: '#2F5E1C', onAccent: '#FFFFFF', line: '#C6D0B5', rule: 'rgba(47,94,28,0.08)' }),
  'lapangan-laut': t('field', { ...F.newsreader, ...B.publicSans, ...M.plexMono }, { bg: '#ECF2F3', paper: '#FBFDFD', soft: '#D8E5E8', ink: '#0E2025', muted: '#475C62', accent: '#0F5868', onAccent: '#FFFFFF', line: '#BFD2D6', rule: 'rgba(15,88,104,0.08)' }),
  'lapangan-padi': t('field', { ...F.literata, ...B.worksans, ...M.spaceMono }, { bg: '#F6F2DF', paper: '#FFFDF4', soft: '#ECE5C3', ink: '#221F0B', muted: '#5C5636', accent: '#6B5A00', onAccent: '#FFFFFF', line: '#D9CF9F', rule: 'rgba(107,90,0,0.09)' }),
  'lapangan-batu': t('field', { ...F.garamond, ...B.sourceSans, ...M.plexMono }, { bg: '#EFEDEA', paper: '#FCFBFA', soft: '#E2DED8', ink: '#1E1B18', muted: '#58524B', accent: '#7A3A1D', onAccent: '#FFFFFF', line: '#CBC4BA', rule: 'rgba(122,58,29,0.07)' }),

  // ---------- Metrik ----------
  'metrik-navy': t('metrics', { ...F.manrope, ...B.inter }, { bg: '#F5F6F8', paper: '#FFFFFF', soft: '#E7EAF0', ink: '#0D1526', muted: '#4D586B', accent: '#1B4FA0', onAccent: '#FFFFFF', line: '#DDE1E8' }),
  'metrik-zamrud': t('metrics', { ...F.jakarta, ...B.inter }, { bg: '#F4F7F5', paper: '#FFFFFF', soft: '#E1ECE6', ink: '#0E1F17', muted: '#4A5C53', accent: '#0C6B45', onAccent: '#FFFFFF', line: '#D6E2DB' }),
  'metrik-emas': t('metrics', { ...F.manrope, ...B.inter }, { bg: '#111317', paper: '#181B21', soft: '#22262E', ink: '#EEF0F3', muted: '#A9B0BC', accent: '#E9B949', onAccent: '#1A1300', line: '#2E333D' }),
  'metrik-anggur': t('metrics', { ...F.plexSans, ...B.plex }, { bg: '#F7F5F8', paper: '#FFFFFF', soft: '#ECE6EF', ink: '#1C1222', muted: '#5A4F61', accent: '#6B2C86', onAccent: '#FFFFFF', line: '#E2DAE6' }),
  'metrik-baja': t('metrics', { ...F.spacegrotesk, ...B.inter }, { bg: '#F3F4F4', paper: '#FFFFFF', soft: '#E4E7E8', ink: '#121617', muted: '#4F5759', accent: '#0F5C73', onAccent: '#FFFFFF', line: '#D7DCDD' }),

  // ---------- Editorial ----------
  'editorial-krem': t('editorial', { ...F.playfair, ...B.sourceSerif }, { bg: '#F7F2E8', paper: '#FFFCF5', soft: '#EDE4D2', ink: '#1C1712', muted: '#5D5345', accent: '#8A1C1C', onAccent: '#FFFFFF', line: '#CDBFA6' }),
  'editorial-navy': t('editorial', { ...F.fraunces, ...B.sourceSans }, { bg: '#F5F4F0', paper: '#FFFFFF', soft: '#E7E5DD', ink: '#0F1A2E', muted: '#4F5666', accent: '#1F3A6E', onAccent: '#FFFFFF', line: '#CFCBBE' }),
  'editorial-hijau': t('editorial', { ...F.newsreader, ...B.sourceSans }, { bg: '#F2F2EB', paper: '#FFFFFF', soft: '#E3E4D8', ink: '#16190F', muted: '#535846', accent: '#2E5A2A', onAccent: '#FFFFFF', line: '#C9CBB8' }),
  'editorial-tinta': t('editorial', { ...F.cormorant, ...B.lora }, { bg: '#FBFAF7', paper: '#FFFFFF', soft: '#EFEDE6', ink: '#141414', muted: '#555149', accent: '#6E2A12', onAccent: '#FFFFFF', line: '#D4D0C4' }),
  'editorial-malam': t('editorial', { ...F.playfair, ...B.sourceSans }, { bg: '#13161C', paper: '#191D24', soft: '#222731', ink: '#EEEAE0', muted: '#B0AA9C', accent: '#D9B25F', onAccent: '#191300', line: '#3A3F4A' }),

  // ---------- Akademik ----------
  'akademik-klasik': t('academic', { ...F.garamond, ...B.sourceSerif }, { bg: '#FFFFFF', paper: '#FFFFFF', soft: '#F1F1EE', ink: '#151515', muted: '#55524C', accent: '#7A1F1F', onAccent: '#FFFFFF', line: '#D9D6CF' }),
  'akademik-biru': t('academic', { ...F.newsreader, ...B.sourceSans }, { bg: '#FBFCFD', paper: '#FFFFFF', soft: '#EEF1F5', ink: '#111827', muted: '#4D5563', accent: '#1D4E89', onAccent: '#FFFFFF', line: '#D7DCE3' }),
  'akademik-hijau': t('academic', { ...F.literata, ...B.sourceSans }, { bg: '#FCFCFA', paper: '#FFFFFF', soft: '#EFF1EA', ink: '#141A12', muted: '#50584A', accent: '#2C5E3A', onAccent: '#FFFFFF', line: '#D7DBD0' }),

  // ---------- Studio ----------
  'studio-merah': t('studio', { ...F.syne, ...B.worksans }, { bg: '#F4F1EA', paper: '#FFFFFF', soft: '#E5DFD2', ink: '#111111', muted: '#55524B', accent: '#A82D15', onAccent: '#FFFFFF', line: '#CFC8B9' }),
  'studio-biru': t('studio', { ...F.bricolage, ...B.dmsans }, { bg: '#F2F2F0', paper: '#FFFFFF', soft: '#DFE3EA', ink: '#0B0D12', muted: '#4F535C', accent: '#2343C4', onAccent: '#FFFFFF', line: '#CACDD3' }),
  'studio-hitam': t('studio', { ...F.spacegrotesk, ...B.inter }, { bg: '#0E0E0E', paper: '#161616', soft: '#232323', ink: '#F2F0EB', muted: '#A9A59C', accent: '#E8FF5A', onAccent: '#121400', line: '#333333' }),
  'studio-terakota': t('studio', { ...F.dmserif, ...B.dmsans }, { bg: '#F6EEE6', paper: '#FFFFFF', soft: '#EDDCCB', ink: '#21140C', muted: '#5F4E42', accent: '#9C3D17', onAccent: '#FFFFFF', line: '#D9C6B3' }),
  'studio-hijau': t('studio', { ...F.syne, ...B.worksans }, { bg: '#EFF1EA', paper: '#FFFFFF', soft: '#DCE2D2', ink: '#0F140C', muted: '#4D5546', accent: '#2C6B2F', onAccent: '#FFFFFF', line: '#C7CFBB' }),

  // ---------- Swiss ----------
  'swiss-merah': t('swiss', { ...F.archivo, ...B.inter }, { bg: '#FFFFFF', paper: '#FFFFFF', soft: '#F2F2F2', ink: '#0A0A0A', muted: '#525252', accent: '#C8102E', onAccent: '#FFFFFF', line: '#D4D4D4' }),
  'swiss-biru': t('swiss', { ...F.archivo, ...B.inter }, { bg: '#FAFAF8', paper: '#FFFFFF', soft: '#EFEFEC', ink: '#0B0F19', muted: '#4D5361', accent: '#0047AB', onAccent: '#FFFFFF', line: '#D5D6D2' }),
  'swiss-hijau': t('swiss', { ...F.spacegrotesk, ...B.inter }, { bg: '#F7F8F6', paper: '#FFFFFF', soft: '#EBEEE9', ink: '#0C120D', muted: '#4D564F', accent: '#00704A', onAccent: '#FFFFFF', line: '#D3D9D4' }),
  'swiss-jingga': t('swiss', { ...F.archivo, ...B.publicSans }, { bg: '#FFFFFF', paper: '#FFFFFF', soft: '#F4F1EE', ink: '#111111', muted: '#545454', accent: '#B33F00', onAccent: '#FFFFFF', line: '#D6D3CF' }),

  // ---------- Panggung ----------
  'panggung-emas': t('stage', { ...F.cormorant, ...B.worksans }, { bg: '#0F0D0C', paper: '#171412', soft: '#2A221B', ink: '#F3ECE2', muted: '#B8AC9C', accent: '#D9AE5F', onAccent: '#1A1205', line: '#3A322A' }),
  'panggung-merah': t('stage', { ...F.playfair, ...B.worksans }, { bg: '#140B0D', paper: '#1C1013', soft: '#3A161D', ink: '#F5EAEA', muted: '#C2A9AC', accent: '#F07A86', onAccent: '#1F070A', line: '#43262B' }),
  'panggung-biru': t('stage', { ...F.cormorant, ...B.dmsans }, { bg: '#0B0F18', paper: '#111725', soft: '#1A2540', ink: '#E9EEF7', muted: '#A7B2C6', accent: '#8FB5FF', onAccent: '#08142B', line: '#2A3550' }),

  // ---------- Terminal ----------
  'terminal-malam': t('terminal', { ...F.spacegrotesk, ...B.inter, ...M.jetbrains }, { bg: '#0D1117', paper: '#141A23', soft: '#1E2633', ink: '#E6EDF3', muted: '#9DA9B8', accent: '#56D364', onAccent: '#04140A', line: '#2B3442' }),
  'terminal-terang': t('terminal', { ...F.spacegrotesk, ...B.inter, ...M.jetbrains }, { bg: '#F6F8FA', paper: '#FFFFFF', soft: '#EAEEF2', ink: '#1F2328', muted: '#57606A', accent: '#0A6B3C', onAccent: '#FFFFFF', line: '#D0D7DE' }),
  'terminal-ungu': t('terminal', { ...F.syne, ...B.inter, ...M.spaceMono }, { bg: '#12101C', paper: '#191626', soft: '#251F38', ink: '#ECE8F7', muted: '#A9A2C2', accent: '#C3A6FF', onAccent: '#160B33', line: '#332C4A' }),
  'terminal-kuning': t('terminal', { ...F.plexSans, ...B.plex, ...M.plexMono }, { bg: '#FBFAF4', paper: '#FFFFFF', soft: '#F1EEDD', ink: '#1A1907', muted: '#59573F', accent: '#7A5B00', onAccent: '#FFFFFF', line: '#DEDAC2' }),

  // ---------- Tambahan ----------
  'klinis-langit': t('clinical', { ...F.plexSans, ...B.plex }, { bg: '#F3F8FB', paper: '#FFFFFF', soft: '#DDEDF6', ink: '#0E1E29', muted: '#475B68', accent: '#0B5E86', onAccent: '#FFFFFF', line: '#D0E2EC' }),
  'klinis-karang': t('clinical', { ...F.fraunces, ...B.dmsans }, { bg: '#FBF7F4', paper: '#FFFFFF', soft: '#F4E5DC', ink: '#24160F', muted: '#5F4E44', accent: '#9A3F1C', onAccent: '#FFFFFF', line: '#EAD9CE' }),
  'komunitas-ungu': t('community', { ...F.bricolage, ...B.dmsans }, { bg: '#F8F6FC', paper: '#FFFFFF', soft: '#E9E3F6', ink: '#1C1530', muted: '#564E6B', accent: '#5B3A9E', onAccent: '#FFFFFF', line: '#DED7EE' }),
  'komunitas-toska': t('community', { ...F.fredoka, ...B.nunitoSans }, { bg: '#F2F9F8', paper: '#FFFFFF', soft: '#D8EFEC', ink: '#0E2422', muted: '#46605C', accent: '#0D6E66', onAccent: '#FFFFFF', line: '#CDE6E2' }),
  'blueprint-merah': t('blueprint', { ...F.barlowCond, ...B.plex, ...M.plexMono }, { bg: '#F7F3EE', paper: '#FFFDF9', soft: '#EEE5DA', ink: '#1B140E', muted: '#5A4F45', accent: '#A3291B', onAccent: '#FFFFFF', line: '#D9CCBD', grid: 'rgba(163,41,27,0.10)', gridFine: 'rgba(163,41,27,0.04)' }),
  'lapangan-kopi': t('field', { ...F.literata, ...B.sourceSans, ...M.plexMono }, { bg: '#F3EDE4', paper: '#FBF8F2', soft: '#E7DCCB', ink: '#211710', muted: '#5C4C3E', accent: '#7A4517', onAccent: '#FFFFFF', line: '#D6C7B2', rule: 'rgba(122,69,23,0.08)' }),
  'lapangan-sungai': t('field', { ...F.newsreader, ...B.publicSans, ...M.plexMono }, { bg: '#EEF2EF', paper: '#F9FBF9', soft: '#DCE6DF', ink: '#101C16', muted: '#475A50', accent: '#1F5E46', onAccent: '#FFFFFF', line: '#C9D7CE', rule: 'rgba(31,94,70,0.08)' }),
  'metrik-teal': t('metrics', { ...F.manrope, ...B.inter }, { bg: '#F4F7F7', paper: '#FFFFFF', soft: '#E0ECEC', ink: '#0F1E1F', muted: '#4A5B5C', accent: '#0E6466', onAccent: '#FFFFFF', line: '#D3E0E0' }),
  'editorial-bata': t('editorial', { ...F.playfair, ...B.lora }, { bg: '#FAF5EF', paper: '#FFFFFF', soft: '#F1E6D9', ink: '#1E140E', muted: '#5D4E42', accent: '#9C3D1E', onAccent: '#FFFFFF', line: '#E3D5C5' }),
  'akademik-merah': t('academic', { ...F.garamond, ...B.sourceSerif }, { bg: '#FCFAF7', paper: '#FFFFFF', soft: '#F3ECE4', ink: '#1C1512', muted: '#5A4E47', accent: '#8B1E2B', onAccent: '#FFFFFF', line: '#E5DBD1' }),
  'studio-kuning': t('studio', { ...F.syne, ...B.dmsans }, { bg: '#FBF6E6', paper: '#FFFDF5', soft: '#F2E6BE', ink: '#1A1505', muted: '#575034', accent: '#6E4F00', onAccent: '#FFFFFF', line: '#E2D5A8' }),
  'studio-ungu': t('studio', { ...F.dmserif, ...B.dmsans }, { bg: '#F6F3F9', paper: '#FFFFFF', soft: '#E6DDF0', ink: '#1A1225', muted: '#554A63', accent: '#5E2F8C', onAccent: '#FFFFFF', line: '#DCD1E8' }),
  'swiss-ungu': t('swiss', { ...F.spacegrotesk, ...B.inter }, { bg: '#FFFFFF', paper: '#FFFFFF', soft: '#F2F0F6', ink: '#0E0B14', muted: '#524D5C', accent: '#5B2BB5', onAccent: '#FFFFFF', line: '#D6D2DD' }),
  'panggung-hijau': t('stage', { ...F.playfair, ...B.worksans }, { bg: '#0C110E', paper: '#121915', soft: '#1C2A22', ink: '#EAF2EC', muted: '#A6B8AC', accent: '#7FD3A2', onAccent: '#06180D', line: '#2A3A31' }),
  'terminal-biru': t('terminal', { ...F.plexSans, ...B.plex, ...M.jetbrains }, { bg: '#0B1220', paper: '#111A2C', soft: '#1A2640', ink: '#E5ECF6', muted: '#9FB0C8', accent: '#6CB8FF', onAccent: '#04142A', line: '#28364F' }),
};
