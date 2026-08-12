import express from 'express';
import usersRouter from './routes/users.router.js';
import ordersRouter from './routes/orders.router.js';
// import deliveriesRouter from './routes/deliveries.router.js'; // Lo agregaremos después

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/users', usersRouter);
app.use('/api/orders', ordersRouter);
// app.use('/api/deliveries', deliveriesRouter);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: '🚀 API ShipNow funcionando correctamente' });
});

// Manejo 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor',
    ...(process.env.NODE_ENV === 'development' && { error: err.message })
  });
});

export default app;