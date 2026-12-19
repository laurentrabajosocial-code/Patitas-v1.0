import { Historiales } from './src/historial.js';
import { EditorHistorial } from './src/editor.js';
import { simular, turnosEjemplo, reporteEsperas } from './src/simulacion.js';
import { catalogo, listarCatalogo, contarServicios, rutaDeServicio, precioPaquete, profundidad } from './src/catalogo.js';

const cop = n => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);
const titulo = texto => console.log('\n=== ' + texto + ' ===');
const historiales = new Historiales();
const editor = new EditorHistorial(historiales);

titulo('Historiales y corrección (v0.1 / v0.2)');
editor.agregar('Nube', { id: 'N01', servicio: 'Consulta de control', costo: 42000 });
editor.agregar('Nube', { id: 'N02', servicio: 'Vacunación', costo: 68000 });
editor.agregar('Coco', { id: 'C01', servicio: 'Desparasitación', costo: 35000 });
editor.agregar('Coco', { id: 'C02', servicio: 'Hemograma', costo: 76000 });
editor.eliminar('Nube', 'N02');
console.log('Eliminación:', historiales.lista('Nube').aArreglo().map(a => a.id));
editor.deshacer();
console.log('Deshacer:', historiales.lista('Nube').aArreglo().map(a => a.id));
editor.rehacer();
console.log('Rehacer:', historiales.lista('Nube').aArreglo().map(a => a.id));
editor.deshacer();
for (const fila of historiales.reporte()) {
  console.log('\n' + fila.mascota + ':');
  console.table(historiales.lista(fila.mascota).aArreglo());
  console.log('Total:', cop(fila.total));
}
console.table(historiales.reporte());

titulo('Recepción: simulación y esperas (v0.2)');
const atendidos = simular(turnosEjemplo);
console.table(atendidos.map(({ id, mascota, urgente, llegada, inicio, fin, espera }) =>
  ({ id, mascota, urgente, llegada, inicio, fin, espera })));
console.table(reporteEsperas(atendidos));

titulo('Catálogo anidado (v1.0)');
console.log(listarCatalogo(catalogo).join('\n'));
console.log('Servicios:', contarServicios(catalogo), '| Niveles:', profundidad(catalogo));
console.log('Ruta:', rutaDeServicio(catalogo, 'Urianálisis').join(' > '));
console.log('Paquete Bienestar con 10 %:', cop(precioPaquete(catalogo.hijos[0])));

titulo('Trazas de recursión');
const pasos = [];
contarServicios(catalogo.hijos[0].hijos[1], pasos);
for (const paso of pasos)
  console.log('  '.repeat(paso.nivel) + paso.evento + ' ' + paso.nombre +
    (paso.total !== undefined ? ' => ' + paso.total : ''));
const historial = historiales.lista('Nube');
const traza = [];
console.log('Número de nodos:', historial.contarRecursivo(traza));
console.table(traza);
const inversa = [];
historial.invertirRecursivo(a => inversa.push(a.id));
console.log('Recorrido inverso:', inversa.join(' > '));
console.log('Costo iterativo:', cop(historial.sumarCostosIterativo()), '| Recursivo:', cop(historial.sumarCostosRecursivo()));
