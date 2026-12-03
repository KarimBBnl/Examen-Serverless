import { consultarAvisosPorMedidaService, MedidaInexistenteError } from './service.mjs';

export async function handler(event) {
  const medidaId = Number(event.pathParameters.medidaId);
  const prioridadMinima = Number(event.queryStringParameters?.prioridadMinima ?? 0);
  try {
    const avisos = await consultarAvisosPorMedidaService(medidaId, prioridadMinima);
    return { statusCode: 200, body: JSON.stringify(avisos) };
  } catch (error) {
    if (error instanceof MedidaInexistenteError) {
      return { statusCode: 404, body: JSON.stringify({ message: error.message }) };
    }
    throw error;
  }
}
