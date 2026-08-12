import app from './app.js';
import { config } from './config/index.js';
import connectDB from './config/database.js';

// Conectar a MongoDB
try {
  await connectDB();
  console.log('Conectado a MongoDB Atlas');
} catch (error) {
  console.error('Error al conectar a MongoDB:', error.message);
  process.exit(1);
}

// Levantar servidor
app.listen(config.port, () => {
  console.log(`Servidor corriendo en http://localhost:${config.port}`);
  console.log(`Entorno: ${config.nodeEnv}`);
});