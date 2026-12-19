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

test('eliminar en vacío, cabeza, medio, cola y único nodo mantiene enlaces', () => {
  const lista = new ListaEnlazada();
  assert.equal(lista.eliminar(x => x === 9), null);
  for (const n of [1, 2, 3, 4]) lista.agregar(n);
  assert.equal(lista.eliminar(x => x === 1), 1);
  assert.equal(lista.eliminar(x => x === 3), 3);
  assert.equal(lista.eliminar(x => x === 4), 4);
  assert.equal(lista.cabeza, lista.cola);
  assert.equal(lista.cola.siguiente, null);
  assert.equal(lista.eliminar(x => x === 2), 2);
  assert.equal(lista.cabeza, null);
  assert.equal(lista.cola, null);
  assert.equal(lista.longitud, 0);
  lista.agregar(5);
  assert.deepEqual(lista.aArreglo(), [5]);
});

test('insertar por posición y borrar una coincidencia entre duplicados', () => {
  const lista = new ListaEnlazada();
  lista.agregar('a'); lista.agregar('a');
  lista.insertarEn(1, 'b');
  assert.deepEqual(lista.extraer(x => x === 'a'), { dato: 'a', indice: 0 });
  assert.deepEqual(lista.aArreglo(), ['b', 'a']);
  lista.insertarEn(2, 'c');
  assert.deepEqual(lista.aArreglo(), ['b', 'a', 'c']);
  assert.throws(() => lista.insertarEn(-1, 'x'), RangeError);
  assert.throws(() => lista.insertarEn(42, 'x'), RangeError);
});
