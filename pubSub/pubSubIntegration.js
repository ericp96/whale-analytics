const PubSub = require('@google-cloud/pubsub');

const projectId = 'affable-enigma-188309';
const pubSubTopicName = 'collector';

function getPubSubPublish() {
    const pubsubClient = new PubSub({ projectId });
    
    pubsubClient.getTopics().then(function (data) {
        const topics = data[0];
    
        if (!topics || !topics.length) {
            pubsubClient
                .createTopic(pubSubTopicName)
                .then(results => {
                    const topic = results[0];
                    console.log(`Topic ${topic.name} created.`);
                })
                .catch(err => {
                    console.error('ERROR:', err);
                });
        }
    });
    
    const topic = pubsubClient.topic(pubSubTopicName);
    const publisher = topic.publisher();
    
    const publishCallback = function (err, messageId) {
        if (err) {
            console.log("Google Publish ERR!", err);
        } else {
            console.log("wrote message:", messageId);
        }
    };
    
    return function pubSubPublisher(value) {
        publisher.publish(Buffer.from(value), publishCallback);
    }    
}

module.exports = {
    getPubSubPublish
};