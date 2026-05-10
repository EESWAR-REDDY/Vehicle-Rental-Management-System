import { Helmet } from 'react-helmet-async';

/** Sets document title and meta description for basic SEO. */
export function SEOHead({ title, description }) {
  const fullTitle = title.includes('DriveEasy') ? title : `${title} | DriveEasy`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
    </Helmet>
  );
}
