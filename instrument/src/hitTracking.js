import { createId } from './modules/identifier';
import EventTypes from './modules/EventTypes';

const performanceTimingMap = {
    // HIT_UNLOAD_EVENT_START: window.performance.timing.   ,
    // HIT_UNLOAD_EVENT_END: window.performance.timing.   ,
    HIT_NAVIGATION_START: () => window.performance.timing.navigationStart,
    HIT_REDIRECT_START: () => window.performance.timing.redirectStart,
    HIT_REDIRECT_END: () => window.performance.timing.redirectEnd,
    HIT_FETCH_START: () => window.performance.timing.fetchStart,
    HIT_DOMAIN_LOOKUP_START: () => window.performance.timing.domainLookupStart,
    HIT_DOMAIN_LOOKUP_END: () => window.performance.timing.domainLookupEnd,
    HIT_CONNECT_START: () => window.performance.timing.connectStart,
    HIT_CONNECT_END: () => window.performance.timing.connectEnd,
    HIT_SECURE_CONNECTION_START: () => window.performance.timing.secureConnectionStart,
    HIT_REQUEST_START: () => window.performance.timing.requestStart,
    HIT_RESPONSE_START: () => window.performance.timing.responseStart,
    HIT_RESPONSE_END: () => window.performance.timing.responseEnd,
    HIT_DOM_LOADING: () => window.performance.timing.domLoading,
    HIT_DOM_INTERACTIVE: () => window.performance.timing.domInteractive,
    HIT_DOM_CONTENT_LOADED_EVENT_START: () => window.performance.timing.domContentLoadedEventStart,
    HIT_DOM_CONTENT_LOADED_EVENT_END: () => window.performance.timing.domContentLoadedEventEnd,
    HIT_DOM_COMPLETE: () => window.performance.timing.domComplete,
    HIT_LOAD_EVENT_START: () => window.performance.timing.loadEventStart,
    HIT_LOAD_EVENT_END: () => window.performance.timing.loadEventEnd
};

function getSendEventTiming(sendEvent, hitId) {
    const pairs = Object.entries(performanceTimingMap);

    return function _getSendEventTiming() {
        pairs.forEach(([eventType, getTiming]) => 
            sendEvent(eventType, createId(), getTiming(), hitId, EventTypes.HIT));
    }
}

export default function hitManager(sendEvent, hitId) {
    sendEvent(EventTypes.HIT, hitId, null);
    sendEvent(EventTypes.HIT_URL, createId(), window.location.href, hitId, EventTypes.HIT);
    sendEvent(EventTypes.HIT_DOMAIN, createId(), window.location.host, hitId, EventTypes.HIT);
    sendEvent(EventTypes.HIT_PATH, createId(), window.location.pathname, hitId, EventTypes.HIT);

    if (document.readyState == 'interactive' || document.readyState == 'complete') {
        getSendEventTiming(sendEvent, hitId)();
    } else {
        window.addEventListener('DOMContentLoaded', getSendEventTiming(sendEvent, hitId));
    }        
}
