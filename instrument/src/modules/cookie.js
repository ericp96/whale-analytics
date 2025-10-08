function hasCookie(name) {
    const cookieRegEx = new RegExp(`${name}=`);
    return cookieRegEx.test(document.cookie);
}

function getCookie(name) {
    var cookieRegEx = new RegExp(`${name}=([^;$]+)(;|$)`);
    var matches = cookieRegEx.exec(document.cookie);
    return !!matches ? matches[1] : null;
}

function setCookie(name, value, expires, path) {
    document.cookie = `${name}=${value}${expires ? '; expires=' + expires.toUTCString() : '' }${ path ? '; path=' + path : '' };`;
}

export {
    hasCookie,
    getCookie,
    setCookie
};