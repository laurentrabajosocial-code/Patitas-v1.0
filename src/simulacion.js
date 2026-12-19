import { Recepcion } from './recepcion.js';

export const turnosEjemplo = [
  { id: 'T01', mascota: 'Nube', llegada: 0, duracion: 8, urgente: false },
  { id: 'T02', mascota: 'Coco', llegada: 2, duracion: 6, urgente: false },
  { id: 'T03', mascota: 'Brisa', llegada: 3, duracion: 4, urgente: true },
  { id: 'T04', mascota: 'Canela', llegada: 5, duracion: 3, urgente: true },
  { id: 'T05', mascota: 'Sol', llegada: 18, duracion: 5, urgente: false }
];

export function simular(turnos) {
  const sala = new Recepcion();
  // El orden original resuelve empates de llegada (sort estable).
  const entradas = [...turnos];
  for (const turno of entradas) {
    // Validar todas las entradas antes de avanzar el reloj.
    if (!turno || !Number.isSafeInteger(turno.llegada) || turno.llegada < 0 ||
        !Number.isSafeInteger(turno.duracion) || turno.duracion <= 0)
      throw new TypeError('Llegada o duración inválida');
  }
  entradas.sort((a, b) => a.llegada - b.llegada);
  const atendidos = [];
  let minuto = 0;
  let i = 0;
  while (i < entradas.length || sala.pendientes) {
    if (!sala.pendientes && i < entradas.length) minuto = Math.max(minuto, entradas[i].llegada);
    while (i < entradas.length && entradas[i].llegada <= minuto)
      sala.recibir(entradas[i++]);
    const turno = sala.siguiente();
    if (!turno) continue;
    const inicio = minuto;
    minuto += turno.duracion;
    atendidos.push({ ...turno, inicio, fin: minuto, espera: inicio - turno.llegada });
  }
  return atendidos;
}

function resumen(filas) {
  const total = filas.reduce((suma, t) => suma + t.espera, 0);
  return { cantidad: filas.length, promedio: filas.length ? total / filas.length : 0,
    maxima: filas.reduce((maximo, t) => Math.max(maximo, t.espera), 0) };
}

export function reporteEsperas(filas) {
  return {
    general: resumen(filas),
    urgentes: resumen(filas.filter(t => t.urgente)),
    ordinarios: resumen(filas.filter(t => !t.urgente))
  };
}
