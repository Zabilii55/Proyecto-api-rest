import express from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const router = express.Router();

router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;     // ID de la URL
    const newData = req.body;      // Nuevos datos enviados en el body

    // Intentamos actualizar el usuario
    const updatedUser = await prisma.user.update({
      where: { id: id },   // Buscamos por clave primaria
      data: newData,       // Reemplazamos con los nuevos datos
    });

    res.json({
      message: "Usuario reemplazado con éxito",
      data: updatedUser,
    });
  } catch (err) {
    if (err.code === 'P2025') {
      return res.status(404).json({ error: `Usuario con ID ${req.params.id} no encontrado.` });
    }
    next(err); // Otro error -> lo maneja tu errorHandler
  }
});

export default router;
