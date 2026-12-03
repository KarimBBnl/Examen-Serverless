import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_AVISO_MEDIDA } from '../../models/medida-aviso-medida.model.mjs';

export async function listarVinculosPorMedidaRepository(medidaId) {
  const { Items = [] } = await MODELO_AVISO_MEDIDA.build(EntityRepository).query(
    { index: 'PorMedida', partition: medidaId }
  );
  return Items;
}
