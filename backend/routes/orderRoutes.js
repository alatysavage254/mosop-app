import express from 'express';
import {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  updateOrderStatus,
  deleteOrder,
  getOrdersBySupplier
} from '../controllers/orderController.js';
import { verifyToken, checkRole } from '../middleware/auth.js';

const router = express.Router();

router.get('/', verifyToken, checkRole(['admin', 'supplier']), getAllOrders);
router.get('/:id', verifyToken, checkRole(['admin', 'supplier']), getOrderById);
router.post('/', verifyToken, checkRole(['admin']), createOrder);
router.put('/:id', verifyToken, checkRole(['admin']), updateOrder);
router.patch('/:id/status', verifyToken, checkRole(['admin', 'supplier']), updateOrderStatus);
router.delete('/:id', verifyToken, checkRole(['admin']), deleteOrder);
router.get('/supplier/:supplierId', verifyToken, checkRole(['admin', 'supplier']), getOrdersBySupplier);

export default router;
