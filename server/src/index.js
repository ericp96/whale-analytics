const express = require('express');
const path = require('path');
const request = require('request');
const bodyParser = require('body-parser');

const { getAPI } = require('./api');
const { closeQueryClient, getQueryClient } = require('./db/postgresIntegration');
const { getKeycloak, attachUserInfoToRequest } = require('./keycloak');
const { initSession } = require('./session');

const store = initSession();
const app = express();

app.use(store);

// const keycloak = getKeycloak(store);

const queryClient = getQueryClient();

// app.use(keycloak.middleware({ admin: process.env.SITE_DOMAIN }))
// app.use(keycloak.protect('user'));
app.use(attachUserInfoToRequest);

if (process.env.NODE_ENV === 'production') {    
    app.get('/dist/index.js', (req, res) => {
        // console.log("sending CDN js file");
        request(process.env.UI_URL).pipe(res);
    });
}

app.use(bodyParser.json());

app.use(express.static(path.join(__dirname, 'static')));
app.use('/api', getAPI(queryClient));
app.get('*', (req, res) => { res.sendFile('index.html', { root: __dirname + "/static/" }) });

const httpServer = app.listen(3001, () => console.log('API server listening on port 3001!'));

process.on('SIGTERM', function () {
    closeQueryClient(queryClient);
    httpServer.close();
    process.exit(0);
});