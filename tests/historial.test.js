import test from 'node:test';
import assert from 'node:assert/strict';
import { Historiales } from '../src/historial.js';

test('reporte separa mascotas, calcula totales y evita IDs repetidos', () => {
  const h = new Historiales();
  h.registrar('Nube', { id: 'n1', servicio: 'Consulta', costo: 42000 });
  h.registrar('Nube', { id: 'n2', servicio: 'Vacuna', costo: 68000 });
  h.registrar('Coco', { id: 'c1', servicio: 'Control', costo: 28000 });
  assert.deepEqual(h.reporte(), [
    { mascota: 'Nube', cantidad: 2, total: 110000 },
    { mascota: 'Coco', cantidad: 1, total: 28000 }
  ]);
  assert.throws(() => h.registrar('Nube', { id: 'n1', servicio: 'Consulta', costo: 1 }));
  assert.throws(() => h.registrar('Nube', { id: 'n3', servicio: 'X', costo: -1 }));
  assert.equal(h.retirar('Sin historial', 'x'), null);
  assert.equal(h.retirar('Nube', 'n1').dato.id, 'n1');
  assert.equal(h.reporte()[0].total, 68000);
});
