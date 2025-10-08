const { executeQuery } = require('../../db/postgresIntegration');

const QUERY_GET_TRAIN_GROUP_LIST = `SELECT id, name FROM query_train_group 
    ORDER BY id DESC;`;

function getQueryTrainGroupList(queryClient) {
    return async function queryTrainGroupList(req, res) {
        try {
            const client = await queryClient;
            const queryGroups = await executeQuery(client, QUERY_GET_TRAIN_GROUP_LIST);
            res.json({ queryGroups: queryGroups.rows });
        } catch (ex) {
            res.status(500).send("Error:" + ex.message)
        }
    };
}

const QUERY_GET_TRAIN_GROUP = `SELECT id, name FROM query_train_group 
    WHERE id=$1;`;

function getQueryTrainGroup(queryClient) {
    return async function queryTrainGroupList(req, res) {
        try {
            const id = req.params.id;
            const client = await queryClient;
            const queryGroup = await executeQuery(client, QUERY_GET_TRAIN_GROUP, [id]);
            res.json({ queryGroup: queryGroup.rows[0] });
        } catch (ex) {
            res.status(500).send("Error:" + ex.message)
        }
    };
}

const QUERY_INSERT_TRAIN_GROUP = `INSERT INTO query_train_group(name) 
    VALUES($1) 
    RETURNING id, name;`;

function insertQueryTrainGroup(queryClient) {
    return async function insertGroup(req, res) {
        try {
            const name = req.body.name;

            const client = await queryClient;
            const queryGroup = await executeQuery(client, QUERY_INSERT_TRAIN_GROUP, [name]);
            res.json({ queryGroup: queryGroup.rows });
        } catch (ex) {
            res.status(500).send("Error:" + ex.message)
        }
    }
}

const QUERY_UPDATE_TRAIN_GROUP = `UPDATE query_train_group SET name=$2 WHERE id=$1 
    RETURNING id, name;`;

function updateQueryTrainGroup(queryClient) {
    return async function updateGroup(req, res) {
        try {
            const id = req.params.id;
            const name = req.body.name;

            const client = await queryClient;
            const queryGroup = await executeQuery(client, QUERY_UPDATE_TRAIN_GROUP, [id, name]);
            res.json({ queryGroup: queryGroup.rows });
        } catch (ex) {
            res.status(500).send("Error:" + ex.message)
        }
    }
}

const QUERY_DELETE_TRAIN_GROUP = `DELETE FROM query_train_group WHERE id=$1`;

function deleteQueryTrainGroup(queryClient) {
    return async function updateGroup(req, res) {
        try {
            const id = req.params.id;

            const client = await queryClient;
            const result = await executeQuery(client, QUERY_DELETE_TRAIN_GROUP, [id]);
            res.json({ result });
        } catch (ex) {
            res.status(500).send("Error:" + ex.message)
        }
    }
}

module.exports = {
    getQueryTrainGroupList,
    getQueryTrainGroup,
    insertQueryTrainGroup,
    updateQueryTrainGroup,
    deleteQueryTrainGroup
};