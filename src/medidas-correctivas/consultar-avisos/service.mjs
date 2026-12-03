import { buscarMedidaRepository } from '../crear-listar/repository.mjs';
import { buscarAvisoRepository } from '../../avisos/crear-listar/repository.mjs';
import { listarVinculosPorMedidaRepository } from './repository.mjs';

export class MedidaInexistenteError extends Error {}

export async function consultarAvisosPorMedidaService(medidaId, prioridadMinima) {
  const medida = await buscarMedidaRepository(medidaId);
  if (!medida) throw new MedidaInexistenteError('Medida correctiva no encontrada');

  // Paso 1: Usar GSI PorMedida en AVISO_MEDIDA para saber qué avisoId tienen esta medida
  const vinculos = await listarVinculosPorMedidaRepository(medidaId);

  // Paso 2: Como DynamoDB no tiene JOIN, traemos cada Aviso completo por su ID
  const avisos = await Promise.all(vinculos.map((v) => buscarAvisoRepository(v.avisoId)));

  // Paso 3: Filtrar por prioridadMinima, ordenar de mayor a menor y proyectar campos
  return avisos
    .filter((a) => a && a.prioridad >= prioridadMinima)
    .sort((a, b) => b.prioridad - a.prioridad)
    .map(({ id, descripcion, prioridad }) => ({ id, descripcion, prioridad }));
}
