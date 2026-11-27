import crypto from 'node:crypto';
import { AppError } from '../utils/AppError.js';

const TOKEN_SECRET = process.env.API_TOKEN_SECRET || 'osumare-internal-dev-secret';
const DEFAULT_TTL_SECONDS = 3600;

function toBase64Url(input) {
  return Buffer.from(input).toString('base64url');
}

function fromBase64Url(input) {
  return Buffer.from(input, 'base64url').toString('utf8');
}

function signPayload(encodedPayload) {
  return crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(encodedPayload)
    .digest('base64url');
}

/**
 * Issues a signed HMAC-SHA256 bearer token for API clients.
 */
export function issueToken({ subject = 'developer', role = 'editor', ttlSeconds = DEFAULT_TTL_SECONDS } = {}) {
  const payload = {
    sub: subject,
    role,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const encodedPayload = toBase64Url(JSON.stringify(payload));
  const signature = signPayload(encodedPayload);
  return `${encodedPayload}.${signature}`;
}

/**
 * Verifies Authorization: Bearer <token> on protected routes.
 */
export function requireAuth(req, _res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return next(new AppError('Authentication required. Provide a Bearer token.', 401));
  }

  const token = header.slice('Bearer '.length).trim();
  const parts = token.split('.');
  if (parts.length !== 2) {
    return next(new AppError('Malformed authentication token.', 401));
  }

  const [encodedPayload, providedSig] = parts;
  const expectedSig = signPayload(encodedPayload);

  const providedBuf = Buffer.from(providedSig);
  const expectedBuf = Buffer.from(expectedSig);

  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return next(new AppError('Invalid authentication token.', 401));
  }

  try {
    const payload = JSON.parse(fromBase64Url(encodedPayload));
    if (typeof payload.exp !== 'number' || payload.exp < Math.floor(Date.now() / 1000)) {
      return next(new AppError('Authentication token has expired.', 401));
    }
    req.user = payload;
    return next();
  } catch {
    return next(new AppError('Invalid authentication token payload.', 401));
  }
}
