import test from 'node:test';
import assert from 'node:assert/strict';
import { Recepcion } from '../src/recepcion.js';

const turno = (id, urgente) => ({ id, mascota: id, llegada: 0, duracion: 5, urgente });

test('urgencias preceden los turnos ordinarios y conservan FIFO entre sí', () => {
  const sala = new Recepcion();
  assert.equal(sala.siguiente(), null);
  for (const t of [turno('a', false), turno('b', true), turno('c', false), turno('d', true)])
    sala.recibir(t);
  assert.equal(sala.pendientes, 4);
  assert.deepEqual(Array.from({ length: 4 }, () => sala.siguiente().id), ['b', 'd', 'a', 'c']);
  assert.equal(sala.pendientes, 0);
  assert.throws(() => sala.recibir({}), TypeError);
});
