import { ListaEnlazada } from './lista.js';

export class Historiales {
  #registros = new Map();

  lista(mascota) {
    if (!this.#registros.has(mascota)) this.#registros.set(mascota, new ListaEnlazada());
    return this.#registros.get(mascota);
  }

  registrar(mascota, atencion, indice) {
    if (typeof mascota !== 'string' || !mascota.trim()) throw new TypeError('Mascota requerida');
    if (!atencion || typeof atencion.id !== 'string' || !atencion.id.trim() ||
        typeof atencion.servicio !== 'string' || !atencion.servicio.trim() ||
        !Number.isSafeInteger(atencion.costo) || atencion.costo < 0)
      throw new TypeError('La atención requiere id, servicio y costo entero en COP');
    const lista = this.lista(mascota);
    if (lista.buscar(a => a.id === atencion.id)) throw new Error('ID de atención duplicado');
    const copia = Object.freeze({ ...atencion });
    if (indice === undefined) lista.agregar(copia);
    else lista.insertarEn(indice, copia);
    return copia;
  }

  retirar(mascota, id) {
    return this.#registros.get(mascota)?.extraer(a => a.id === id) ?? null;
  }

  reporte() {
    return [...this.#registros].map(([mascota, lista]) => {
      let total = 0;
      for (const atencion of lista) total += atencion.costo;
      return { mascota, cantidad: lista.longitud, total };
    });
  }
}
