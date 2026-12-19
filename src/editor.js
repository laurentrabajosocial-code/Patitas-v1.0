import { Pila } from './pila.js';

export class EditorHistorial {
  #hechas = new Pila();
  #revertidas = new Pila();

  constructor(historiales) {
    this.historiales = historiales;
  }

  agregar(mascota, atencion) {
    const lista = this.historiales.lista(mascota);
    const indice = lista.longitud;
    const dato = this.historiales.registrar(mascota, atencion);
    this.#hechas.apilar({ tipo: 'agregar', mascota, dato, indice });
    this.#revertidas.limpiar();
    return dato;
  }

  eliminar(mascota, id) {
    const extraido = this.historiales.retirar(mascota, id);
    if (!extraido) return null;
    this.#hechas.apilar({ tipo: 'eliminar', mascota, ...extraido });
    this.#revertidas.limpiar();
    return extraido.dato;
  }

  deshacer() {
    const accion = this.#hechas.cima();
    if (!accion) return false;
    if (accion.tipo === 'agregar') {
      if (!this.historiales.retirar(accion.mascota, accion.dato.id)) throw new Error('El historial cambió fuera del editor');
    } else this.historiales.registrar(accion.mascota, accion.dato, accion.indice);
    this.#hechas.desapilar();
    this.#revertidas.apilar(accion);
    return true;
  }

  rehacer() {
    const accion = this.#revertidas.cima();
    if (!accion) return false;
    if (accion.tipo === 'agregar') this.historiales.registrar(accion.mascota, accion.dato, accion.indice);
    else if (!this.historiales.retirar(accion.mascota, accion.dato.id)) throw new Error('El historial cambió fuera del editor');
    this.#revertidas.desapilar();
    this.#hechas.apilar(accion);
    return true;
  }
}
