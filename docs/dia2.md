# Día 2 · Recepción y corrección

La cola enlazada conserva primero y último: encolar, consultar frente y desencolar cambian un número fijo de referencias (O(1)). La pila conserva el tope: apilar, desapilar y consultar cima también son O(1). El editor utiliza dos pilas, pero modificar un historial puede requerir un recorrido O(n).

La recepción separa urgencias y turnos ordinarios. Cada grupo conserva FIFO. La prioridad se evalúa al terminar una consulta; no interrumpe a un paciente ya atendido. En un escenario real, se debería establecer un límite de espera para evitar inanición de turnos ordinarios.

## Reporte del escenario de demostración

Los tiempos son ficticios, expresados en minutos desde que abre la recepción.

| Turno | Llegada | Inicio | Fin | Espera |
|---|---:|---:|---:|---:|
| T01 | 0 | 0 | 8 | 0 |
| T03 | 3 | 8 | 12 | 5 |
| T04 | 5 | 12 | 15 | 7 |
| T02 | 2 | 15 | 21 | 13 |
| T05 | 18 | 21 | 26 | 3 |

Espera media total: 5,6 min. Urgencias: 6 min; ordinarios: 5,33 min. Máximo total: 13 min. Estos resultados dependen de la muestra, no representan un estudio clínico.

El simulador ordena los turnos por llegada (O(n log n)); una vez ordenados, cada turno entra y sale de su cola una vez (O(n)). Las dos colas utilizan O(n) espacio en el peor caso.

## Deshacer y rehacer

Una acción invertida pasa de la pila de acciones realizadas a la de revertidas. Una nueva edición exitosa vacía esta última, porque cambia el futuro del historial. Registrar la posición de una atención eliminada permite restaurar el orden original. Durante una secuencia de deshacer/rehacer, no se debe editar el historial por fuera del editor.
