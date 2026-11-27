import { TASK_PRIORITIES, TASK_STATUSES } from '../store/taskStore.js';
import { AppError } from '../utils/AppError.js';

/**
 * Validates incoming task payloads for POST (create) and PUT (update).
 */
export function validateTaskPayload(req, _res, next) {
  const { title, description, status, priority } = req.body ?? {};
  const errors = [];

  if (typeof title !== 'string' || title.trim().length === 0) {
    errors.push({ field: 'title', message: 'Title is required and must be a non-empty string.' });
  } else if (title.trim().length > 120) {
    errors.push({ field: 'title', message: 'Title must not exceed 120 characters.' });
  }

  if (typeof description !== 'string' || description.trim().length === 0) {
    errors.push({
      field: 'description',
      message: 'Description is required and must be a non-empty string.',
    });
  } else if (description.trim().length > 1000) {
    errors.push({ field: 'description', message: 'Description must not exceed 1000 characters.' });
  }

  if (status !== undefined && !TASK_STATUSES.includes(status)) {
    errors.push({
      field: 'status',
      message: `Status must be one of: ${TASK_STATUSES.join(', ')}.`,
    });
  }

  if (priority !== undefined && !TASK_PRIORITIES.includes(priority)) {
    errors.push({
      field: 'priority',
      message: `Priority must be one of: ${TASK_PRIORITIES.join(', ')}.`,
    });
  }

  if (errors.length > 0) {
    return next(new AppError('Validation failed.', 400, errors));
  }

  return next();
}

/**
 * Validates query parameters for GET /tasks (filtering, sorting, pagination).
 */
export function validateTaskQuery(req, _res, next) {
  const { status, priority, page, limit, order } = req.query;
  const errors = [];

  if (status !== undefined && !TASK_STATUSES.includes(status)) {
    errors.push({
      field: 'status',
      message: `Filter status must be one of: ${TASK_STATUSES.join(', ')}.`,
    });
  }

  if (priority !== undefined && !TASK_PRIORITIES.includes(priority)) {
    errors.push({
      field: 'priority',
      message: `Filter priority must be one of: ${TASK_PRIORITIES.join(', ')}.`,
    });
  }

  if (order !== undefined && order !== 'asc' && order !== 'desc') {
    errors.push({ field: 'order', message: 'Sort order must be "asc" or "desc".' });
  }

  if (page !== undefined) {
    const parsedPage = Number(page);
    if (!Number.isInteger(parsedPage) || parsedPage < 1) {
      errors.push({ field: 'page', message: 'Page must be a positive integer.' });
    }
  }

  if (limit !== undefined) {
    const parsedLimit = Number(limit);
    if (!Number.isInteger(parsedLimit) || parsedLimit < 1 || parsedLimit > 100) {
      errors.push({ field: 'limit', message: 'Limit must be an integer between 1 and 100.' });
    }
  }

  if (errors.length > 0) {
    return next(new AppError('Invalid query parameters.', 400, errors));
  }

  return next();
}
