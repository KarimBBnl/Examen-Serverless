import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_AVISO } from '../../models/plaza-aviso.model.mjs';

export async function modificarPrioridadRepository(id, prioridad) {
  const { Attributes } = await MODELO_AVISO.build(EntityRepository).update(
    { id, prioridad },
    {
      condition: { attr: 'id', exists: true },
      returnValues: 'ALL_NEW'
    }
  );
  return Attributes;
}
