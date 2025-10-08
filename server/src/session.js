const session = require('express-session');
const EtcdStore = require('express-session-etcd3').default;

function initSession() {
    const etcdStore = new EtcdStore({
        hosts: [process.env.ETCD_HOST],
        directory: 'api-session',
        etcdOptions: {
            timeout: 1000
        }
    });
    
    return session({
        store: etcdStore,
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: true
    });
}

module.exports = {
    initSession
};