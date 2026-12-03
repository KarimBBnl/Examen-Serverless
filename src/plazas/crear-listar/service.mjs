import { crearPlazaRepository, listarPlazasRepository } from './repository.mjs';

export async function crearPlazaService(nombre, superficieM2) {
  const id = Date.now();
  const plaza = { id, nombre, superficieM2 };
  await crearPlazaRepository(plaza);
  return plaza;
}

export async function listarPlazasService(minimo) {
  const plazas = await listarPlazasRepository();
  const filtradas = minimo === null
    ? plazas
    : plazas.filter((p) => p.superficieM2 >= minimo);

  // Ordenadas de mayor a menor por superficieM2
  return filtradas.sort((a, b) => b.superficieM2 - a.superficieM2);
}
