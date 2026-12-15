import { Helmet } from 'react-helmet-async';
import { SITE } from '../../lib/site';

const SEO = ({
  title = 'CareerFolio | Portofolio Online Sesuai Jurusanmu',
  description = 'Portofolio online untuk mahasiswa dan fresh graduate, disusun sesuai bahasa jurusanmu: kesehatan, teknik, pertanian, hukum, ekonomi, seni, pendidikan, dan lainnya.',
  path,
  noindex = false,
}) => (
  <Helmet>
    <title>{title}</title>
    <meta name="description" content={description} />
    {noindex && <meta name="robots" content="noindex, nofollow" />}
    {SITE.url && path != null && <link rel="canonical" href={SITE.url + path} />}
    <meta property="og:type" content="website" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:locale" content="id_ID" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
  </Helmet>
);

export default SEO;
