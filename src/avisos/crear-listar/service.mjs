import { buscarPlazaRepository } from '../../plazas/crear-listar/repository.mjs';
import { crearAvisoRepository, listarAvisosPorPlazaRepository } from './repository.mjs';

export class PlazaInexistenteError extends Error {}

export async function crearAvisoService(plazaId, descripcion, prioridad) {
  const plaza = await buscarPlazaRepository(plazaId);
  if (!plaza) throw new PlazaInexistenteError('Plaza no encontrada');

  const id = Date.now();
  const aviso = { id, descripcion, prioridad, plazaId };
  await crearAvisoRepository(aviso);
  return aviso;
}

export async function listarAvisosPorPlazaService(plazaId, prioridad) {
  const plaza = await buscarPlazaRepository(plazaId);
  if (!plaza) throw new PlazaInexistenteError('Plaza no encontrada');

  const avisos = await listarAvisosPorPlazaRepository(plazaId, prioridad);
  return avisos.map(({ id, descripcion, prioridad: p }) => ({ id, descripcion, prioridad: p }));
}
