const express = require('express');
const kafka = require('kafka-node');
const uuid = require('uuid/v4');
const bodyParser = require('body-parser');
// const browscap = require('browscap');
const fs = require('fs');

const app = express();

// browscap.setIni('/srv/browscap.ini');

app.use(bodyParser.json());

let producer = null;
let queuedMessages = [];
let isProducerReady = false;
let startTime = (new Date()).getTime();

function getProducer() {
    let endTime = (new Date()).getTime();
    if (!producer || (!!producer && !isProducerReady && endTime - startTime > 5000000)) {
        const kafkaHost = process.env.KAFKA_ADVERTISED_HOST_NAME + ":" + process.env.KAFKA_ADVERTISED_PORT;
        // console.log("creating producer:", kafkaHost);
        const Producer = kafka.Producer;
        // const client = new kafka.Client(kafkaHost, 'instrument-server');
        const client = new kafka.KafkaClient({ kafkaHost });

        producer = new Producer(client);

        producer.on('ready', () => {
            console.log("**** producer ready");
            isProducerReady = true
        });
        producer.on('error', (err) => {
            console.log("**** producer error", err);
        })
    }

    startTime = (new Date()).getTime();

    return producer;
}

function dispatchMessages(messages, cb) {
    // console.log("dispatching messages", messages);
    getProducer().send([{
        topic: 'collector',
        messages: messages.map(message => JSON.stringify(message))
    }], cb);
}

function sendMessages(messages, cb) {
    if (!isProducerReady) {
        // console.log("queueing messages");
        queuedMessages = [...queuedMessages, ...messages];
        getProducer().on('ready', () => {
            // console.log("producer ready");
            dispatchMessages(queuedMessages, cb);
            queuedMessages = [];
        });
    } else {
        dispatchMessages(messages, cb);
    }
}

function createMessage(type, siteId, userId, sessionId, hitId, id, value) {
    return {
        timestamp: Math.floor((new Date()).getTime() / 1000),
        type,
        siteId,
        userId,
        sessionId,
        hitId,
        id,
        value,
        initiatorId: null,
        initiatorType: null
    }
}

app.use(function (req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});

app.post('/', (req, res, next) => {
    const cb = (...args) => res.json({ status: 'ok', args });
    sendMessages(req.body.messages, cb);
});

app.post('/start', (req, res, next) => {
    const { headers, body } = req;

    const siteId = uuid();
    const { userId, sessionId, hitId } = body || {};
    const ip = headers["x-forwarded-for"] || headers["x-real-ip"];
    const userAgent = headers["user-agent"];

    // console.log("creating server start", userAgent)
    // const browserInfo = browscap.getBrowser(userAgent);
    // console.log("browserInfo:", browserInfo);

    const messages = [
        createMessage('SESSION_START', siteId, userId, sessionId, hitId, uuid(), ip),
        createMessage('IP_ADDRESS', siteId, userId, sessionId, hitId, uuid(), ip),
        createMessage('USER_AGENT', siteId, userId, sessionId, hitId, uuid(), userAgent)
    ];

    const cb = (...args) => res.json({ status: 'ok', args });

    sendMessages(messages, cb);
});

/*
 *  USED FOR TESTING
 */
app.post('/probe', (req, res, next) => {
    res.json(req.body);
})


const httpServer = app.listen(3000, () => console.log('Instrument listening on port 3000!'));

process.on('SIGTERM', function () {
    httpServer.close();
    process.exit(0);
});