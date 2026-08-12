import User from '../models/user.model.js';
import { USER_ROLES } from '../constants/index.js';

// Crear usuario administrador
const createAdmin = async (userData) => {
  const adminData = {
    ...userData,
    role: USER_ROLES.ADMIN  // ✅ Usando constante
  };
  return await createUser(adminData);
};

// Obtener solo drivers
const getDrivers = async () => {
  return await User.find({ role: USER_ROLES.DRIVER });
};


// Obtener todos los usuarios
const getAllUsers = async () => {
  return await User.find();
};

// Obtener usuario por ID
const getUserById = async (id) => {
  const user = await User.findById(id);
  return user || null;
};

// Obtener usuario por email
const getUserByEmail = async (email) => {
  return await User.findOne({ email });
};

// Crear un nuevo usuario
const createUser = async (userData) => {
  const { name, email, password } = userData;
  
  // Validaciones
  if (!name || !email || !password) {
    throw new Error('Nombre, email y contraseña son requeridos');
  }
  
  // Verificar si el email ya existe
  const existingUser = await getUserByEmail(email);
  if (existingUser) {
    throw new Error('El email ya está registrado');
  }
  
  // Crear usuario
  const newUser = new User({
    name,
    email,
    password // ¡IMPORTANTE! Luego hashearemos la contraseña
  });
  
  await newUser.save();
  return newUser;
};

// Actualizar usuario
const updateUser = async (id, userData) => {
  const user = await User.findById(id);
  
  if (!user) {
    throw new Error('Usuario no encontrado');
  }
  
  // Actualizar solo los campos permitidos
  const allowedUpdates = ['name', 'email', 'role'];
  const updates = {};
  
  allowedUpdates.forEach(field => {
    if (userData[field] !== undefined) {
      updates[field] = userData[field];
    }
  });
  
  // Si se actualiza el email, verificar que no exista otro usuario con ese email
  if (updates.email && updates.email !== user.email) {
    const existingUser = await getUserByEmail(updates.email);
    if (existingUser) {
      throw new Error('El email ya está registrado por otro usuario');
    }
  }
  
  const updatedUser = await User.findByIdAndUpdate(
    id,
    updates,
    { new: true, runValidators: true }
  );
  
  return updatedUser;
};

// Eliminar usuario
const deleteUser = async (id) => {
  const user = await User.findByIdAndDelete(id);
  
  if (!user) {
    throw new Error('Usuario no encontrado');
  }
  
  return true;
};

export default {  
    createAdmin,
    getDrivers,  
    getAllUsers,
    getUserById,
    getUserByEmail,
    createUser,
    updateUser,
    deleteUser
  };