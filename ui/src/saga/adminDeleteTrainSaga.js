import { call, put, takeLatest, all, select } from 'redux-saga/effects'
import { delete as httpDelete } from 'axios';

import { DELETE_GROUP_DETAILS } from 'constants/action_type';
import { groupDetailsSelector } from 'selectors';
import { deleteGroupDetailsSucceeded, deleteGroupDetailsFailed, fetchGroups } from 'action_creators';

function deleteOldRecords(id) {
    return Promise.all([
        httpDelete(`/api/train/${id}`),
        httpDelete(`/api/train/${id}/data`),
        httpDelete(`/api/train/${id}/param`),
    ]);
}

function* deleteGroupDetails(action) {
    try {
        const details = yield select(groupDetailsSelector);

        const id = details.id;

        yield call(deleteOldRecords, id);

        yield all([
            put(deleteGroupDetailsSucceeded()),
            put(fetchGroups())
        ])
    } catch (e) {
        yield put(deleteGroupDetailsFailed());
    }
}

function* adminDeleteTrainSaga() {
    yield takeLatest(DELETE_GROUP_DETAILS, deleteGroupDetails);
}

export default adminDeleteTrainSaga;