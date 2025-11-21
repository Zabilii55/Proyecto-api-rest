import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import express from 'express';
import usersRouter from './rutas/users.js';
import errorHandler from './middleware/error_handler.js';
import loggers from './middleware/loggers.js';

const app = express();
const PORT = 3000;

app.use(express.json()); // Para leer JSON del cuerpo
app.use(loggers); // Primero el logger, así registra todas las peticiones

// Configuración de Swagger (se coloca aquí porque es una "ruta" especial)
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Usuarios',
      version: '1.0.0',
      description: 'Documentación de mi API REST con Swagger',
    },
  },
  apis: ['./rutas/*.js'], // Los archivos de rutas donde pondrás la documentación
};
const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('¡Hola, API!');
});

// Rutas para usuarios
app.use('/users', usersRouter);

// Middleware de errores SIEMPRE al final
app.use(errorHandler);

// Captura de errores de proceso (fuera de Express)
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  // process.exit(1); en casos graves
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
