import { taskStore } from '../store/taskStore.js';
import { AppError } from '../utils/AppError.js';

export function getTasks(req, res) {
  const {
    status,
    priority,
    search,
    sortBy = 'createdAt',
    order = 'desc',
    page = '1',
    limit = '10',
  } = req.query;

  const result = taskStore.findAll({
    status,
    priority,
    search,
    sortBy,
    order,
    page: Number(page),
    limit: Number(limit),
  });

  return res.status(200).json({
    success: true,
    ...result,
  });
}

export function getTaskById(req, res, next) {
  const task = taskStore.findById(req.params.id);
  if (!task) {
    return next(new AppError(`Task with ID "${req.params.id}" not found.`, 404));
  }

  return res.status(200).json({
    success: true,
    data: task,
  });
}

export function createTask(req, res) {
  const { title, description, status, priority } = req.body;
  const created = taskStore.create({ title, description, status, priority });

  return res.status(201).json({
    success: true,
    data: created,
  });
}

export function updateTask(req, res, next) {
  const { title, description, status, priority } = req.body;
  const updated = taskStore.update(req.params.id, { title, description, status, priority });

  if (!updated) {
    return next(new AppError(`Task with ID "${req.params.id}" not found.`, 404));
  }

  return res.status(200).json({
    success: true,
    data: updated,
  });
}

export function deleteTask(req, res, next) {
  const deleted = taskStore.delete(req.params.id);
  if (!deleted) {
    return next(new AppError(`Task with ID "${req.params.id}" not found.`, 404));
  }

  return res.status(200).json({
    success: true,
    message: `Task "${req.params.id}" deleted successfully.`,
    data: deleted,
  });
}
