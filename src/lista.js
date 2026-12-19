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

  insertarEn(indice, dato) {
    if (!Number.isInteger(indice) || indice < 0 || indice > this.longitud)
      throw new RangeError('Índice fuera del historial');
    if (indice === 0) return this.anteponer(dato);
    if (indice === this.longitud) return this.agregar(dato);
    let anterior = this.cabeza;
    for (let i = 1; i < indice; i++) anterior = anterior.siguiente;
    const nuevo = new Nodo(dato);
    nuevo.siguiente = anterior.siguiente;
    anterior.siguiente = nuevo;
    this.longitud++;
  }

  extraer(predicado) {
    let anterior = null;
    let actual = this.cabeza;
    let indice = 0;
    while (actual && !predicado(actual.dato)) {
      anterior = actual;
      actual = actual.siguiente;
      indice++;
    }
    if (!actual) return null;
    if (anterior) anterior.siguiente = actual.siguiente;
    else this.cabeza = actual.siguiente;
    if (actual === this.cola) this.cola = anterior;
    this.longitud--;
    actual.siguiente = null;
    return { dato: actual.dato, indice };
  }

  eliminar(predicado) {
    return this.extraer(predicado)?.dato ?? null;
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
