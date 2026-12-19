import { Cola } from './cola.js';

export class Recepcion {
  #urgentes = new Cola();
  #ordinarios = new Cola();

  get pendientes() { return this.#urgentes.longitud + this.#ordinarios.longitud; }

  recibir(turno) {
    if (!turno || typeof turno.id !== 'string' || typeof turno.mascota !== 'string' ||
        !Number.isSafeInteger(turno.llegada) || turno.llegada < 0 ||
        !Number.isSafeInteger(turno.duracion) || turno.duracion <= 0 ||
        typeof turno.urgente !== 'boolean')
      throw new TypeError('Turno inválido');
    const cola = turno.urgente ? this.#urgentes : this.#ordinarios;
    cola.encolar(Object.freeze({ ...turno }));
  }

  siguiente() {
    return this.#urgentes.desencolar() ?? this.#ordinarios.desencolar();
  }
}
