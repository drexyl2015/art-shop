import crypto from 'crypto';

const SECRET  = process.env.AUTH_SECRET!;
const COOKIE  = 'art_session';
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days in seconds

function hmac(data: string): string {
  return crypto.createHmac('sha256', SECRET).update(data).digest('hex');
}

export function signToken(): string {
  const payload = Buffer.from(
    JSON.stringify({ exp: Math.floor(Date.now() / 1000) + MAX_AGE, role: 'admin' })
  ).toString('base64url');
  return `${payload}.${hmac(payload)}`;
}

export function verifyToken(token: string): boolean {
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return false;
  const expected = hmac(payload);
  try {
    if (!crypto.timingSafeEqual(Buffer.from(sig, 'hex'), Buffer.from(expected, 'hex'))) return false;
    const { exp } = JSON.parse(Buffer.from(payload, 'base64url').toString());
    return Math.floor(Date.now() / 1000) < exp;
  } catch { return false; }
}

export function verifyPassword(candidate: string): boolean {
  const hash   = crypto.createHash('sha256').update('art-shop-v1' + candidate).digest('hex');
  const stored = process.env.ADMIN_PASSWORD_HASH!;
  return crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(stored));
}

export { COOKIE, MAX_AGE };
