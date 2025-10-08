import uuid from 'uuid/v4';

function createId() {
    return uuid();
}

export {
    createId
};