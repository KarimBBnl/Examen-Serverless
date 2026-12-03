import {
  crearAvisoService,
  listarAvisosPorPlazaService,
  PlazaInexistenteError
} from './service.mjs';

export async function crearHandler(event) {
  const plazaId = Number(event.pathParameters.plazaId);
  const { descripcion, prioridad } = JSON.parse(event.body || '{}');
  try {
    const aviso = await crearAvisoService(plazaId, descripcion, Number(prioridad));
    return { statusCode: 201, body: JSON.stringify(aviso) };
  } catch (error) {
    if (error instanceof PlazaInexistenteError) {
      return { statusCode: 404, body: JSON.stringify({ message: error.message }) };
    }
    throw error;
  }
}

export async function listarPorPlazaHandler(event) {
  const plazaId = Number(event.pathParameters.plazaId);
  const prioridadRaw = event.queryStringParameters?.prioridad;
  const prioridad = prioridadRaw !== undefined ? Number(prioridadRaw) : null;
  try {
    const avisos = await listarAvisosPorPlazaService(plazaId, prioridad);
    return { statusCode: 200, body: JSON.stringify(avisos) };
  } catch (error) {
    if (error instanceof PlazaInexistenteError) {
      return { statusCode: 404, body: JSON.stringify({ message: error.message }) };
    }
    throw error;
  }
}
