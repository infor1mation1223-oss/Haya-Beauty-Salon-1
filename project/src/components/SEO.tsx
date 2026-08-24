import { Helmet } from 'react-helmet-async';
import { siteConfig } from '@/data/siteConfig';

type SEOProps = {
  title: string;
  description: string;
  path?: string;
  image?: string;
};

const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://hayabeautysalon.pk';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  name: siteConfig.name,
  telephone: siteConfig.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.address.line1,
    addressLocality: 'Karachi',
    addressRegion: 'Baldia Town',
    postalCode: '75760',
    addressCountry: 'PK',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: siteConfig.rating,
    reviewCount: siteConfig.reviewCount,
  },
  sameAs: [siteConfig.youtube],
  url: baseUrl,
};

export default function SEO({ title, description, path = '', image }: SEOProps) {
  const fullUrl = `${baseUrl}${path}`;
  const ogImage = image || 'https://images.pexels.com/photos/13068377/pexels-photo-13068377.jpeg?auto=compress&cs=tinysrgb&h=630&w=1200';

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={siteConfig.name} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(jsonLd)}
      </script>
    </Helmet>
  );
}
