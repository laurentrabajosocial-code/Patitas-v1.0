# Patitas · práctica de estructuras de datos

Ejemplo independiente, implementado con asistencia de IA a partir del enunciado de los tres días. No contiene el código ni el historial Git del proyecto de referencia compartido. Los commits identifican a quien generó esta implementación. Antes de utilizarlo en una actividad evaluativa, comprueba las reglas de tu institución, revisa el código y reconoce el apoyo de IA según corresponda.

## Ejecutar

Requisitos: Node.js 18 o superior y Git. No usa bibliotecas externas.

```sh
npm test
npm run demo
npm run comparar
```

La demostración usa mascotas, tarifas COP y turnos ficticios. No es un sistema veterinario listo para uso real: todos los datos residen en memoria, se pierden al cerrar y no se implementan autenticación, persistencia, ni validación clínica.

## Evidencias y versiones

| Versión | Evidencia | Explicación |
|---|---|---|
| v0.1 | Nodos, lista, historiales y tabla lista vs. arreglo | [Día 1](docs/dia1.md) |
| v0.2 | Cola FIFO, urgencias, pila LIFO, recepción y espera | [Día 2](docs/dia2.md) |
| v1.0 | Catálogo recursivo, DFS, paquetes y lista recursiva | [Día 3](docs/dia3.md) |

Las etiquetas v0.1 y v0.2 son instantáneas intermedias validables con `npm test`; la demostración integrada y el comparador se incorporan en v1.0.

## Estructura

- `src/nodo.js`, `src/lista.js`: nodos, inserciones, recorrido, búsqueda y eliminación.
- `src/historial.js`: historiales independientes por mascota.
- `src/cola.js`, `src/pila.js`: estructuras enlazadas de operaciones constantes.
- `src/recepcion.js`, `src/simulacion.js`: turnos prioritarios y reloj simulado.
- `src/editor.js`: deshacer y rehacer.
- `src/catalogo.js`: árbol de categorías y servicios.
- `tests/`: pruebas automatizadas con el módulo nativo node:test.
- `docs/`: explicaciones, tablas y trazas.

## Preguntas para estudiar y modificar antes de la entrega

1. ¿Cómo cambia la cabeza o cola al eliminar el último nodo?
2. ¿Qué sucede con una urgencia que llega durante una consulta?
3. ¿Por qué se necesitan dos pilas al deshacer y rehacer? ¿Qué pasa con la pila de rehacer al realizar una nueva acción?
4. ¿Cuál es el caso base de una lista y de un árbol?
5. ¿Qué ventaja tiene el contador mantenido frente a contar todos los nodos?
6. Cambia una tarifa, incorpora un servicio más profundo y modifica las pruebas para comprobar tus propios resultados.
7. Diseña un escenario de recepción alternativo y calcula sus esperas a mano; compara con el programa.

Para documentar cambios que tú misma haces, usa commits reales; no cambies la autoría ni las fechas anteriores.
