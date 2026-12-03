import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_PLAZA } from '../../models/plaza-aviso.model.mjs';

export async function crearPlazaRepository(plaza) {
  await MODELO_PLAZA.build(EntityRepository).put(
    plaza,
    { condition: { attr: 'id', exists: false } }
  );
}

export async function buscarPlazaRepository(id) {
  const { Item } = await MODELO_PLAZA.build(EntityRepository).get(
    { id },
    { consistent: true }
  );
  return Item ?? null;
}

export async function listarPlazasRepository() {
  const { Items = [] } = await MODELO_PLAZA.build(EntityRepository).scan(
    { consistent: true }
  );
  return Items;
}
