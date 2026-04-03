import express from 'express';
import {
  getAllSuppliers,
  getSupplierById,
  createSupplier,
  updateSupplier,
  deleteSupplier
} from '../controllers/supplierController.js';
import { verifyToken, checkRole } from '../middleware/auth.js';

const router = express.Router();

router.get('/', verifyToken, checkRole(['admin', 'supplier']), getAllSuppliers);
router.get('/:id', verifyToken, checkRole(['admin', 'supplier']), getSupplierById);
router.post('/', verifyToken, checkRole(['admin']), createSupplier);
router.put('/:id', verifyToken, checkRole(['admin', 'supplier']), updateSupplier);
router.delete('/:id', verifyToken, checkRole(['admin']), deleteSupplier);

export default router;
