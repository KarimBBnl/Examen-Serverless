import { modificarPrioridadRepository } from './repository.mjs';

export function modificarPrioridadService(id, prioridad) {
  return modificarPrioridadRepository(id, prioridad);
}
