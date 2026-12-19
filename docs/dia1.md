# Día 1 · Listas enlazadas

En el proyecto de estudio, cada mascota tiene su historial independiente. Cada nodo almacena una atención y una referencia al siguiente nodo. La última referencia es null. Una lista vacía tiene cabeza y cola en null.

## Invariantes y casos borde

- Insertar en una lista vacía actualiza ambas referencias.
- Borrar la cabeza actualiza la cabeza; borrar la cola actualiza la cola.
- Borrar el último nodo deja ambas en null y el contador en cero.
- Buscar un elemento ausente devuelve null; extraer devuelve el dato y su posición para restaurarlo.
- Un identificador de atención no se repite dentro del mismo historial.

Se ejecuta `npm test`. Las pruebas del nodo, la lista y el historial comprueban estos puntos.

## Tabla comparativa de complejidad

| Operación | Lista enlazada con cabeza y cola | Arreglo JS |
|---|---|---|
| Agregar al final | O(1) | O(1) amortizado con push |
| Anteponer | O(1) | O(n) con unshift |
| Acceso por índice | O(n) | O(1) |
| Buscar por valor | O(n) | O(n) |
| Eliminar al comienzo | O(1) | O(n) con shift |
| Eliminar por valor | O(n) | O(n) |
| Tamaño mantenido | O(1) | O(1) |

Una lista evita desplazar todos los elementos al principio, pero necesita referencias adicionales y no permite acceso directo por índice. Las complejidades son el modelo algorítmico, no mediciones del motor JavaScript.
