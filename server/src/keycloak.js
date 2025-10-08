const Keycloak = require('keycloak-connect');
const get = require('lodash.get');

function getKeycloak(store) {
    return new Keycloak({ store }, {
        // same as "auth-server-url," creates realmUrl as `${serverUrl}/realms/${realm}`
        serverUrl: process.env.AUTH_URL,
        // same as client-id and clientId
        resource: "app-server",
        realm: process.env.KEYCLOAK_CLIENT,
        // same as "public-client" - matches public/confidential
        // public: true, 
        // same as credentials.secret
        secret: process.env.KEYCLOAK_CLIENT_SECRET,
        // same as realm-public-key
        realmPublicKey: process.env.KEYCLOAK_PUBLIC_KEY,
        // "ssl-required": "none", - inferred from serverUrl
        // "confidential-port": 0 - ignored by library
    });
}

function attachUserInfoToRequest(req, res, next) {
    req.userId = get(req, ['kauth', 'grant', 'access_token', 'content', 'sub']);
    next();
}

module.exports = {
    getKeycloak,
    attachUserInfoToRequest
};