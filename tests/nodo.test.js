import test from 'node:test';
import assert from 'node:assert/strict';
import { Nodo } from '../src/nodo.js';

test('un nodo conserva el dato y empieza sin sucesor', () => {
  const dato = { mascota: 'Nube' };
  const primero = new Nodo(dato);
  assert.equal(primero.dato, dato);
  assert.equal(primero.siguiente, null);
  primero.siguiente = new Nodo({ mascota: 'Sol' });
  assert.equal(primero.siguiente.dato.mascota, 'Sol');
});
