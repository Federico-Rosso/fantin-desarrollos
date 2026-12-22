// Datos comerciales confirmados por Fantín Desarrollos (nov 2026).
// Se usan en los datos estructurados (schema.org) y en /llms.txt, que leen
// buscadores e IA. Antes de cambiar algo acá, confirmarlo con el cliente.
// Importante: no publicar montos de entrega; solo "entrega mínima".

const comunes = {
  financiacion: 'Entrega mínima + 100 cuotas',
  expensas: 'Sin expensas',
  superficieLotes: 'Lotes de entre 300 y 600 m²',
  distancias: 'A 15 minutos de Rosario y a 5 minutos de Funes',
  tipoBarrio: 'Barrio abierto',
};

export const datosClave = {
  'fincas-ros': {
    ...comunes,
    posesion: 'Posesión estimada en 14 a 18 meses',
    sectorPrivado: 'Próximamente, un sector de barrio privado',
  },
  'fincas-rosedal': {
    ...comunes,
    posesion: 'Próximo a posesión',
  },
};
