import test from 'node:test';
import assert from 'node:assert/strict';
import { simular, reporteEsperas, turnosEjemplo } from '../src/simulacion.js';

test('simulación no interrumpe una consulta y atiende urgencias ya llegadas', () => {
  const filas = simular(turnosEjemplo);
  assert.deepEqual(filas.map(t => t.id), ['T01', 'T03', 'T04', 'T02', 'T05']);
  assert.deepEqual(filas.map(t => t.espera), [0, 5, 7, 13, 3]);
  assert.deepEqual(reporteEsperas(filas), {
    general: { cantidad: 5, promedio: 5.6, maxima: 13 },
    urgentes: { cantidad: 2, promedio: 6, maxima: 7 },
    ordinarios: { cantidad: 3, promedio: 16 / 3, maxima: 13 }
  });
});

test('simulación vacía, reloj ocioso, empate de llegada y datos inválidos', () => {
  assert.deepEqual(simular([]), []);
  assert.deepEqual(reporteEsperas([]).general, { cantidad: 0, promedio: 0, maxima: 0 });
  const t = (id, llegada) => ({ id, mascota: id, llegada, duracion: 2, urgente: false });
  const filas = simular([t('a', 9), t('b', 9), t('c', 20)]);
  assert.deepEqual(filas.map(x => x.espera), [0, 2, 0]);
  assert.throws(() => simular([{ ...t('z', 0), duracion: 0 }]), TypeError);
});
