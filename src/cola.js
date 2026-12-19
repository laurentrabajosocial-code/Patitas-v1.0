import { Nodo } from './nodo.js';

export class Cola {
  #primero = null;
  #ultimo = null;
  #cantidad = 0;

  get longitud() { return this.#cantidad; }
  get vacia() { return this.#cantidad === 0; }

  encolar(dato) {
    const nodo = new Nodo(dato);
    if (this.#ultimo) this.#ultimo.siguiente = nodo;
    else this.#primero = nodo;
    this.#ultimo = nodo;
    this.#cantidad++;
  }

  frente() { return this.#primero?.dato ?? null; }

  desencolar() {
    if (!this.#primero) return null;
    const nodo = this.#primero;
    this.#primero = nodo.siguiente;
    if (!this.#primero) this.#ultimo = null;
    this.#cantidad--;
    return nodo.dato;
  }
}
