import mongoose from 'mongoose';
import { config } from './index.js';


const connectDB = async () => {
  try {
    await mongoose.connect(config.mongoUri);
    console.log('Conectado a MongoDB Atlas correctamente');
  } catch (error) {
    console.error('Error al conectar a MongoDB:', error.message);
    process.exit(1); // Detener la aplicación si no hay conexión
  }
};

export default connectDB;