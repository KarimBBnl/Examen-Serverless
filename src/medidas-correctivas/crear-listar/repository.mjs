import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_MEDIDA } from '../../models/medida-aviso-medida.model.mjs';

export async function crearMedidaRepository(medida) {
  await MODELO_MEDIDA.build(EntityRepository).put(
    medida,
    { condition: { attr: 'id', exists: false } }
  );
}

export async function buscarMedidaRepository(id) {
  const { Item } = await MODELO_MEDIDA.build(EntityRepository).get(
    { id },
    { consistent: true }
  );
  return Item ?? null;
}

export async function listarMedidasRepository() {
  const { Items = [] } = await MODELO_MEDIDA.build(EntityRepository).scan(
    { consistent: true }
  );
  return Items;
}
