const { getPostgresPublish } = require('./postgresIntegration');
const { establishKafkaConnection } = require('./kafkaIntegration');

getPostgresPublish()
    .then(publish => {
        console.log("connected to postgres.")
        // const publishFn = (value) => console.log("publishing value", value);
        establishKafkaConnection(publish);
    })
    .catch(ex => console.log("couldn't connect to postgres!", ex.message));

process.on('SIGTERM', function () {
    process.exit(0);
});