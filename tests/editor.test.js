import test from 'node:test';
import assert from 'node:assert/strict';
import { Pila } from '../src/pila.js';
import { Historiales } from '../src/historial.js';
import { EditorHistorial } from '../src/editor.js';

const atencion = id => ({ id, servicio: id, costo: 1000 });

test('pila LIFO, cima no destructiva, limpieza y estado vacío', () => {
  const p = new Pila();
  assert.equal(p.desapilar(), null);
  p.apilar(1); p.apilar(2);
  assert.equal(p.cima(), 2);
  assert.equal(p.longitud, 2);
  assert.deepEqual([p.desapilar(), p.desapilar()], [2, 1]);
  p.apilar(7); p.limpiar();
  assert.equal(p.vacia, true);
});

test('deshacer eliminación restaura la posición y rehacer vuelve a retirarla', () => {
  const h = new Historiales();
  const e = new EditorHistorial(h);
  assert.equal(e.deshacer(), false);
  assert.equal(e.rehacer(), false);
  for (const id of ['x', 'y', 'z']) e.agregar('Nube', atencion(id));
  const ids = () => h.lista('Nube').aArreglo().map(d => d.id);
  e.eliminar('Nube', 'y');
  assert.deepEqual(ids(), ['x', 'z']);
  assert.equal(e.eliminar('Nube', 'ausente'), null);
  assert.equal(e.deshacer(), true);
  assert.deepEqual(ids(), ['x', 'y', 'z']);
  assert.equal(e.rehacer(), true);
  assert.deepEqual(ids(), ['x', 'z']);
  e.deshacer();
  e.agregar('Nube', atencion('w'));
  assert.equal(e.rehacer(), false);
  assert.deepEqual(ids(), ['x', 'y', 'z', 'w']);
});

test('deshacer y rehacer una inserción recupera el mismo dato', () => {
  const h = new Historiales();
  const e = new EditorHistorial(h);
  e.agregar('Coco', atencion('a'));
  e.deshacer();
  assert.equal(h.lista('Coco').longitud, 0);
  e.rehacer();
  assert.equal(h.lista('Coco').buscar(x => x.id === 'a').costo, 1000);
});

test('una inserción inválida no crea historial ni altera las pilas', () => {
  const h = new Historiales();
  const e = new EditorHistorial(h);
  assert.throws(() => e.agregar('', atencion('x')), TypeError);
  assert.deepEqual(h.reporte(), []);
  assert.equal(e.deshacer(), false);
});
