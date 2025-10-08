import { call, put, takeLatest, all, select } from 'redux-saga/effects'
import { post, put as httpPut, delete as httpDelete } from 'axios';

import { SAVE_GROUP_DETAILS } from 'constants/action_type';
import { groupDetailsSelector } from 'selectors';
import { saveGroupDetailsSucceeded, fetchGroupDetails, fetchGroups, saveGroupDetailsFailed } from 'action_creators';

async function updateCategory(id, record) {
    const httpAction = id ? httpPut : post;
    const { data: { queryGroup: [{ id: actualId }]}} = 
        await httpAction(`/api/train/${id || ''}`, { name: record.name })
    return actualId;
}

function deleteOldRecords(id) {
    return Promise.all([
        httpDelete(`/api/train/${id}/data`),
        httpDelete(`/api/train/${id}/param`),
    ]);
}

function insertNewTrainData(queryTrainGroupId, record) {
    return Promise.all(
        record.questions.map(({ name }) =>
            post(`/api/train/${queryTrainGroupId}/data`, {
                question: name,
                answer: record.answer
            })));
}

function insertNewParamData(queryTrainGroupId, record) {
    return Promise.all(record.params.map(({ name }) =>
            post(`/api/train/${queryTrainGroupId}/param`, {
                param: name
            })));
}

function* sendFetchRequest(action) {
    try {
        const details = yield select(groupDetailsSelector);

        const id = yield call(updateCategory, details.id, details);

        // out with the old
        yield call(deleteOldRecords, id);

        // in with the new
        yield all([
            call(insertNewTrainData, id, details),
            call(insertNewParamData, id, details)
        ]);

        yield all([
            put(saveGroupDetailsSucceeded()),
            put(fetchGroupDetails(id)),
            put(fetchGroups())
        ])
    } catch (e) {
        yield put(saveGroupDetailsFailed());
    }
}

function* adminSaveGroupDetailsSaga() {
    yield takeLatest(SAVE_GROUP_DETAILS, sendFetchRequest);
}

export default adminSaveGroupDetailsSaga;