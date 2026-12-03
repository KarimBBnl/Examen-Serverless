import { buscarMedidaRepository } from '../../medidas-correctivas/crear-listar/repository.mjs';
import { listarVinculosDeAvisoRepository } from './repository.mjs';

export async function listarMedidasDeAvisoService(avisoId, estado) {
  // Paso 1: Obtener vínculos (AVISO_ID -> ID_MEDIDA, ESTADO)
  const vinculos = await listarVinculosDeAvisoRepository(avisoId, estado);

  // Paso 2: Simular el JOIN obteniendo el nombre de cada MedidaCorrectiva
  const resultados = await Promise.all(
    vinculos.map(async (v) => {
      const medida = await buscarMedidaRepository(v.medidaId);
      return {
        id: v.medidaId,
        nombre: medida?.nombre ?? '',
        estado: v.estado
      };
    })
  );
  return resultados;
}
