const identity = x => x;

export default (type, payloadCreator = identity) => (...args) => ({
    type,
    payload: payloadCreator(...args)
})