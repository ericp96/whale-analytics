import { initializeSession, userCookieName, sessionCookieName } from './modules/initializeSession'
import hookXHR from './modules/hookXHR';
import { setCookie } from './modules/cookie';

import hitTracking from './hitTracking';
import clickTracking from './clickTracking';

function startSession(api, userId, sessionId, hitId) {
    api(`${process.env.COLLECTOR_URL}/start`, {
        userId,
        sessionId,
        hitId
    });

    const yearFromNow = new Date(new Date().getTime() + (365 * 24 * 60 * 60 * 1000));

    setCookie(userCookieName, userId, yearFromNow, '/');
    setCookie(sessionCookieName, sessionId);
}

export default (function() {
    const [userId, sessionId, hitId, isSessionStart] = initializeSession();
    const [api, sendEvent] = hookXHR(userId, sessionId, hitId);

    if (isSessionStart) {
        startSession(api, userId, sessionId, hitId);
    }

    hitTracking(sendEvent, hitId);
    clickTracking(sendEvent, hitId);
})();