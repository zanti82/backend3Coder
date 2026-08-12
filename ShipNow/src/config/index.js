import dotenv from 'dotenv';

dotenv.config();

// Validación de variables obligatorias
const requiredEnvVars = ['MONGODB_URI', 'JWT_SECRET'];

requiredEnvVars.forEach((envVar) => {
  if (!process.env[envVar]) {
    throw new Error(`Falta configurar la variable de entorno: ${envVar}`);
  }
});

// Exportación de configuración
export const config = {
  port: process.env.PORT || 8080,
  mongoUri: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  nodeEnv: process.env.NODE_ENV
};

//  Opcional: Mostrar configuración en desarrollo
if (config.nodeEnv === 'development') {
  console.log('   Configuración cargada:');
  console.log(`   PORT: ${config.port}`);
  console.log(`   NODE_ENV: ${config.nodeEnv}`);
  console.log(`   MONGODB_URI: ${config.mongoUri.replace(/\/\/.*@/, '//****:****@')}`); // Oculta credenciales
  console.log(`   JWT_SECRET: ${config.jwtSecret ? '✅ Configurado' : '❌ No configurado'}`);
}