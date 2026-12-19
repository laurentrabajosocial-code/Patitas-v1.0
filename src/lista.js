import { Nodo } from './nodo.js';

export class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.longitud = 0;
  }

  agregar(dato) {
    const nuevo = new Nodo(dato);
    if (this.cola === null) this.cabeza = nuevo;
    else this.cola.siguiente = nuevo;
    this.cola = nuevo;
    this.longitud++;
  }

  anteponer(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.cabeza;
    this.cabeza = nuevo;
    if (!this.cola) this.cola = nuevo;
    this.longitud++;
  }

  *[Symbol.iterator]() {
    let actual = this.cabeza;
    while (actual) {
      yield actual.dato;
      actual = actual.siguiente;
    }
  }

  aArreglo() { return [...this]; }

  buscar(predicado) {
    for (const dato of this) if (predicado(dato)) return dato;
    return null;
  }
}
