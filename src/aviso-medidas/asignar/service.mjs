import { buscarAvisoRepository } from '../../avisos/crear-listar/repository.mjs';
import { buscarMedidaRepository } from '../../medidas-correctivas/crear-listar/repository.mjs';
import { crearAvisoMedidaRepository } from './repository.mjs';

export class ReferenciaInexistenteError extends Error {}

export async function asignarMedidaService(avisoId, medidaId) {
  const aviso = await buscarAvisoRepository(avisoId);
  const medida = await buscarMedidaRepository(medidaId);
  if (!aviso || !medida) {
    throw new ReferenciaInexistenteError('No existe el aviso o la medida correctiva');
  }

  // Regla del PDF: al asignar empieza siempre como 'pendiente'
  const vinculo = { avisoId, medidaId, estado: 'pendiente' };
  await crearAvisoMedidaRepository(vinculo);
  return vinculo;
}
