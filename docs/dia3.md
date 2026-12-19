# Día 3 · Recursión

El catálogo usa un árbol de grupos y hojas. Un servicio es una hoja; una categoría o grupo contiene hijos. Las funciones recursivas presuponen árboles finitos sin ciclos.

## Casos base y recursivos

- Contar servicios: hoja = 1; grupo = suma de los conteos de hijos. Grupo vacío = 0.
- Buscar servicio: hoja = coincide o null; grupo = buscar cada hijo hasta hallar la primera coincidencia.
- Ruta: se añade el nombre al entrar, se retira cuando esa rama no contiene el objetivo.
- Precio: hoja = su tarifa; grupo = suma de hijos. El descuento se aplica al total una sola vez.
- Historial: nodo null = 0 para conteo/suma, null para búsqueda, retorno sin acción para recorrido inverso. Nodo existente = procesar y avanzar al sucesor.

## Traza de pila: contar dos atenciones

```text
contar(A)
  contar(B)
    contar(null) -> 0
  retorna 1
retorna 2
```

La llamada de A espera a B; B espera al caso base. Cuando termina el caso base, se reanudan las funciones en orden inverso. En el recorrido inverso se visita el dato después de llamar al siguiente nodo.

## Complejidad

| Operación | Tiempo | Espacio auxiliar sin contar salida ni trazas |
|---|---:|---:|
| Conteo, suma o búsqueda iterativa (lista) | O(n) | O(1) |
| Conteo, suma o búsqueda recursiva (lista) | O(n) | O(n) |
| Recorrido inverso iterativo (arreglo temporal) | O(n) | O(n) |
| Recorrido inverso recursivo | O(n) | O(n) |
| Contar, buscar, sumar en árbol | O(n) en peor caso | O(h) |
| Construir ruta DFS | O(n) en peor caso | O(h) |
| Consultar contador mantenido de lista | O(1) | O(1) |

n es el número de nodos visitados y h es la altura del árbol. La salida del catálogo requiere memoria adicional, y la sangría depende de la profundidad. Registrar trazas también aumenta la memoria.

Se ejecuta `node comparar.js` para observar tiempos y límites de pila. Los números no deben generalizarse a todos los equipos. El caso de 100.000 nodos demuestra por qué un algoritmo iterativo puede ser preferible para historiales grandes.
