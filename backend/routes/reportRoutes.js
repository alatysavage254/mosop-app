import express from 'express';
import {
  getDashboardStats,
  getMealStatistics,
  getStudentAttendance,
  getSupplierPerformance
} from '../controllers/reportController.js';
import { verifyToken, checkRole } from '../middleware/auth.js';

const router = express.Router();

router.get('/dashboard', verifyToken, getDashboardStats);
router.get('/meals', verifyToken, checkRole(['admin', 'school']), getMealStatistics);
router.get('/attendance', verifyToken, checkRole(['admin', 'school']), getStudentAttendance);
router.get('/suppliers', verifyToken, checkRole(['admin']), getSupplierPerformance);

export default router;
