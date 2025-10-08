const { executeQuery } = require('../../db/postgresIntegration');

const QUERY_GET_PARAMETER_FOR_GROUP = `SELECT id, param, query_train_group_id FROM query_train_param 
    WHERE query_train_group_id=$1
    ORDER BY id DESC;`;

function getQueryParamsForGroup(queryClient) {
    return async function queryParamsForGroup(req, res) {
        try {
            const trainGroupId = req.params.query_train_group_id;

            const client = await queryClient;
            const params = await executeQuery(client, QUERY_GET_PARAMETER_FOR_GROUP, [trainGroupId]);
            res.json({ params: params.rows });
        } catch (ex) {
            res.status(500).send("Error:" + ex.message)
        }
    };
}

const QUERY_INSERT_PARAMETER = `INSERT INTO query_train_param(param, query_train_group_id) 
    VALUES($1, $2) 
    RETURNING id, param, query_train_group_id;`;

function insertQueryParam(queryClient) {
    return async function _insertTrainData(req, res) {
        try {
            const param = req.body.param;
            const queryTrainGroupId = req.params.query_train_group_id;

            const client = await queryClient;
            const params = await executeQuery(client, QUERY_INSERT_PARAMETER, [param, queryTrainGroupId]);
            res.json({ params: params.rows });
        } catch (ex) {
            res.status(500).send("Error:" + ex.message)
        }
    }
}

const QUERY_UPDATE_PARAMETER = `UPDATE query_train_param SET param=$2, query_train_group_id=$3 WHERE id=$1 
    RETURNING id, param, query_train_group_id;`;

function updateQueryParam(queryClient) {
    return async function updateGroup(req, res) {
        try {
            const id = req.params.id;
            const param = req.body.param;
            const queryTrainGroupId = req.params.query_train_group_id;

            const client = await queryClient;
            const params = await executeQuery(client, QUERY_UPDATE_PARAMETER, [id, param, queryTrainGroupId]);
            res.json({ params: params.rows });
        } catch (ex) {
            res.status(500).send("Error:" + ex.message)
        }
    }
}

const QUERY_DELETE_PARAMETER = `DELETE FROM query_train_param WHERE query_train_group_id=$1;`;

function deleteQueryParamByQueryTrainGroupId(queryClient) {
    return async function updateGroup(req, res) {
        try {
            const queryTrainGroupId = req.params.query_train_group_id;

            const client = await queryClient;
            const result = await executeQuery(client, QUERY_DELETE_PARAMETER, [queryTrainGroupId]);
            res.json({ result });
        } catch (ex) {
            res.status(500).send("Error:" + ex.message)
        }
    }
}

module.exports = {
    getQueryParamsForGroup,
    insertQueryParam,
    updateQueryParam,
    deleteQueryParamByQueryTrainGroupId
};