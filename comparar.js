import { performance } from 'node:perf_hooks';
import { ListaEnlazada } from './src/lista.js';

function medir(fn) {
  const inicio = performance.now();
  try {
    const resultado = fn();
    return { resultado, milisegundos: +(performance.now() - inicio).toFixed(3) };
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    return { resultado: 'RangeError: límite de pila', milisegundos: +(performance.now() - inicio).toFixed(3) };
  }
}

for (const cantidad of [500, 100000]) {
  const lista = new ListaEnlazada();
  for (let i = 0; i < cantidad; i++) lista.agregar({ costo: 1000 });
  console.log('Nodos:', cantidad);
  console.table([
    { metodo: 'contar iterativo', ...medir(() => lista.contarIterativo()) },
    { metodo: 'contar recursivo', ...medir(() => lista.contarRecursivo()) },
    { metodo: 'sumar iterativo', ...medir(() => lista.sumarCostosIterativo()) },
    { metodo: 'sumar recursivo', ...medir(() => lista.sumarCostosRecursivo()) }
  ]);
}
console.log('Tiempos orientativos de una ejecución; el límite depende del entorno de Node.js.');
