import { Router } from 'express';
import { issueToken } from '../middleware/auth.js';
import { AppError } from '../utils/AppError.js';

const router = Router();

/**
 * POST /auth/token
 * Issues a short-lived Bearer token for authenticating write operations.
 */
router.post('/token', (req, res, next) => {
  const { username } = req.body ?? {};
  if (typeof username !== 'string' || username.trim().length < 2) {
    return next(new AppError('A valid "username" (at least 2 characters) is required.', 400));
  }

  const token = issueToken({ subject: username.trim() });
  return res.status(200).json({
    success: true,
    tokenType: 'Bearer',
    expiresIn: 3600,
    accessToken: token,
  });
});

export default router;
