import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// PATCH: actualización parcial
export default async function patchUser(req, res, next) {
  try {
    const { id } = req.params;
    const cambios = req.body;

    // Actualizamos solo los campos que llegan en el body
    const updatedUser = await prisma.user.update({
      where: { id: id },
      data: cambios,   // Prisma ignora lo que no exista en el modelo
    });

    res.json({
      message: 'Usuario actualizado parcialmente',
      data: updatedUser,
    });
  } catch (err) {
    if (err.code === 'P2025') {
      return res.status(404).json({ error: `Usuario con ID ${req.params.id} no encontrado.` });
    }
    next(err); // Delega al errorHandler
  }
}
