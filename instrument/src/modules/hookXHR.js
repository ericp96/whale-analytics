import { createId } from './identifier';
import EventTypes from './EventTypes';

const failureFnMap = {};
const loadStartFnMap = {};
const successFnMap = {};

const siteId = createId();

// needs a cleanup and better separation of concern

function cleanupEventListeners(xhrReq, sendEvent, requestId) {
    xhrReq.removeEventListener('abort', handleFailure(sendEvent, requestId));
    xhrReq.removeEventListener('timeout', handleFailure(sendEvent, requestId));
    xhrReq.removeEventListener('error', handleFailure(sendEvent, requestId));
    xhrReq.removeEventListener('loadstart', handleLoadStart(xhrReq, sendEvent, requestId));

    failureFnMap[requestId] = null;
    loadStartFnMap[requestId] = null;
    successFnMap[requestId] = null;
}

function addEventListeners(xhrReq, sendEvent, requestId) {
    xhrReq.addEventListener('abort', handleFailure(sendEvent, requestId));
    xhrReq.addEventListener('timeout', handleFailure(sendEvent, requestId));
    xhrReq.addEventListener('error', handleFailure(sendEvent, requestId));
    xhrReq.addEventListener('loadstart', handleLoadStart(xhrReq, sendEvent, requestId));
}

function handleLoadStart(xhrReq, sendEvent, requestId) {
    if (!loadStartFnMap[requestId]) {
        loadStartFnMap[requestId] = handleSuccess(sendEvent, requestId);
        xhrReq.addEventListener('load', loadStartFnMap[requestId]);
    }
    return loadStartFnMap[requestId];
}

function handleSuccess(sendEvent, requestId) {
    if (!successFnMap[requestId]) {
        const startTime = (new Date()).getTime();
        successFnMap[requestId] = function _handleSuccess() {
            const endTime = (new Date()).getTime();
            const totalTime = endTime - startTime;

            if (typeof sendEvent === 'function') {
                sendEvent(EventTypes.XHR_STATUS, createId(), this.status, requestId, EventTypes.XHR);
                sendEvent(EventTypes.XHR_RESPONSE, createId(), this.response, requestId, EventTypes.XHR);
                sendEvent(EventTypes.XHR_RESPONSE_TEXT, createId(), this.responseText, requestId, EventTypes.XHR);
                sendEvent(EventTypes.XHR_TIME, createId(), totalTime, requestId, EventTypes.XHR);
    
                if (this.status >= 500) {
                    sendEvent(EventTypes.XHR_500, createId(), this.response, requestId, EventTypes.XHR);
                } else if (this.status >= 400) {
                    sendEvent(EventTypes.XHR_400, createId(), this.response, requestId, EventTypes.XHR);
                }
            }


            cleanupEventListeners(this, requestId);
        };
    }

    return successFnMap[requestId];
}

function handleFailure(sendEvent, requestId) {
    if (!failureFnMap[requestId]) {
        failureFnMap[requestId] = function _handleFailure(error) {
            sendEvent(EventTypes.XHR_ERROR, createId(), null, requestId, EventTypes.XHR);
            cleanupEventListeners(this, requestId);
        }
    }

    return failureFnMap[requestId];
}

function getAPI(instance, open, setRequestHeader, send) {
    return function(endpoint, body) {
        open.call(instance, 'post', endpoint);
        setRequestHeader.call(instance, "Content-Type", "application/json");
        send.call(instance, JSON.stringify(body));
    }
}

function getPublishEvent(api) {
    return function _getPublishEvent(messages) {
        if (messages.length > 0) {
            // console.log("sending event...")
            api(process.env.COLLECTOR_URL, { messages });
        }
    }
}


function getSendEvent(publish, userId, sessionId, hitId) {
    let messageBuffer = [];

    const sendInterval = window.setInterval(function () {
        publish(messageBuffer);
        messageBuffer = [];
    }, 5000);

    window.addEventListener('beforeunload', function () {
        publish(messageBuffer);
        messageBuffer = [];
        window.clearInterval(sendInterval);
    });

    return function sendEvent(eventType, id, value, initiatorId, initiatorType) {
        messageBuffer.push({
            timestamp: Math.floor((new Date()).getTime() / 1000),
            type: eventType,
            siteId,
            userId,
            sessionId,
            hitId,
            id,
            value,
            initiatorId,
            initiatorType
        });
    }
}

export default function hookXHR(userId, sessionId, hitId) {
    const instance = new XMLHttpRequest();
    const open = XMLHttpRequest.prototype.open;
    const setRequestHeader = XMLHttpRequest.prototype.setRequestHeader;
    const send = XMLHttpRequest.prototype.send;

    const api = getAPI(instance, open, setRequestHeader, send);
    const publish = getPublishEvent(api);
    const sendEvent = getSendEvent(publish, userId, sessionId, hitId);
    
    function newOpen(...args) {
        const xhrId = createId();
        addEventListeners(this, sendEvent, xhrId);
        sendEvent(EventTypes.XHR, xhrId, null, hitId, EventTypes.HIT);
        open.call(this, ...args);
    }
    
    function newSend(...args) {
        send.call(this, ...args);
    }
    
    XMLHttpRequest.prototype.open = newOpen;
    XMLHttpRequest.prototype.send = newSend;
    
    return [api, sendEvent];
}