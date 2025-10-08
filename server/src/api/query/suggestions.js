const { executeQuery } = require('../../db/postgresIntegration');

const query = `SELECT "text", COUNT(DISTINCT userid), similarity("text", $1) AS sml
    FROM run_query_log
    WHERE "text" % $1
        AND valid = TRUE
    GROUP BY text
	HAVING COUNT(DISTINCT userid) > 1
    ORDER BY sml DESC, "text"
    LIMIT $2;`

function getSuggestions(queryClient) {
    return async function suggestionsMiddleware(req, res) {
        const text = req.body.text;
        const limit = req.body.limit || 15;

        const client = await queryClient;

        try {
            const suggestions = await executeQuery(client, query, [text, limit]);
            res.json({
                suggestions: suggestions.rows,
                text
            });
        } catch (ex) {
            res.status(500).send("Error:" + ex.message)
        }
    }
}

module.exports = {
    getSuggestions
};