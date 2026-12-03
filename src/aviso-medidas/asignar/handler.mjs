import { asignarMedidaService, ReferenciaInexistenteError } from './service.mjs';

export async function handler(event) {
  const avisoId = Number(event.pathParameters.avisoId);
  const { medidaId } = JSON.parse(event.body || '{}');
  try {
    const vinculo = await asignarMedidaService(avisoId, Number(medidaId));
    return { statusCode: 201, body: JSON.stringify(vinculo) };
  } catch (error) {
    if (error instanceof ReferenciaInexistenteError) {
      return { statusCode: 404, body: JSON.stringify({ message: error.message }) };
    }
    if (error.name === 'ConditionalCheckFailedException') {
      return { statusCode: 409, body: JSON.stringify({ message: 'Esa medida ya está asignada a ese aviso' }) };
    }
    throw error;
  }
}
