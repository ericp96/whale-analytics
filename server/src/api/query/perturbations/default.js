// modify the initial query to include meta information for the UI

const { parse, Deparser } = require('pg-query-parser');

const { getChartTypes } = require('../modules/types');

function defaultQuery(_, query, text) {
    return [
        {
            query,
            text,
            types: getChartTypes(query, text),
            options: {}
        }
    ];
}

module.exports = {
    defaultQuery
};