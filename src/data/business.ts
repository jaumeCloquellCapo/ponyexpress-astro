/**
 * Datos del negocio en un único sitio. Si un dato es `null`, la web no lo muestra.
 * Antes de publicar: completar titular, NIF y email, que el aviso legal necesita.
 */
export const SITE_URL = 'https://ponyexpressmallorca.com';

interface Business {
  name: string;
  phoneDisplay: string;
  phoneE164: string;
  whatsapp: string;
  street: string;
  postalCode: string;
  town: string;
  mapsUrl: string;
  mapsEmbedUrl: string;
  facebookUrl: string;
  /** Nombre y apellidos o razón social del titular */
  legalName: string | null;
  taxId: string | null;
  email: string | null;
  /** Texto libre por idioma, p. ej. { es: 'Todos los días, 17:00–21:00', en: 'Every day, 5–9 pm' } */
  hours: { es: string; en: string } | null;
}

export const business: Business = {
  name: 'Pony Express Mallorca',
  phoneDisplay: '619 86 18 80',
  phoneE164: '+34619861880',
  whatsapp: '34619861880',
  street: 'Ma-3413, km 2,8',
  postalCode: '07458',
  town: 'Can Picafort',
  mapsUrl: 'https://www.google.com/maps?cid=5053241670975546972',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12269.700790505562!2d3.1516558!3d39.7525608!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x4620b886cab2e65c!2sponyexpressmallorca!5e0!3m2!1sen!2ses!4v1620913968567!5m2!1sen!2ses',
  facebookUrl: 'https://www.facebook.com/ponyexpressmallorca/',
  legalName: null,
  taxId: null,
  email: null,
  hours: null,
};

export const fullAddress = `${business.street}, ${business.postalCode} ${business.town}, Mallorca`;

export function whatsappUrl(message: string): string {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}
