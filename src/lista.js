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

  contarIterativo() {
    let total = 0;
    for (const _ of this) total++;
    return total;
  }

  contarRecursivo(traza = null) {
    function visitar(nodo, nivel) {
      traza?.push({ evento: 'entra', nivel, vacio: nodo === null });
      const total = nodo === null ? 0 : 1 + visitar(nodo.siguiente, nivel + 1);
      traza?.push({ evento: 'sale', nivel, total });
      return total;
    }
    return visitar(this.cabeza, 0);
  }

  sumarCostosIterativo() {
    let total = 0;
    for (const dato of this) total += dato.costo;
    return total;
  }

  sumarCostosRecursivo() {
    function sumar(nodo) {
      return nodo === null ? 0 : nodo.dato.costo + sumar(nodo.siguiente);
    }
    return sumar(this.cabeza);
  }

  buscarRecursivo(predicado) {
    function buscar(nodo) {
      if (!nodo) return null;
      return predicado(nodo.dato) ? nodo.dato : buscar(nodo.siguiente);
    }
    return buscar(this.cabeza);
  }

  invertirRecursivo(visitar) {
    function recorrer(nodo) {
      if (!nodo) return;
      recorrer(nodo.siguiente);
      visitar(nodo.dato);
    }
    recorrer(this.cabeza);
  }

  invertirIterativo(visitar) {
    const temporal = this.aArreglo();
    for (let i = temporal.length - 1; i >= 0; i--) visitar(temporal[i]);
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
