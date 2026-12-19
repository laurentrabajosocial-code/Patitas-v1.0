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

// Búsqueda DFS. Devuelve la primera hoja con el nombre exacto indicado.
export function buscarServicio(nodo, nombre) {
  if (nodo.tipo === 'servicio') return nodo.nombre === nombre ? nodo : null;
  for (const hijo of nodo.hijos) {
    const resultado = buscarServicio(hijo, nombre);
    if (resultado) return resultado;
  }
  return null;
}

export function rutaDeServicio(nodo, nombre) {
  const ruta = [];
  function visitar(actual) {
    ruta.push(actual.nombre);
    if (actual.tipo === 'servicio' && actual.nombre === nombre) return true;
    if (actual.tipo === 'grupo') {
      for (const hijo of actual.hijos) if (visitar(hijo)) return true;
    }
    ruta.pop();
    return false;
  }
  return visitar(nodo) ? ruta : null;
}

export function sumarPrecios(nodo) {
  if (nodo.tipo === 'servicio') return nodo.precio;
  return nodo.hijos.reduce((total, hijo) => total + sumarPrecios(hijo), 0);
}

export function precioPaquete(nodo, descuento = 0.1) {
  if (!Number.isFinite(descuento) || descuento < 0 || descuento > 1)
    throw new RangeError('El descuento debe estar entre 0 y 1');
  const subtotal = sumarPrecios(nodo);
  return Math.round(subtotal * (1 - descuento));
}

export function serviciosEnRango(nodo, min, max) {
  if (!Number.isFinite(min) || !Number.isFinite(max) || min > max)
    throw new RangeError('Rango inválido');
  const resultados = [];
  function visitar(actual) {
    if (actual.tipo === 'servicio') {
      if (actual.precio >= min && actual.precio <= max) resultados.push(actual);
    } else for (const hijo of actual.hijos) visitar(hijo);
  }
  visitar(nodo);
  return resultados;
}
