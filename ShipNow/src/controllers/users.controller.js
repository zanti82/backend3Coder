import userService from '../services/users.service.js';

// Obtener todos los usuarios
const getUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Obtener usuario por ID
const getUserById = async (req, res) => {
  try {
    const userId = req.params.id;
    const user = await userService.getUserById(userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }
    
    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Crear usuario
const createUser = async (req, res) => {
  try {
    const newUser = await userService.createUser(req.body);
    res.status(201).json({
      success: true,
      data: newUser
    });
  } catch (error) {
    const status = error.message.includes('requeridos') || error.message.includes('registrado') ? 400 : 500;
    res.status(status).json({
      success: false,
      message: error.message
    });
  }
};

// Actualizar usuario
const updateUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const updatedUser = await userService.updateUser(userId, req.body);
    
    res.json({
      success: true,
      data: updatedUser
    });
  } catch (error) {
    const status = error.message === 'Usuario no encontrado' ? 404 : 400;
    res.status(status).json({
      success: false,
      message: error.message
    });
  }
};

// Eliminar usuario
const deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;
    await userService.deleteUser(userId);
    
    res.json({
      success: true,
      message: 'Usuario eliminado correctamente'
    });
  } catch (error) {
    const status = error.message === 'Usuario no encontrado' ? 404 : 500;
    res.status(status).json({
      success: false,
      message: error.message
    });
  }
};

export default {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
  };