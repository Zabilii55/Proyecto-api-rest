import { Prisma } from '@prisma/client';

export default function errorHandler(err, req, res, next) {
  console.error('❌ Error capturado:', err);

  let status = err.status || 500;
  let type = err.type || err.name || 'InternalServerError';
  let message = err.message || 'Error interno del servidor';

  // Manejo específico para Prisma
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    type = 'PrismaClientKnownRequestError';

    switch (err.code) {
      case 'P2002': // Unique constraint failed
        status = 400;
        message = `Ya existe un registro con ese valor único (${err.meta?.target})`;
        break;
      case 'P2025': // Record not found
        status = 404;
        message = 'Registro no encontrado';
        break;
      default:
        status = 400;
        message = `Error de Prisma (código ${err.code})`;
        break;
    }
  }

  // Extraer "dónde ocurrió"
  let where = null;
  if (err.stack) {
    const lines = err.stack.split('\n').map(l => l.trim()).filter(Boolean);
    if (lines.length >= 2) {
      where = lines[1].replace(/^at\s+/, '');
    }
  }

  res.status(status).json({
    error: true,
    type,
    message,
    where,
  });
}
