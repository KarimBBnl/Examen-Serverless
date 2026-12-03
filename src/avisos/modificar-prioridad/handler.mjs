import { modificarPrioridadService } from './service.mjs';

export async function handler(event) {
  const id = Number(event.pathParameters.avisoId);
  const { prioridad } = JSON.parse(event.body || '{}');
  try {
    const actualizado = await modificarPrioridadService(id, Number(prioridad));
    return { statusCode: 200, body: JSON.stringify(actualizado) };
  } catch (error) {
    if (error.name === 'ConditionalCheckFailedException') {
      return { statusCode: 404, body: JSON.stringify({ message: 'Aviso no encontrado' }) };
    }
    throw error;
  }
}
