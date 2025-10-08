const { executeQuery } = require('../../db/postgresIntegration');

const QUERY_GET_QUESTION_ANSWERS_FOR_GROUP = `SELECT id, question, answer, query_train_group_id FROM query_train 
    WHERE query_train_group_id=$1
    ORDER BY id DESC;`;

function getTrainDataForGroup(queryClient) {
    return async function trainDataForGroup(req, res) {
        try {
            const trainGroupId = req.params.query_train_group_id;

            const client = await queryClient;
            const trainData = await executeQuery(client, QUERY_GET_QUESTION_ANSWERS_FOR_GROUP, [trainGroupId]);
            res.json({ trainData: trainData.rows });
        } catch (ex) {
            res.status(500).send("Error:" + ex.message)
        }
    };
}

const QUERY_INSERT_TRAIN_QUESTION_ANSWER = `INSERT INTO query_train(question, answer, query_train_group_id) 
    VALUES($1, $2, $3) 
    RETURNING id, question, answer, query_train_group_id;`;

function insertTrainData(queryClient) {
    return async function _insertTrainData(req, res) {
        try {
            const question = req.body.question;
            const answer = req.body.answer;
            const queryTrainGroupId = req.params.query_train_group_id;

            const client = await queryClient;
            const trainData = await executeQuery(client, QUERY_INSERT_TRAIN_QUESTION_ANSWER, [question, answer, queryTrainGroupId]);
            res.json({ trainData: trainData.rows });
        } catch (ex) {
            res.status(500).send("Error:" + ex.message)
        }
    }
}

const QUERY_UPDATE_TRAIN_GROUP = `UPDATE query_train SET question=$2, answer=$3, query_train_group_id=$4 WHERE id=$1 
    RETURNING id, question, answer, query_train_group_id;`;

function updateTrainData(queryClient) {
    return async function updateGroup(req, res) {
        try {
            const id = req.params.id;
            const question = req.body.question;
            const answer = req.body.answer;
            const queryTrainGroupId = req.params.query_train_group_id;

            const client = await queryClient;
            const result = await executeQuery(client, QUERY_UPDATE_TRAIN_GROUP, [id, question, answer, queryTrainGroupId]);
            res.json({ result });
        } catch (ex) {
            res.status(500).send("Error:" + ex.message)
        }
    }
}

const QUERY_DELETE_TRAIN_GROUP = `DELETE FROM query_train WHERE query_train_group_id=$1`;

function deleteTrainDataByQueryGroupId(queryClient) {
    return async function deleteTrainData(req, res) {
        try {
            const queryTrainGroupId = req.params.query_train_group_id;

            const client = await queryClient;
            const trainData = await executeQuery(client, QUERY_DELETE_TRAIN_GROUP, [queryTrainGroupId]);
            res.json({ trainData: trainData.rows });
        } catch (ex) {
            res.status(500).send("Error:" + ex.message)
        }
    }
}

module.exports = {
    getTrainDataForGroup,
    insertTrainData,
    updateTrainData,
    deleteTrainDataByQueryGroupId
};