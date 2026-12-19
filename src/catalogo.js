const grupo = (nombre, hijos = []) => ({ tipo: 'grupo', nombre, hijos });
const servicio = (nombre, precio) => ({ tipo: 'servicio', nombre, precio });

// Datos ilustrativos, no tarifas veterinarias reales.
export const catalogo = grupo('Patitas', [
  grupo('Bienestar', [
    servicio('Consulta de control', 42000),
    grupo('Prevención', [
      servicio('Vacunación', 68000),
      servicio('Desparasitación', 35000),
      servicio('Control nutricional', 51000)
    ])
  ]),
  grupo('Diagnóstico', [
    servicio('Hemograma', 76000),
    servicio('Ecografía', 125000),
    grupo('Laboratorio', [servicio('Urianálisis', 47000)])
  ]),
  grupo('Procedimientos', [
    servicio('Limpieza dental', 175000),
    servicio('Curación', 32000)
  ])
]);

export function contarServicios(nodo, traza = null, nivel = 0) {
  traza?.push({ evento: 'entra', nivel, nombre: nodo.nombre });
  const total = nodo.tipo === 'servicio' ? 1 :
    nodo.hijos.reduce((suma, hijo) => suma + contarServicios(hijo, traza, nivel + 1), 0);
  traza?.push({ evento: 'sale', nivel, nombre: nodo.nombre, total });
  return total;
}

export function listarCatalogo(nodo, nivel = 0) {
  const lineas = [];
  const visitar = (actual, n) => {
    lineas.push('  '.repeat(n) + (actual.tipo === 'servicio' ?
      '- ' + actual.nombre + ' (' + actual.precio + ' COP)' : actual.nombre));
    if (actual.tipo === 'grupo') for (const hijo of actual.hijos) visitar(hijo, n + 1);
  };
  visitar(nodo, nivel);
  return lineas;
}

// La raíz está en el nivel 1; una hoja tiene profundidad 1.
export function profundidad(nodo) {
  if (nodo.tipo === 'servicio' || nodo.hijos.length === 0) return 1;
  let maximo = 0;
  for (const hijo of nodo.hijos) maximo = Math.max(maximo, profundidad(hijo));
  return 1 + maximo;
}
