import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  priceRange?: string;
}

export function SEO({
  title = "Riad Marrakech - Location de Luxe | Marrakech Modern",
  description = "Découvrez un havre de paix au cœur de la médina de Marrakech. Riad d'exception avec piscine, hamman et service conciergerie haut de gamme.",
  image = "https://votre-domaine.com/images/og-image.jpg",
  url = "https://votre-domaine.com",
  priceRange = "€€€"
}: SEOProps) {
  // Schema.org JSON-LD pour Apartment
  const schemaOrgJSONLD = {
    "@context": "https://schema.org",
    "@type": "Apartment",
    "name": "Riad Marrakech - Luxury Rental",
    "description": description,
    "url": url,
    "image": image,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Marrakech",
      "addressCountry": "MA",
      "addressRegion": "Marrakech-Safi"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "31.6295",
      "longitude": "-7.9811"
    },
    "amenityFeature": [
      {
        "@type": "LocationFeatureSpecification",
        "name": "Piscine privée",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Hamman traditionnel",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "WiFi haut débit",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Climatisation",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Service conciergerie",
        "value": true
      },
      {
        "@type": "LocationFeatureSpecification",
        "name": "Petit-déjeuner inclus",
        "value": true
      }
    ],
    "priceRange": priceRange,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "127"
    }
  };

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content="riad marrakech, location luxe marrakech, villa medina, sejour maroc, airbnb luxe, piscine privée marrakech" />
      
      {/* Open Graph / Facebook / Instagram */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="fr_FR" />
      <meta property="og:site_name" content="Riad Marrakech" />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />
      
      {/* WhatsApp specific */}
      <meta property="og:image:alt" content="Riad de luxe à Marrakech avec piscine" />
      
      {/* Schema.org JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(schemaOrgJSONLD)}
      </script>
      
      {/* Preconnect pour performance */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      
      {/* Favicon */}
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    </Helmet>
  );
}
