const { Deparser } = require('pg-query-parser');

function addQueryIfParseable(queries, queryObj, text, types, options) {
    let query = null;
    try {
        query = Deparser.deparse(queryObj);
    } catch (ex) {
        console.error("Couldn't parse query: " + text);
        console.log("queryObj:", JSON.stringify(queryObj));
    }

    return [
        ...queries,
        !!query && {
            query,
            text,
            types,
            options
        }
    ].filter(x => !!x);
}

module.exports = addQueryIfParseable;