import { datosClave } from '../data/datosClave';

// Preguntas y respuestas que se ven en la página de cada desarrollo y que también van
// en los datos estructurados. Salen de desarrollos.js y datosClave.js: no se escriben acá.

const minuscula = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const lista = (p) => (p.length < 2 ? p.join('') : `${p.slice(0, -1).join(', ')} y ${p[p.length - 1]}`);

export function preguntasDe(proyecto) {
  const datos = datosClave[proyecto.id];
  const { nombre, ubicacion } = proyecto;
  const consolidado = /consolidado/i.test(proyecto.badge || '');
  const items = [
    {
      q: `¿Dónde queda ${nombre}?`,
      a: `${nombre} está en ${ubicacion}, provincia de Santa Fe${datos ? `, ${minuscula(datos.distancias)}` : ''}.`,
    },
  ];
  if (datos) {
    items.push(
      { q: `¿Cómo se financia un lote en ${nombre}?`, a: `${datos.financiacion}, con financiación propia de Fantín Desarrollos.` },
      { q: `¿De qué tamaño son los lotes?`, a: `${datos.superficieLotes}.` },
      { q: '¿Cuándo es la posesión?', a: `${datos.posesion}.` },
      { q: '¿Se pagan expensas?', a: `${datos.expensas}${datos.sectorPrivado ? ' en el barrio abierto' : `: es un ${minuscula(datos.tipoBarrio)}`}.` },
      {
        q: `¿${nombre} es un barrio abierto o privado?`,
        a: `Es un ${minuscula(datos.tipoBarrio)}.${datos.sectorPrivado ? ` ${datos.sectorPrivado}.` : ''}`,
      },
    );
  }
  if (proyecto.servicios?.length) {
    items.push({
      q: '¿Qué servicios e infraestructura tiene?',
      a: `${lista(proyecto.servicios.map((s, i) => (i === 0 || /^[A-ZÁÉÍÓÚ]{2}/.test(s) ? s : minuscula(s))))}.`,
    });
  }
  if (datos) {
    items.push({
      q: '¿Quién vende los lotes?',
      a: 'Las comercializadoras oficiales son Drovetta, Criscenti, Metro y Almirón. También podés consultar directo a Fantín Desarrollos por WhatsApp.',
    });
  }
  if (!consolidado) {
    items.push({
      q: '¿Cómo pido información?',
      a: 'Escribinos por WhatsApp al +54 9 341 255-3096 o completá el formulario de contacto de la web.',
    });
  }
  return items;
}

/** Título y descripción para Google: qué es, dónde queda y qué ofrece. */
export function seoDe(proyecto) {
  const datos = datosClave[proyecto.id];
  const consolidado = /consolidado/i.test(proyecto.badge || '');
  if (datos) {
    return {
      title: `${proyecto.nombre}: lotes en ${proyecto.ubicacion} con financiación | Fantín Desarrollos`,
      description: `${datos.superficieLotes} en ${proyecto.ubicacion}, ${minuscula(datos.distancias)}. ${datos.financiacion}. ${datos.expensas}. ${datos.posesion}.`,
    };
  }
  return {
    title: `${proyecto.nombre}: ${consolidado ? 'barrio' : 'lotes'} en ${proyecto.ubicacion} | Fantín Desarrollos`,
    description:
      proyecto.descripcion.length <= 160 ? proyecto.descripcion : `${proyecto.descripcion.slice(0, 157).replace(/[\s,.;]+\S*$/, '')}…`,
  };
}
