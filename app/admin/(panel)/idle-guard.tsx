'use client';

import { useEffect } from 'react';
import { SESSION_IDLE_MS } from '@/lib/session-timing';

// Sends the admin back to the login page once the session's idle deadline passes, so
// customer data isn't left on an unattended screen. While someone is using the page,
// a ping at most once a minute keeps the server-side session alive.
const PING_EVERY_MS = 60_000;

export function IdleGuard() {
    useEffect(() => {
        let lastRequest = Date.now();
        // A full page load (not router.push) so no customer data stays in the client router cache.
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        const expire = () => window.location.assign('/admin/login?reason=idle');

        const onActivity = () => {
            if (Date.now() - lastRequest < PING_EVERY_MS) return;
            lastRequest = Date.now();
            // An expired session is redirected to the login page by proxy.ts, or answered 401.
            fetch('/admin/session', { cache: 'no-store' }).then(
                (res) => (res.redirected || res.status === 401) && expire(),
                () => {},
            );
        };
        const timer = setInterval(() => {
            if (Date.now() - lastRequest >= SESSION_IDLE_MS) expire();
        }, 15_000);

        const events = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const;
        events.forEach((e) => window.addEventListener(e, onActivity, { passive: true }));
        return () => {
            clearInterval(timer);
            events.forEach((e) => window.removeEventListener(e, onActivity));
        };
    }, []);
    return null;
}
