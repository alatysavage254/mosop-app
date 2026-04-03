import express from 'express';
import {
  getAllMeals,
  getMealById,
  createMeal,
  updateMeal,
  deleteMeal,
  getMealsByStudent
} from '../controllers/mealController.js';
import { verifyToken, checkRole } from '../middleware/auth.js';

const router = express.Router();

router.get('/', verifyToken, checkRole(['admin', 'school']), getAllMeals);
router.get('/:id', verifyToken, checkRole(['admin', 'school']), getMealById);
router.post('/', verifyToken, checkRole(['admin', 'school']), createMeal);
router.put('/:id', verifyToken, checkRole(['admin', 'school']), updateMeal);
router.delete('/:id', verifyToken, checkRole(['admin']), deleteMeal);
router.get('/student/:studentId', verifyToken, checkRole(['admin', 'school']), getMealsByStudent);

export default router;
