import { listarMedidasDeAvisoService } from './service.mjs';

export async function handler(event) {
  const avisoId = Number(event.pathParameters.avisoId);
  const estado = event.queryStringParameters?.estado ?? null;
  const resultado = await listarMedidasDeAvisoService(avisoId, estado);
  return { statusCode: 200, body: JSON.stringify(resultado) };
}
