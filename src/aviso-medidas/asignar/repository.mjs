import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_AVISO_MEDIDA } from '../../models/medida-aviso-medida.model.mjs';

export async function crearAvisoMedidaRepository(vinculo) {
  await MODELO_AVISO_MEDIDA.build(EntityRepository).put(
    vinculo,
    { condition: { attr: 'avisoId', exists: false } }
  );
}
