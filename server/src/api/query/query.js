const axios = require('axios');

const { perturbQuery } = require('./perturbations');
const { executeAnalyticsQuery } = require('../../db/postgresIntegration');
const { getChartTypes } = require('./modules/types');

function getQueryMiddleware(queryClient) {
    return async function getQueryMiddleware(req, res) {
        try {
            // console.log("querying for:", req.body.search);
            const client = await queryClient;
            const { data: { query, text } } = await axios.get(
                'http://query:5000/',
                { params: { query: req.body.search } }
            );

            const queryList = perturbQuery(query, text);
            // console.log("Original query:", query);
            // console.log("Queries to run:", queryList);

            const results = await Promise.all(queryList.map(async ({ query: pquery, text: ptext, types, options }, idx) => {
                const result = await executeAnalyticsQuery(client, req.userId, pquery, ptext, idx === 0);
                return {
                    query: pquery,
                    text: ptext,
                    types,
                    data: result,
                    options
                }
            }));

            res.json({
                results
            });
        } catch (ex) {
            console.log("ERR!", ex);
            res.status(500).send("Error:" + ex.message)
        }
    }
}

function getSingleQueryMiddleware(queryClient) {
    return async function _getSingleQueryMiddleware(req, res) {
        try {
            // console.log("querying for:", req.body.search);
            const client = await queryClient;
            const { data: { query, text } } = await axios.get(
                'http://query:5000/',
                { params: { query: req.body.search } }
            );

            // console.log("Original query:", query);
            // console.log("Queries to run:", queryList);

            const result = await executeAnalyticsQuery(client, req.userId, query, text, true);

            res.json({
                results: {
                    query: query,
                    text: text,
                    types: getChartTypes(query, text),
                    data: result,
                    options
                }
            });
        } catch (ex) {
            console.log("ERR!", ex);
            res.status(500).send("Error:" + ex.message)
        }
    }
}

module.exports = {
    getQueryMiddleware,
    getSingleQueryMiddleware
};