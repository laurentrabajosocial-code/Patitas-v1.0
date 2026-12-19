import test from 'node:test';
import assert from 'node:assert/strict';
import { ListaEnlazada } from '../src/lista.js';

test('lista vacía, inserción al comienzo y al final, recorrido y búsqueda', () => {
  const lista = new ListaEnlazada();
  assert.deepEqual(lista.aArreglo(), []);
  assert.equal(lista.buscar(() => true), null);
  lista.agregar('b');
  lista.anteponer('a');
  lista.agregar('c');
  assert.deepEqual(lista.aArreglo(), ['a', 'b', 'c']);
  assert.equal(lista.longitud, 3);
  assert.equal(lista.buscar(x => x === 'c'), 'c');
  assert.equal(lista.buscar(x => x === 'z'), null);
  assert.equal(lista.cola.siguiente, null);
});
