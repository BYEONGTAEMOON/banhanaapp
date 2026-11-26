// The admin shows customers' names and phones, so sessions end after a stretch of no
// activity (개인정보의 안전성 확보조치 기준: 일정 시간 업무처리가 없으면 접속 차단) and after a
// fixed maximum even while in use. Shared by lib/session.ts and the admin idle guard.
export const SESSION_IDLE_MS = 30 * 60_000;
export const SESSION_MAX_MS = 8 * 3600_000;
