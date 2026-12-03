import { crearPlazaService, listarPlazasService } from './service.mjs';

export async function crearHandler(event) {
  const { nombre, superficieM2 } = JSON.parse(event.body || '{}');
  const plaza = await crearPlazaService(nombre, Number(superficieM2));
  return { statusCode: 201, body: JSON.stringify(plaza) };
}

export async function listarHandler(event) {
  const minimoRaw = event.queryStringParameters?.minimo;
  const minimo = minimoRaw !== undefined ? Number(minimoRaw) : null;
  const plazas = await listarPlazasService(minimo);
  return { statusCode: 200, body: JSON.stringify(plazas) };
}
