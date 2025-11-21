import express from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const router = express.Router();

router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    // Intenta borrar el usuario
    const deletedUser = await prisma.user.delete({
      where: { id: id }, // Prisma busca por clave primaria
    });

    res.json({ message: `Usuario con ID ${id} eliminado.`, user: deletedUser });
  } catch (err) {
    // Prisma lanza un error si el usuario no existe
    if (err.code === 'P2025') {
      return res.status(404).json({ message: `Usuario con ID ${req.params.id} no encontrado.` });
    }

    // Cualquier otro error se lo pasamos al middleware de errores
    next(err);
  }
});

export default router;
