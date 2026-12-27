import { business, SITE_URL } from './business';
import { content, type Lang } from './i18n';
import { route, type Page } from './routes';

const BUSINESS_ID = `${SITE_URL}/#business`;
const pageUrl = (lang: Lang, page: Page) => `${SITE_URL}${route(lang, page)}`;

export function baseBusiness(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: business.name,
    description: content[lang].seo.home.description,
    url: SITE_URL,
    telephone: business.phoneE164,
    ...(business.email && { email: business.email }),
    image: `${SITE_URL}/images/bk.jpeg`,
    logo: `${SITE_URL}/images/logo-new.jpg`,
    sameAs: [business.facebookUrl],
    hasMap: business.mapsUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.street,
      postalCode: business.postalCode,
      addressLocality: business.town,
      addressRegion: 'Illes Balears',
      addressCountry: 'ES',
    },
    areaServed: { '@type': 'Place', name: 'Mallorca' },
    priceRange: '€€',
  };
}

export function getWebSiteJsonLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: business.name,
    url: pageUrl(lang, 'home'),
    inLanguage: lang,
    publisher: { '@id': BUSINESS_ID },
  };
}

export function getContactPageJsonLd(lang: Lang) {
  const { title, description } = content[lang].seo.contact;
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: title,
    description,
    url: pageUrl(lang, 'contact'),
    mainEntity: { '@id': BUSINESS_ID },
  };
}

export function getServiceJsonLd(lang: Lang, service: 'birthday' | 'communion' | 'events' | 'rides') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: content[lang].services[service].title,
    description: content[lang].seo[service].description,
    url: pageUrl(lang, service),
    provider: { '@id': BUSINESS_ID },
    areaServed: { '@type': 'Place', name: 'Mallorca' },
  };
}

export function getGalleryJsonLd(lang: Lang, images: { url: string; description: string }[]) {
  const { title, description } = content[lang].seo.gallery;
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: title,
    description,
    url: pageUrl(lang, 'gallery'),
    image: images.map((image) => ({ '@type': 'ImageObject', contentUrl: image.url, description: image.description })),
  };
}
