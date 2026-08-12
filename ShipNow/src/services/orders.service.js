import Order from '../models/order.model.js';
import { ORDER_STATUS, PAYMENT_STATUS } from '../constants/index.js';

// Obtener todas las órdenes (con filtros)
const getAllOrders = async (filters = {}) => {
  const query = {};
  
  if (filters.status) query.status = filters.status;
  if (filters.clientEmail) query['client.email'] = filters.clientEmail;
  if (filters.priority) query.priority = filters.priority;
  if (filters.fromDate || filters.toDate) {
    query.deliveryDate = {};
    if (filters.fromDate) query.deliveryDate.$gte = new Date(filters.fromDate);
    if (filters.toDate) query.deliveryDate.$lte = new Date(filters.toDate);
  }
  
  return await Order.find(query)
    .populate('assignedDelivery')
    .populate('createdBy', 'name email')
    .sort({ createdAt: -1 });
};

// Obtener orden por ID
const getOrderById = async (id) => {
  return await Order.findById(id)
    .populate('assignedDelivery')
    .populate('createdBy', 'name email');
};

// Obtener orden por número
const getOrderByNumber = async (orderNumber) => {
  return await Order.findOne({ orderNumber })
    .populate('assignedDelivery')
    .populate('createdBy', 'name email');
};

// Crear orden
const createOrder = async (orderData, userId) => {
  const { client, items, paymentMethod, deliveryDate, priority, notes } = orderData;
  
  // Validaciones
  if (!client || !items || !paymentMethod || !deliveryDate) {
    throw new Error('Datos incompletos: cliente, items, método de pago y fecha de entrega son requeridos');
  }
  
  if (!items || items.length === 0) {
    throw new Error('La orden debe tener al menos un item');
  }
  
  // Calcular subtotales
  const processedItems = items.map(item => ({
    ...item,
    subtotal: item.quantity * item.price
  }));
  
  const total = processedItems.reduce((sum, item) => sum + item.subtotal, 0);
  
  const newOrder = new Order({
    client,
    items: processedItems,
    total,
    paymentMethod,
    deliveryDate,
    priority: priority || 'normal',
    notes,
    status: ORDER_STATUS.CREATED,
    paymentStatus: PAYMENT_STATUS.PENDING,
    createdBy: userId
  });
  
  await newOrder.save();
  return await newOrder.populate('createdBy', 'name email');
};

// Actualizar orden
const updateOrder = async (id, updateData) => {
  const order = await Order.findById(id);
  
  if (!order) {
    throw new Error('Orden no encontrada');
  }
  
  // No permitir actualizar órdenes entregadas o canceladas
  if (order.status === ORDER_STATUS.DELIVERED || order.status === ORDER_STATUS.CANCELLED) {
    throw new Error('No se puede modificar una orden entregada o cancelada');
  }
  
  // Si se actualizan items, recalcular total
  if (updateData.items) {
    const processedItems = updateData.items.map(item => ({
      ...item,
      subtotal: item.quantity * item.price
    }));
    updateData.total = processedItems.reduce((sum, item) => sum + item.subtotal, 0);
    updateData.items = processedItems;
  }
  
  const updatedOrder = await Order.findByIdAndUpdate(
    id,
    updateData,
    { new: true, runValidators: true }
  ).populate('createdBy', 'name email');
  
  return updatedOrder;
};

// Actualizar estado de la orden
const updateOrderStatus = async (id, status) => {
  const validStatuses = Object.values(ORDER_STATUS);
  
  if (!validStatuses.includes(status)) {
    throw new Error(`Estado inválido. Estados permitidos: ${validStatuses.join(', ')}`);
  }
  
  const order = await Order.findById(id);
  
  if (!order) {
    throw new Error('Orden no encontrada');
  }
  
  // Validar transiciones de estado
  const currentStatus = order.status;
  if (currentStatus === ORDER_STATUS.DELIVERED || currentStatus === ORDER_STATUS.CANCELLED) {
    throw new Error(`No se puede cambiar el estado de una orden ${currentStatus}`);
  }
  
  order.status = status;
  await order.save();
  
  return await order.populate('createdBy', 'name email');
};

// Asignar delivery a una orden
const assignDelivery = async (orderId, deliveryId) => {
  const order = await Order.findById(orderId);
  
  if (!order) {
    throw new Error('Orden no encontrada');
  }
  
  if (order.status !== ORDER_STATUS.CREATED) {
    throw new Error('Solo se pueden asignar deliveries a órdenes creadas');
  }
  
  order.assignedDelivery = deliveryId;
  order.status = ORDER_STATUS.ASSIGNED;
  await order.save();
  
  return await order.populate(['assignedDelivery', 'createdBy']);
};

// Eliminar orden
const deleteOrder = async (id) => {
  const order = await Order.findById(id);
  
  if (!order) {
    throw new Error('Orden no encontrada');
  }
  
  // No eliminar órdenes entregadas
  if (order.status === ORDER_STATUS.DELIVERED) {
    throw new Error('No se puede eliminar una orden entregada');
  }
  
  await Order.findByIdAndDelete(id);
  return true;
};

// Obtener estadísticas
const getOrderStats = async () => {
  const stats = await Order.aggregate([
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
        totalRevenue: { $sum: '$total' }
      }
    }
  ]);
  
  const totalOrders = await Order.countDocuments();
  const totalRevenue = await Order.aggregate([
    { $match: { status: ORDER_STATUS.DELIVERED } },
    { $group: { _id: null, total: { $sum: '$total' } } }
  ]);
  
  return {
    byStatus: stats,
    totalOrders,
    totalRevenue: totalRevenue[0]?.total || 0
  };
};

export default {
  getAllOrders,
  getOrderById,
  getOrderByNumber,
  createOrder,
  updateOrder,
  updateOrderStatus,
  assignDelivery,
  deleteOrder,
  getOrderStats
};