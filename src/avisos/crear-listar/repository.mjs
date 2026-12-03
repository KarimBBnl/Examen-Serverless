import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_AVISO } from '../../models/plaza-aviso.model.mjs';

export async function crearAvisoRepository(aviso) {
  await MODELO_AVISO.build(EntityRepository).put(
    aviso,
    { condition: { attr: 'id', exists: false } }
  );
}

export async function buscarAvisoRepository(id) {
  const { Item } = await MODELO_AVISO.build(EntityRepository).get(
    { id },
    { consistent: true }
  );
  return Item ?? null;
}

export async function listarAvisosPorPlazaRepository(plazaId, prioridad = null) {
  const options = prioridad === null
    ? {}
    : { filters: { Aviso: { attr: 'prioridad', eq: prioridad } } };

  const { Items = [] } = await MODELO_AVISO.build(EntityRepository).query(
    { index: 'PorPlaza', partition: plazaId },
    options
  );
  return Items;
}
