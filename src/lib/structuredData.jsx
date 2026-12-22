import { SITE_URL, SITE_NAME } from './site';
import { datosClave } from '../data/datosClave';

// Datos estructurados (schema.org / JSON-LD) para que Google y las IA
// entiendan quién es Fantín Desarrollos y qué es cada desarrollo.

export const WHATSAPP = '5493412553096';

const abs = (p) => (p?.startsWith('http') ? p : `${SITE_URL}${p}`);

export const ORG_ID = `${SITE_URL}/#organizacion`;

export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'RealEstateAgent'],
        '@id': ORG_ID,
        name: SITE_NAME,
        alternateName: ['Fantin Desarrollos', 'Fantín'],
        url: SITE_URL,
        logo: abs('/images/isologotipo.png'),
        image: abs('/og/home.jpg'),
        description:
          'Desarrollista de loteos y barrios abiertos en la región de Rosario (Santa Fe, Argentina), con 27 años de trayectoria. Desarrollos en Ibarlucea, Capitán Bermúdez, San Lorenzo, Oliveros y Monje.',
        foundingDate: '1999',
        telephone: `+${WHATSAPP}`,
        address: {
          '@type': 'PostalAddress',
          addressRegion: 'Santa Fe',
          addressCountry: 'AR',
        },
        areaServed: ['Rosario', 'Ibarlucea', 'Funes', 'Gran Rosario', 'Santa Fe'],
        sameAs: [
          'https://www.instagram.com/fantindesarrollos/',
          'https://www.facebook.com/FantinDesarrollos',
          'https://www.youtube.com/@fantindesarrollos',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#sitio`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: 'es-AR',
        publisher: { '@id': ORG_ID },
      },
    ],
  };
}

export function proyectoLd(proyecto) {
  const url = `${SITE_URL}/proyectos/${proyecto.id}`;
  const datos = datosClave[proyecto.id];

  const propiedades = [
    !datos && proyecto.dimensiones && !/consultar/i.test(proyecto.dimensiones)
      ? { name: 'Dimensiones', value: proyecto.dimensiones }
      : null,
    proyecto.badge ? { name: 'Etapa comercial', value: proyecto.badge } : null,
    ...(datos
      ? [
          { name: 'Tipo de barrio', value: datos.tipoBarrio },
          { name: 'Superficie de los lotes', value: datos.superficieLotes },
          { name: 'Financiación', value: datos.financiacion },
          { name: 'Expensas', value: datos.expensas },
          { name: 'Posesión', value: datos.posesion },
          { name: 'Ubicación', value: datos.distancias },
        ]
      : []),
    proyecto.beneficioClub?.titulo
      ? { name: 'Beneficio', value: proyecto.beneficioClub.titulo }
      : null,
  ]
    .filter(Boolean)
    .map((p) => ({ '@type': 'PropertyValue', ...p }));

  const lugar = {
    '@type': ['Place', 'Residence'],
    '@id': `${url}#desarrollo`,
    name: proyecto.nombre,
    url,
    description: proyecto.descripcion,
    image: [proyecto.imagen, ...(proyecto.fotos || []).slice(1, 6)].filter(Boolean).map(abs),
    address: {
      '@type': 'PostalAddress',
      addressLocality: proyecto.ubicacion,
      addressRegion: 'Santa Fe',
      addressCountry: 'AR',
    },
    ...(proyecto.coords
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: proyecto.coords.lat,
            longitude: proyecto.coords.lng,
          },
        }
      : {}),
    ...(proyecto.servicios?.length
      ? {
          amenityFeature: proyecto.servicios.map((s) => ({
            '@type': 'LocationFeatureSpecification',
            name: s,
            value: true,
          })),
        }
      : {}),
    ...(propiedades.length ? { additionalProperty: propiedades } : {}),
    containedInPlace: { '@type': 'City', name: proyecto.ubicacion },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      lugar,
      {
        '@type': 'WebPage',
        '@id': url,
        url,
        name: `${proyecto.nombre} | ${SITE_NAME}`,
        inLanguage: 'es-AR',
        about: { '@id': `${url}#desarrollo` },
        publisher: { '@id': ORG_ID },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Desarrollos', item: `${SITE_URL}/#proyectos` },
          { '@type': 'ListItem', position: 3, name: proyecto.nombre, item: url },
        ],
      },
    ],
  };
}

export function faqLd(preguntas) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: preguntas.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

// Para insertar en <Head>: {jsonLdScript('org', organizationLd())}
export function jsonLdScript(key, data) {
  return (
    <script
      key={`ld-${key}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
