import express from 'express';
import { PrismaClient } from '@prisma/client';
import asyncHandler from '../utils/asyncHandler.js';
import putUser from '../rutas_patch/put.js';
import deleteUser from '../rutas_patch/delete.js';
import AppError from '../utils/AppError.js'; // asegúrate de tenerlo

const router = express.Router();
const prisma = new PrismaClient();

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Crear un nuevo usuario
 *     tags: [Usuarios]
 */
router.post('/', asyncHandler(async (req, res, next) => {
  const { name, email, age } = req.body;

  // Validación
  if (!name || !email) {
    throw new AppError('name y email son obligatorios', 400, 'ValidationError');
  }

  // Guardar en la base de datos con Prisma
  const newUser = await prisma.user.create({
    data: { name, email, age },
  });

  res.status(201).json({
    message: 'Usuario creado exitosamente',
    data: newUser,
  });
}));

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Obtener todos los usuarios
 *     tags: [Usuarios]
 */
router.get('/', asyncHandler(async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
}));

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Obtener un usuario por id
 *     tags: [Usuarios]
 */
router.get('/:id', asyncHandler(async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: parseInt(req.params.id) }, // Prisma maneja Int, no uuid por defecto
  });

  if (!user) throw new AppError('Usuario no encontrado', 404, 'NotFound');

  res.json(user);
}));

/**
 * @swagger
 * /users/{id}:
 *   patch:
 *     summary: Actualiza parcialmente un usuario
 *     tags: [Usuarios]
 */
router.patch('/:id', asyncHandler(async (req, res) => {
  const { name, email, age } = req.body;

  const user = await prisma.user.update({
    where: { id: parseInt(req.params.id) },
    data: { name, email, age },
  });

  res.json({
    message: 'Usuario actualizado',
    data: user,
  });
}));

// PUT y DELETE aún los tienes separados
router.put('/:id', putUser);
router.use('/', deleteUser);

export default router;
