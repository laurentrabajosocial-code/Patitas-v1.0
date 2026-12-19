import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogo, contarServicios, listarCatalogo, profundidad } from '../src/catalogo.js';

test('el catálogo cuenta hojas, calcula profundidad y produce salida indentada', () => {
  assert.equal(contarServicios(catalogo), 9);
  assert.equal(profundidad(catalogo), 4);
  assert.ok(listarCatalogo(catalogo).includes('      - Vacunación (68000 COP)'));
  const vacio = { tipo: 'grupo', nombre: 'Sin servicios', hijos: [] };
  assert.equal(contarServicios(vacio), 0);
  assert.equal(profundidad(vacio), 1);
  assert.deepEqual(listarCatalogo(vacio), ['Sin servicios']);
});

test('la traza evidencia entradas, nivel y retornos del caso base', () => {
  const pasos = [];
  const prevencion = catalogo.hijos[0].hijos[1];
  assert.equal(contarServicios(prevencion, pasos), 3);
  assert.equal(pasos.length, 8);
  assert.deepEqual(pasos[0], { evento: 'entra', nivel: 0, nombre: 'Prevención' });
  assert.deepEqual(pasos[2], { evento: 'sale', nivel: 1, nombre: 'Vacunación', total: 1 });
  assert.deepEqual(pasos.at(-1), { evento: 'sale', nivel: 0, nombre: 'Prevención', total: 3 });
});

import { buscarServicio, rutaDeServicio, sumarPrecios, precioPaquete, serviciosEnRango } from '../src/catalogo.js';

test('DFS encuentra una hoja profunda y devuelve su ruta, o null si no existe', () => {
  assert.equal(buscarServicio(catalogo, 'Vacunación').precio, 68000);
  assert.equal(buscarServicio(catalogo, 'Prevención'), null);
  assert.equal(buscarServicio(catalogo, 'No existe'), null);
  assert.deepEqual(rutaDeServicio(catalogo, 'Urianálisis'), ['Patitas', 'Diagnóstico', 'Laboratorio', 'Urianálisis']);
  assert.equal(rutaDeServicio(catalogo, 'No existe'), null);
});

test('suma paquetes sin descontar por nivel y usa límites de rango inclusivos', () => {
  const bienestar = catalogo.hijos[0];
  assert.equal(sumarPrecios(bienestar), 196000);
  assert.equal(precioPaquete(bienestar), 176400);
  assert.equal(precioPaquete(bienestar, 0), 196000);
  assert.throws(() => precioPaquete(bienestar, 1.1), RangeError);
  assert.deepEqual(serviciosEnRango(catalogo, 42000, 51000).map(s => s.nombre),
    ['Consulta de control', 'Control nutricional', 'Urianálisis']);
  assert.deepEqual(serviciosEnRango(catalogo, 1, 2), []);
  assert.throws(() => serviciosEnRango(catalogo, 9, 1), RangeError);
});
