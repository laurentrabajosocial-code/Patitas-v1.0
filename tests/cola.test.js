import test from 'node:test';
import assert from 'node:assert/strict';
import { Cola } from '../src/cola.js';

test('una cola es FIFO y se reutiliza después de vaciarla', () => {
  const cola = new Cola();
  assert.equal(cola.frente(), null);
  assert.equal(cola.desencolar(), null);
  for (const dato of ['Nube', 'Coco', 'Canela']) cola.encolar(dato);
  assert.equal(cola.frente(), 'Nube');
  assert.equal(cola.longitud, 3);
  assert.deepEqual([cola.desencolar(), cola.desencolar(), cola.desencolar()], ['Nube', 'Coco', 'Canela']);
  assert.equal(cola.vacia, true);
  cola.encolar('Luna');
  assert.equal(cola.desencolar(), 'Luna');
  assert.equal(cola.longitud, 0);
});
