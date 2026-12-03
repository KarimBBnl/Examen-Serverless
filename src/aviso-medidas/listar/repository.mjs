import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_AVISO_MEDIDA } from '../../models/medida-aviso-medida.model.mjs';

export async function listarVinculosDeAvisoRepository(avisoId, estado = null) {
  const options = {
    consistent: true,
    ...(estado ? { filters: { AvisoMedida: { attr: 'estado', eq: estado } } } : {})
  };

  const { Items = [] } = await MODELO_AVISO_MEDIDA.build(EntityRepository).query(
    { partition: avisoId },
    options
  );
  return Items;
}
