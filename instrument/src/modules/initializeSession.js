import { createId } from './identifier';
import { getCookie, hasCookie, setCookie } from './cookie';

export const userCookieName = 'p_user_cookie';
export const sessionCookieName = 'p_session_cookie';

export function initializeSession() {
    const isSessionStart = !hasCookie(userCookieName) || !hasCookie(sessionCookieName);

    const hitId = createId();
    const userId = hasCookie(userCookieName) ? getCookie(userCookieName) : createId();
    const sessionId = hasCookie(sessionCookieName) ? getCookie(sessionCookieName) : createId();

    return [userId, sessionId, hitId, isSessionStart];
}

export default initializeSession;