import { Nodo } from './nodo.js';

export class Pila {
  #tope = null;
  #cantidad = 0;

  get longitud() { return this.#cantidad; }
  get vacia() { return this.#cantidad === 0; }

  apilar(dato) {
    const nodo = new Nodo(dato);
    nodo.siguiente = this.#tope;
    this.#tope = nodo;
    this.#cantidad++;
  }

  cima() { return this.#tope?.dato ?? null; }

  desapilar() {
    if (!this.#tope) return null;
    const nodo = this.#tope;
    this.#tope = nodo.siguiente;
    this.#cantidad--;
    return nodo.dato;
  }

  limpiar() {
    this.#tope = null;
    this.#cantidad = 0;
  }
}
