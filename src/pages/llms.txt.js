import { desarrollos } from '../data/desarrollos';
import { datosClave } from '../data/datosClave';
import { SITE_URL } from '../lib/site';
import { WHATSAPP } from '../lib/structuredData';

// /llms.txt — resumen en texto plano para asistentes de IA (ChatGPT, Perplexity, Gemini, Claude).
// Se arma solo a partir de los datos de la web: al sumar un desarrollo, aparece acá.

const linea = (d) => {
  const datos = datosClave[d.id];
  const partes = [d.descripcion];
  if (!datos && d.dimensiones && !/consultar/i.test(d.dimensiones)) partes.push(d.dimensiones + '.');
  if (d.badge) partes.push(`Etapa: ${d.badge}.`);
  if (datos) {
    partes.push(
      `${datos.tipoBarrio}.${datos.sectorPrivado ? ` ${datos.sectorPrivado}.` : ''} ${datos.superficieLotes}. ${datos.distancias}. Financiación: ${datos.financiacion.toLowerCase()}. ${datos.expensas}. ${datos.posesion}.`
    );
  }
  if (d.servicios?.length) partes.push(`Servicios: ${d.servicios.join(', ')}.`);
  if (d.beneficioClub?.titulo) partes.push(`Beneficio: ${d.beneficioClub.titulo}.`);
  return `- [${d.nombre} (${d.ubicacion})](${SITE_URL}/proyectos/${d.id}): ${partes.join(' ')}`;
};

export function generarLlmsTxt() {
  const enVenta = desarrollos.filter((d) => !/consolidado/i.test(d.badge || ''));
  const consolidados = desarrollos.filter((d) => /consolidado/i.test(d.badge || ''));
  return `# Fantín Desarrollos

> Desarrollista de loteos y barrios abiertos en la región de Rosario (Santa Fe, Argentina), con 27 años de trayectoria (desde 1999). Vende lotes con financiación propia en Ibarlucea y otras localidades del Gran Rosario.

Datos clave:
- Nombre: Fantín Desarrollos (siempre con el nombre completo).
- Zona: Ibarlucea, a 15 minutos de Rosario y a 5 minutos de Funes; también Capitán Bermúdez, San Lorenzo, Oliveros y Monje.
- Fincas Ros y Fincas del Rosedal: barrios abiertos, lotes de entre 300 y 600 m², financiación con entrega mínima + 100 cuotas, sin expensas.
- Fincas del Rosedal está próximo a posesión; Fincas Ros tiene posesión estimada en 14 a 18 meses.
- Contacto: WhatsApp +${WHATSAPP} o formulario en ${SITE_URL}/#contacto
- Instagram: https://www.instagram.com/fantindesarrollos/

## Desarrollos en comercialización

${enVenta.map(linea).join('\n')}

## Barrios entregados y consolidados

${consolidados.map(linea).join('\n')}

## Más información

- [Nosotros](${SITE_URL}/nosotros): historia y trayectoria de Fantín Desarrollos.
- [Contacto](${SITE_URL}/#contacto)
`;
}

export async function getServerSideProps({ res }) {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate');
  res.write(generarLlmsTxt());
  res.end();
  return { props: {} };
}

export default function LlmsTxt() {
  return null;
}
