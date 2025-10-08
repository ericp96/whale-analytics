import { createId } from './modules/identifier';
import EventTypes from './modules/EventTypes';

function createInvidiualFriendlyNodeName(node) {
    return `${node.tagName.toLowerCase()}${node.id ? `#${node.id}` : ''}${node.className ? `.${node.className}` : ''}`;
}

function getFriendlyNodeName(node) {
    const basicFriendlyName = createInvidiualFriendlyNodeName(node);
    const syblingList = [...node.parentNode.children];
    const isUnique = syblingList
        .filter(d => createInvidiualFriendlyNodeName(d) == basicFriendlyName && d !== node)
        .length == 0;

    if (!isUnique) {
        const idx = syblingList.findIndex(n => n === node) + 1;
        return `${basicFriendlyName}:nth-child(${idx})`;
    } else {
        return basicFriendlyName;
    }
}

function getFriendlyPathNodeName(nodeList) {
    return nodeList
        .reverse()
        .filter(n => !!n.tagName && 
            ((nodeList.length > 2 && n.tagName !== 'HTML' && n.tagName !== 'BODY') || 
                nodeList.length <= 2))
        .map(getFriendlyNodeName)
        .join(' > ');
}

export default function clickManager(sendEvent, hitId) {
    document.addEventListener('click', async (e) => {
        if (e.target.nodeType == Node.ELEMENT_NODE) {
            const id = createId();

            sendEvent(EventTypes.CLICK, id, getFriendlyPathNodeName(e.path), hitId, EventTypes.HIT);
            sendEvent(EventTypes.CLICK_TEXT, createId(), e.target.innerText, id, EventTypes.CLICK);
        }
    });
}