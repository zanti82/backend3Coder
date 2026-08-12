import express from 'express';
import orderController from '../controllers/orders.controller.js';

const router = express.Router();

// Rutas específicas (NO dinámicas) PRIMERO
router.get('/stats', orderController.getOrderStats);

// Rutas dinámicas DESPUÉS
router.get('/', orderController.getOrders);
router.post('/', orderController.createOrder);
router.get('/number/:orderNumber', orderController.getOrderByNumber);
router.get('/:id', orderController.getOrderById);
router.put('/:id', orderController.updateOrder);
router.patch('/:id/status', orderController.updateOrderStatus);
router.patch('/:id/assign', orderController.assignDelivery);
router.delete('/:id', orderController.deleteOrder);

export default router;