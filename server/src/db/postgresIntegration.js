const { Client } = require('pg');

const {
    PGUSER,
    PGPASSWORD,
    PGHOST,
    PGDATABASE,
    PGPORT = 5432
} = process.env;

async function getQueryClient() {
    const client = new Client({
        user: PGUSER,
        host: PGHOST,
        database: PGDATABASE,
        password: PGPASSWORD,
        port: PGPORT || 5432,
    });

    await client.connect();

    return client;
}

async function logQuery(client, userId, query, text, isValid) {
    const insertSql = `INSERT INTO public.run_query_log(query, userId, text, valid) VALUES ($1, $2, $3, $4);`;
    await client.query(insertSql, [query, userId, text, isValid]);
}

async function executeAnalyticsQuery(client, userId, query, text, shouldLog = false) {
    let results = null;
    let isValid = true;

    try {
        console.log("running query:", query);
        const result = await client.query(query.replace(/\n|\r/g, ' '));
        // console.log("Query results:", JSON.stringify(result));
        results = result.rows;
    } catch (ex) {
        isValid = false;
        console.error("Couldn't query:", ex.message);
        console.log("Invalid query:", query);
    }
    shouldLog && await logQuery(client, userId, query, text, isValid);

    return results;
}

async function executeQuery(client, query, parameters = []) {
    try {
        // console.log("executing query:", query, parameters);
        const result = await client.query(query, parameters);
        return result;
    } catch (ex) {
        console.error("Couldn't query:", ex.message);
        console.log("Invalid query:", query);
        return [];
    }
}

async function closeQueryClient(client) {
    await client.end();
    client = null;
}

module.exports = {
    getQueryClient,
    executeAnalyticsQuery,
    executeQuery,
    closeQueryClient
};