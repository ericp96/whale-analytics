function or(...fns) {
    return function _or(...args) {
        return fns.some(fn => fn(...args));
    }
}

function and(...fns) {
    return function _and(...args) {
        return fns.every(fn => fn(...args));
    }
}

function flow(...fns) {
    return function _compose(initialValue) {
        return fns.reduce((val, fn) => fn(val), initialValue);
    }
}

function compose(...fns) {
    return flow(...fns.reverse())
}

function identity(x) {
    return x;
}

function coerceBool(x) {
    return !!x;
}

module.exports = {
    or,
    and,
    flow,
    compose,
    identity,
    coerceBool
};