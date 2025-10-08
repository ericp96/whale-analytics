const kafka = require('kafka-node');

const kafkaHost = process.env.KAFKA_ADVERTISED_HOST_NAME + ":" + process.env.KAFKA_ADVERTISED_PORT;

const consumerGroupOptions = {
    kafkaHost
};

function establishKafkaConnection(publishFn) {
    console.log("setting up to talk to kafka", kafkaHost);
    
    const consumerGroup = new kafka.ConsumerGroup(
        consumerGroupOptions,
        ['collector'] // [{ topic: 'collector', partition: 1, offset: 1 }],
    );
    
    consumerGroup.on('message', function ({ value }) {
        console.log("message received");
        publishFn(JSON.parse(value));
    });
    
    consumerGroup.on('error', function (err) {
        console.log("error!", err);
    });
    
    consumerGroup.on('offsetOutOfRange', function (err) {
        console.log("offsetOutOfRange!", err);
    });

    return consumerGroup;
}

module.exports = {
    establishKafkaConnection
};