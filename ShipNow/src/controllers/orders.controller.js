import orderService from '../services/orders.service.js';
import { ORDER_STATUS } from '../constants/index.js';

// Obtener todas las órdenes
const getOrders = async (req, res) => {
  try {
    const filters = req.query;
    const orders = await orderService.getAllOrders(filters);
    
    res.json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Obtener orden por ID
const getOrderById = async (req, res) => {
  try {
    const order = await orderService.getOrderById(req.params.id);
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Orden no encontrada'
      });
    }
    
    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Obtener orden por número
const getOrderByNumber = async (req, res) => {
  try {
    const order = await orderService.getOrderByNumber(req.params.orderNumber);
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Orden no encontrada'
      });
    }
    
    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Crear orden (requiere userId del token)
const createOrder = async (req, res) => {
  try {
    const userId = req.body.userId || '6a7a804affd0508928ddfde3'; // Después vendrá del token
    
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Usuario no autenticado'
      });
    }
    
    const newOrder = await orderService.createOrder(req.body, userId);
    
    res.status(201).json({
      success: true,
      data: newOrder
    });
  } catch (error) {
    const status = error.message.includes('requeridos') || error.message.includes('incompletos') ? 400 : 500;
    res.status(status).json({
      success: false,
      message: error.message
    });
  }
};

// Actualizar orden
const updateOrder = async (req, res) => {
  try {
    const updatedOrder = await orderService.updateOrder(req.params.id, req.body);
    
    res.json({
      success: true,
      data: updatedOrder
    });
  } catch (error) {
    const status = error.message === 'Orden no encontrada' ? 404 : 400;
    res.status(status).json({
      success: false,
      message: error.message
    });
  }
};

// Actualizar estado de orden
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'El estado es requerido'
      });
    }
    
    const updatedOrder = await orderService.updateOrderStatus(req.params.id, status);
    
    res.json({
      success: true,
      data: updatedOrder
    });
  } catch (error) {
    const status = error.message.includes('Estado inválido') ? 400 : 
                   error.message === 'Orden no encontrada' ? 404 : 400;
    res.status(status).json({
      success: false,
      message: error.message
    });
  }
};

// Asignar delivery a orden
const assignDelivery = async (req, res) => {
  try {
    const { deliveryId } = req.body;
    
    if (!deliveryId) {
      return res.status(400).json({
        success: false,
        message: 'El ID del delivery es requerido'
      });
    }
    
    const updatedOrder = await orderService.assignDelivery(req.params.id, deliveryId);
    
    res.json({
      success: true,
      data: updatedOrder
    });
  } catch (error) {
    const status = error.message === 'Orden no encontrada' ? 404 : 400;
    res.status(status).json({
      success: false,
      message: error.message
    });
  }
};

// Eliminar orden
const deleteOrder = async (req, res) => {
  try {
    await orderService.deleteOrder(req.params.id);
    
    res.json({
      success: true,
      message: 'Orden eliminada correctamente'
    });
  } catch (error) {
    const status = error.message === 'Orden no encontrada' ? 404 : 400;
    res.status(status).json({
      success: false,
      message: error.message
    });
  }
};

// Obtener estadísticas
const getOrderStats = async (req, res) => {
  try {
    const stats = await orderService.getOrderStats();
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export default {
  getOrders,
  getOrderById,
  getOrderByNumber,
  createOrder,
  updateOrder,
  updateOrderStatus,
  assignDelivery,
  deleteOrder,
  getOrderStats
};