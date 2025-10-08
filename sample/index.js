const express = require('express')
const path = require('path');

const fs = require('fs');

const app = express();

const filePath = path.join(__dirname, 'static');

app.get('/*', function (req, res, next) {
    console.log("Disabling CORS:");
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});

app.get('/*', (req, res, next) => {
    console.log("Request for:", req.path);
    next();
});

app.use(express.static(filePath));

const httpServer = app.listen(3000, () => console.log('Example app listening on port 3000!'));

process.on('SIGTERM', function () {
    httpServer.close();
    process.exit(0);
});