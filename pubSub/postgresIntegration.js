const { Client } = require('pg');

const {
    PGUSER,
    PGPASSWORD,
    PGHOST,
    PGDATABASE,
    PGPORT = 5432
} = process.env;

const client = new Client({
    user: PGUSER,
    host: PGHOST,
    database: PGDATABASE,
    password: PGPASSWORD,
    port: PGPORT || 5432,
});

async function getPostgresPublish() {
    await client.connect();

    const columns = ['timestamp', 'siteId', 'userId', 'sessionId',
        'hitId', 'id', 'type', 'value', 'initiatorId', 'initiatorType'];

    const [timestampColumn, ...otherColumns] = columns.map((_, i) => `$${i + 1}`);

    const parameterizedValues = [`to_timestamp(${timestampColumn})`, ...otherColumns];

    const query = `INSERT INTO data(${columns.map(v => `"${v}"`).join(', ')}) 
        VALUES(${parameterizedValues.join(', ')});`;

    return async function postgresPublish(value) {
        const values = columns.map(name => value[name]);

        try {
            await client.query(query, values);
        } catch(ex) {
            console.error("Couldn't insert:", ex.message);
            console.error("args:", JSON.stringify(values));
            console.error("value", JSON.stringify(value, null, 3));
        }
    }
}

module.exports = {
    getPostgresPublish
};