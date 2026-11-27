import { Router } from 'express';
import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  updateTask,
} from '../controllers/taskController.js';
import { requireAuth } from '../middleware/auth.js';
import { validateTaskPayload, validateTaskQuery } from '../middleware/validate.js';

const router = Router();

router.get('/', validateTaskQuery, getTasks);
router.get('/:id', getTaskById);
router.post('/', requireAuth, validateTaskPayload, createTask);
router.put('/:id', requireAuth, validateTaskPayload, updateTask);
router.delete('/:id', requireAuth, deleteTask);

export default router;
