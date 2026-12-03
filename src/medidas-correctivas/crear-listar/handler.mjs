import { crearMedidaService, listarMedidasService } from './service.mjs';

export async function crearHandler(event) {
  const { nombre } = JSON.parse(event.body || '{}');
  const medida = await crearMedidaService(nombre);
  return { statusCode: 201, body: JSON.stringify(medida) };
}

export async function listarHandler() {
  const medidas = await listarMedidasService();
  return { statusCode: 200, body: JSON.stringify(medidas) };
}
