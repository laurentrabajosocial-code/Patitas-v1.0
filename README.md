# Patitas · práctica de estructuras de datos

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

