import test from 'node:test';
import assert from 'node:assert/strict';
import { ListaEnlazada } from '../src/lista.js';

test('lista vacía: todos los casos base recursivos', () => {
  const lista = new ListaEnlazada();
  assert.equal(lista.contarRecursivo(), 0);
  assert.equal(lista.sumarCostosRecursivo(), 0);
  assert.equal(lista.buscarRecursivo(() => true), null);
  lista.invertirRecursivo(() => assert.fail('No hay dato'));
});

test('equivalencia iterativa y recursiva y recorrido inverso sin modificar la lista', () => {
  const lista = new ListaEnlazada();
  for (let i = 1; i <= 4; i++) lista.agregar({ id: i, costo: i * 1000 });
  assert.equal(lista.contarRecursivo(), lista.contarIterativo());
  assert.equal(lista.sumarCostosRecursivo(), 10000);
  assert.equal(lista.sumarCostosRecursivo(), lista.sumarCostosIterativo());
  assert.equal(lista.buscarRecursivo(x => x.id === 4), lista.buscar(x => x.id === 4));
  assert.equal(lista.buscarRecursivo(x => x.id === 99), null);
  const inversa = [], iterativa = [];
  lista.invertirRecursivo(x => inversa.push(x.id));
  lista.invertirIterativo(x => iterativa.push(x.id));
  assert.deepEqual(inversa, [4, 3, 2, 1]);
  assert.deepEqual(inversa, iterativa);
  assert.deepEqual(lista.aArreglo().map(x => x.id), [1, 2, 3, 4]);
});

test('traza de 2 nodos incluye caso base y retorno ascendente', () => {
  const lista = new ListaEnlazada();
  lista.agregar('a'); lista.agregar('b');
  const traza = [];
  assert.equal(lista.contarRecursivo(traza), 2);
  assert.deepEqual(traza, [
    { evento: 'entra', nivel: 0, vacio: false },
    { evento: 'entra', nivel: 1, vacio: false },
    { evento: 'entra', nivel: 2, vacio: true },
    { evento: 'sale', nivel: 2, total: 0 },
    { evento: 'sale', nivel: 1, total: 1 },
    { evento: 'sale', nivel: 0, total: 2 }
  ]);
});
