import { crearMedidaRepository, listarMedidasRepository } from './repository.mjs';

export async function crearMedidaService(nombre) {
  const id = Date.now();
  const medida = { id, nombre };
  await crearMedidaRepository(medida);
  return medida;
}

export function listarMedidasService() {
  return listarMedidasRepository();
}
