// Session token signing/verification. No Next.js request APIs here so proxy.ts can import it.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { SESSION_IDLE_MS, SESSION_MAX_MS } from './session-timing';

export const SESSION_COOKIE = 'admin_session';

export const SESSION_COOKIE_OPTIONS = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
};

function secret() {
    const s = process.env.ADMIN_SESSION_SECRET;
    if (!s || s.length < 16) {
        throw new Error('ADMIN_SESSION_SECRET 환경변수를 16자 이상으로 설정하세요.');
    }
    return s;
}

const sign = (payload: string) =>
    createHmac('sha256', secret()).update(payload).digest('base64url');

const safeEqual = (a: string, b: string) => {
    const ha = createHash('sha256').update(a).digest();
    const hb = createHash('sha256').update(b).digest();
    return timingSafeEqual(ha, hb);
};

// Fallback used until a password is changed from the admin (see lib/admin-password.ts).
export function checkEnvPassword(input: string) {
    const expected = process.env.ADMIN_PASSWORD;
    if (!expected) throw new Error('ADMIN_PASSWORD 환경변수가 설정되지 않았습니다.');
    return safeEqual(input, expected);
}

// Token format: "<issued ms>.<expires ms>.<hmac>". `expires` is the idle deadline, capped
// at issued + SESSION_MAX_MS; refreshSessionToken() moves it on each admin request.
export function createSessionToken(issued = Date.now()) {
    const now = Date.now();
    const expires = Math.min(now + SESSION_IDLE_MS, issued + SESSION_MAX_MS);
    const payload = `${issued}.${expires}`;
    return { token: `${payload}.${sign(payload)}`, maxAge: Math.max(0, Math.floor((expires - now) / 1000)) };
}

export const sessionIssuedAt = (token: string) => Number(token.split('.')[0]);

export function verifySessionToken(token: string | undefined) {
    if (!token) return false;
    const [issued, expires, mac] = token.split('.');
    if (!issued || !expires || !mac) return false;
    const now = Date.now();
    if (Number(expires) < now || Number(issued) + SESSION_MAX_MS < now) return false;
    return safeEqual(mac, sign(`${issued}.${expires}`));
}

// A new token for a still-valid session with the idle deadline pushed forward, or null.
export function refreshSessionToken(token: string | undefined) {
    if (!token || !verifySessionToken(token)) return null;
    return createSessionToken(sessionIssuedAt(token));
}
