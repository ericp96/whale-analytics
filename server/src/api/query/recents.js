const { executeQuery } = require('../../db/postgresIntegration');

const query = `SELECT "text", MAX(ts) AS MaxTS
    FROM run_query_log
    WHERE userId=$1
        AND valid = TRUE
    GROUP BY text
    ORDER BY MaxTS DESC
    LIMIT $2;`

function getRecents(queryClient) {
    return async function recentsMiddleware(req, res) {
        const limit = req.body.limit || 15;

        const client = await queryClient;

        try {
            const recents = await executeQuery(client, query, [req.userId, limit]);
            res.json({
                recents: recents.rows
            });
        } catch (ex) {
            res.status(500).send("Error:" + ex.message)
        }
    }
}

module.exports = {
    getRecents
};