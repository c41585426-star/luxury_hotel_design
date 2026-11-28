import express from 'express';
import { z } from 'zod';
import { protect } from '../middleware/auth.js';
import { AppError } from '../middleware/errorHandler.js';
import { validateBody } from '../middleware/validate.js';
import { Task } from '../models/Task.js';

const router = express.Router();

const createTaskSchema = z.object({
  title: z.string().trim().min(2, 'Title must be at least 2 characters').max(140),
  description: z.string().trim().max(1000).optional().default(''),
  category: z.enum(['itinerary', 'concierge', 'dining', 'wellness', 'general']).optional().default('concierge'),
  priority: z.enum(['low', 'medium', 'high']).optional().default('medium'),
  status: z.enum(['pending', 'in_progress', 'completed']).optional().default('pending'),
  dueDate: z.string().trim().max(40).optional().default(''),
});

const updateTaskSchema = z
  .object({
    title: z.string().trim().min(2).max(140).optional(),
    description: z.string().trim().max(1000).optional(),
    category: z.enum(['itinerary', 'concierge', 'dining', 'wellness', 'general']).optional(),
    priority: z.enum(['low', 'medium', 'high']).optional(),
    status: z.enum(['pending', 'in_progress', 'completed']).optional(),
    dueDate: z.string().trim().max(40).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided to update the task',
  });

router.use(protect);

router.get('/', async (req, res, next) => {
  try {
    const filter = { user: req.user._id };
    if (req.query.status && ['pending', 'in_progress', 'completed'].includes(req.query.status)) {
      filter.status = req.query.status;
    }
    if (
      req.query.category &&
      ['itinerary', 'concierge', 'dining', 'wellness', 'general'].includes(req.query.category)
    ) {
      filter.category = req.query.category;
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (err) {
    next(err);
  }
});

router.post('/', validateBody(createTaskSchema), async (req, res, next) => {
  try {
    const task = await Task.create({
      ...req.body,
      user: req.user._id,
    });
    res.status(201).json({
      success: true,
      task,
    });
  } catch (err) {
    next(err);
  }
});

async function findAuthorizedTask(taskId, user) {
  const task = await Task.findById(taskId);
  if (!task) {
    throw new AppError('Task not found.', 404);
  }
  if (!task.user.equals(user._id) && user.role !== 'concierge') {
    throw new AppError('You are not authorized to access this task.', 403);
  }
  return task;
}

router.get('/:id', async (req, res, next) => {
  try {
    const task = await findAuthorizedTask(req.params.id, req.user);
    res.status(200).json({
      success: true,
      task,
    });
  } catch (err) {
    next(err);
  }
});

async function handleTaskUpdate(req, res, next) {
  try {
    const task = await findAuthorizedTask(req.params.id, req.user);
    Object.assign(task, req.body);
    await task.save();
    res.status(200).json({
      success: true,
      task,
    });
  } catch (err) {
    next(err);
  }
}

router.put('/:id', validateBody(updateTaskSchema), handleTaskUpdate);
router.patch('/:id', validateBody(updateTaskSchema), handleTaskUpdate);

router.delete('/:id', async (req, res, next) => {
  try {
    const task = await findAuthorizedTask(req.params.id, req.user);
    await task.deleteOne();
    res.status(200).json({
      success: true,
      message: 'Task deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
});

export default router;
