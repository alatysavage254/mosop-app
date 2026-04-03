import express from 'express';
import {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
} from '../controllers/studentController.js';
import { verifyToken, checkRole } from '../middleware/auth.js';

const router = express.Router();

router.get('/', verifyToken, checkRole(['admin', 'school']), getAllStudents);
router.get('/:id', verifyToken, checkRole(['admin', 'school']), getStudentById);
router.post('/', verifyToken, checkRole(['admin', 'school']), createStudent);
router.put('/:id', verifyToken, checkRole(['admin', 'school']), updateStudent);
router.delete('/:id', verifyToken, checkRole(['admin']), deleteStudent);

export default router;
